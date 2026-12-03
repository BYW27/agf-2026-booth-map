[CmdletBinding()]
param(
    [string] $AndroidSdk,
    [string] $Jdk
)

$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest

function Find-ToolDirectory([string[]] $Candidates, [string] $RequiredFile) {
    foreach ($candidate in $Candidates) {
        if ($candidate -and (Test-Path -LiteralPath (Join-Path $candidate $RequiredFile) -PathType Leaf)) {
            return (Resolve-Path -LiteralPath $candidate).Path
        }
    }
    throw "Could not find $RequiredFile. Supply -AndroidSdk and -Jdk or set ANDROID_SDK_ROOT and JAVA_HOME."
}

function Invoke-BuildTool([string] $Executable, [string[]] $Arguments) {
    & $Executable @Arguments
    if ($LASTEXITCODE -ne 0) {
        throw "$([IO.Path]::GetFileName($Executable)) exited with code $LASTEXITCODE."
    }
}

function Publish-Apk([string] $Source, [string] $Destination, [string] $Backup) {
    if ([IO.File]::Exists($Destination)) {
        [IO.File]::Replace($Source, $Destination, $Backup)
    } else {
        [IO.File]::Move($Source, $Destination)
    }
}

function Remove-TemporaryDirectory([string] $Directory, [string] $ExpectedParent) {
    if (!(Test-Path -LiteralPath $Directory)) { return }
    $item = Get-Item -Force -LiteralPath $Directory
    $parent = (Resolve-Path -LiteralPath $ExpectedParent).Path
    if (!$item.PSIsContainer -or $item.Parent.FullName -ne $parent -or
        ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) -or $item.Name -notmatch '^run-[a-f0-9]{32}$') {
        throw "Unexpected temporary directory: $Directory"
    }
    Remove-Item -LiteralPath $item.FullName -Recurse -Force
}

function Initialize-SigningKey([string] $KeyTool, [string] $Parent) {
    $final = Join-Path $Parent 'signing'
    if (Test-Path -LiteralPath $final) { return $final }
    [IO.Directory]::CreateDirectory($Parent) | Out-Null
    $pending = Join-Path $Parent ('run-' + [guid]::NewGuid().ToString('N'))
    [IO.Directory]::CreateDirectory($pending) | Out-Null
    try {
        $owner = [Security.Principal.WindowsIdentity]::GetCurrent().User
        $acl = Get-Acl -LiteralPath $pending
        $acl.SetAccessRuleProtection($true, $false)
        $rule = New-Object Security.AccessControl.FileSystemAccessRule(
            $owner, 'FullControl', 'ContainerInherit,ObjectInherit', 'None', 'Allow')
        $acl.AddAccessRule($rule)
        Set-Acl -LiteralPath $pending -AclObject $acl

        $bytes = New-Object byte[] 32
        $rng = [Security.Cryptography.RandomNumberGenerator]::Create()
        try { $rng.GetBytes($bytes) } finally { $rng.Dispose() }
        $env:AGF_GUIDE_SIGNING_PASS = [Convert]::ToBase64String($bytes)
        $secure = ConvertTo-SecureString $env:AGF_GUIDE_SIGNING_PASS -AsPlainText -Force
        try {
            $encrypted = ConvertFrom-SecureString $secure
            [IO.File]::WriteAllText((Join-Path $pending 'password.dpapi'), $encrypted)
        } finally { $secure.Dispose() }
        $key = Join-Path $pending 'release.p12'
        Invoke-BuildTool $KeyTool @('-genkeypair', '-storetype', 'PKCS12', '-keystore', $key,
            '-alias', 'agf-guide', '-keyalg', 'RSA', '-keysize', '3072', '-sigalg', 'SHA256withRSA',
            '-validity', '10000', '-dname', 'CN=AGF Guide Local APK Signing',
            '-storepass:env', 'AGF_GUIDE_SIGNING_PASS', '-keypass:env', 'AGF_GUIDE_SIGNING_PASS') | Out-Host
        try {
            [IO.Directory]::Move($pending, $final)
        } catch [IO.IOException] {
            if (!(Test-Path -LiteralPath $final -PathType Container)) { throw }
        }
    } finally { Remove-TemporaryDirectory $pending $Parent }
    return $final
}

$workspace = Split-Path -Parent $PSScriptRoot
$app = Join-Path $PSScriptRoot 'app/src/main'
$web = Join-Path $workspace 'agf-guide/dist'
$prepareWeb = Join-Path $PSScriptRoot 'prepare-web.py'
$profilePath = [Environment]::GetFolderPath('UserProfile')
$defaultRoot = Join-Path ${env:ProgramFiles(x86)} 'Android'
$sdk = Find-ToolDirectory @($AndroidSdk, $env:ANDROID_SDK_ROOT, $env:ANDROID_HOME,
    (Join-Path $profilePath 'AppData/Local/Android/Sdk'), (Join-Path $defaultRoot 'android-sdk')) 'platforms/android-35/android.jar'
$java = Find-ToolDirectory @($Jdk, $env:JAVA_HOME, (Join-Path $defaultRoot 'openjdk/jdk-17.0.14')) 'bin/javac.exe'
$buildTools = Join-Path $sdk 'build-tools/35.0.0'
$androidJar = Join-Path $sdk 'platforms/android-35/android.jar'
$aapt = Join-Path $buildTools 'aapt2.exe'
$align = Join-Path $buildTools 'zipalign.exe'
$d8 = Join-Path $buildTools 'lib/d8.jar'
$lambdaStubs = Join-Path $buildTools 'core-lambda-stubs.jar'
$signer = Join-Path $buildTools 'lib/apksigner.jar'
$jvm = Join-Path $java 'bin/java.exe'
$manifest = Join-Path $app 'AndroidManifest.xml'
$main = Join-Path $app 'java'
$keyTool = Join-Path $java 'bin/keytool.exe'
foreach ($file in @($aapt, $align, $d8, $lambdaStubs, $signer, $keyTool, $manifest, $prepareWeb, (Join-Path $web 'index.html'))) {
    if (!(Test-Path -LiteralPath $file -PathType Leaf)) { throw "Missing input: $file" }
}
[xml] $manifestXml = Get-Content -LiteralPath $manifest -Raw -Encoding UTF8
$minimum = $manifestXml.manifest.'uses-sdk'.GetAttribute('minSdkVersion', 'http://schemas.android.com/apk/res/android')
if ($minimum -notmatch '^\d+$') { throw 'The manifest must specify a numeric android:minSdkVersion.' }
$appLabel = $manifestXml.manifest.application.GetAttribute('label', 'http://schemas.android.com/apk/res/android')
if ($appLabel -notmatch '^@string/([A-Za-z0-9_]+)$') { throw 'The launcher label must reference a string resource.' }
$labelResource = $Matches[1]
[xml] $strings = Get-Content -LiteralPath (Join-Path $app 'res/values/strings.xml') -Raw -Encoding UTF8
$labelNode = $strings.SelectSingleNode("/resources/string[@name='$labelResource']")
if (!$labelNode -or [string]::IsNullOrWhiteSpace($labelNode.InnerText) -or
        $labelNode.InnerText.IndexOfAny([IO.Path]::GetInvalidFileNameChars()) -ge 0) {
    throw 'The launcher label must be a valid filename.'
}
$output = Join-Path $workspace ($labelNode.InnerText + '.apk')
$signingParent = Join-Path $profilePath 'AppData/Local/AGF2026Guide'
$versionCode = [int] $manifestXml.manifest.GetAttribute('versionCode', 'http://schemas.android.com/apk/res/android')
if ($versionCode -gt 1 -and !(Test-Path -LiteralPath (Join-Path $signingParent 'signing/release.p12') -PathType Leaf)) {
    throw 'The existing release key is required to update an installed app. Run this build under the original Windows signing profile.'
}

$buildDir = Join-Path $PSScriptRoot 'build'
[IO.Directory]::CreateDirectory($buildDir) | Out-Null
$work = Join-Path $buildDir ('run-' + [guid]::NewGuid().ToString('N'))
[IO.Directory]::CreateDirectory($work) | Out-Null
$previousPass = $env:AGF_GUIDE_SIGNING_PASS
Push-Location -LiteralPath $work
try {
    $generated = Join-Path $work 'generated'
    $classes = Join-Path $work 'classes'
    $dex = Join-Path $work 'dex'
    foreach ($dir in @($generated, $classes, $dex)) { [IO.Directory]::CreateDirectory($dir) | Out-Null }
    $unsigned = Join-Path $work 'unsigned.apk'
    $aligned = Join-Path $work 'aligned.apk'
    $signed = Join-Path $work 'signed.apk'
    $classJar = Join-Path $work 'classes.jar'

    # Some Windows SDK binaries only handle ANSI paths. Keep all project arguments relative.
    $resourceInput = Resolve-Path -LiteralPath (Join-Path $app 'res') -Relative
    $manifestInput = Resolve-Path -LiteralPath $manifest -Relative
    $stageWeb = Join-Path $work 'web'
    $python = (Get-Command python.exe -CommandType Application -ErrorAction Stop | Select-Object -First 1).Source
    Invoke-BuildTool $python @('-X', 'utf8', $prepareWeb, $web, $stageWeb)
    if (!(Test-Path -LiteralPath (Join-Path $stageWeb 'index.html') -PathType Leaf)) {
        throw 'The Android web staging step did not produce index.html.'
    }
    $assetInput = Resolve-Path -LiteralPath $stageWeb -Relative
    Invoke-BuildTool $aapt @('compile', '--dir', $resourceInput, '-o', 'resources.zip')
    Invoke-BuildTool $aapt @('link', '--manifest', $manifestInput, '-I', $androidJar, '-A', $assetInput,
        '--java', 'generated', '-o', 'unsigned.apk', 'resources.zip')
    $sources = @((Get-ChildItem -Recurse -File -Filter '*.java' -LiteralPath $main,$generated).FullName)
    $bootClassPath = $lambdaStubs + [IO.Path]::PathSeparator + $androidJar
    $javacArgs = @('-encoding', 'UTF-8', '-source', '8', '-target', '8', '-Xlint:-options',
        '-bootclasspath', $bootClassPath, '-d', $classes) + $sources
    Invoke-BuildTool (Join-Path $java 'bin/javac.exe') $javacArgs
    Invoke-BuildTool (Join-Path $java 'bin/jar.exe') @('--create', '--file', $classJar, '--no-manifest', '-C', $classes, '.')
    Invoke-BuildTool $jvm @('-cp', $d8, 'com.android.tools.r8.D8', '--release', '--min-api', $minimum,
        '--lib', $androidJar, '--output', $dex, $classJar)
    Add-Type -AssemblyName System.IO.Compression
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $archive = [IO.Compression.ZipFile]::Open($unsigned, [IO.Compression.ZipArchiveMode]::Update)
    try {
        $entryTime = $archive.GetEntry('AndroidManifest.xml').LastWriteTime
        foreach ($file in Get-ChildItem -LiteralPath $dex -File -Filter '*.dex') {
            $entry = [IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
                $archive, $file.FullName, $file.Name, [IO.Compression.CompressionLevel]::NoCompression)
            $entry.LastWriteTime = $entryTime
        }
    } finally { $archive.Dispose() }
    Invoke-BuildTool $align @('-p', '-f', '4', 'unsigned.apk', 'aligned.apk')

    $signing = Initialize-SigningKey $keyTool $signingParent
    $protected = [IO.File]::ReadAllText((Join-Path $signing 'password.dpapi'))
    $secret = ConvertTo-SecureString $protected
    try {
        $env:AGF_GUIDE_SIGNING_PASS = [Net.NetworkCredential]::new('', $secret).Password
    } finally { $secret.Dispose() }
    Invoke-BuildTool $jvm @('-jar', $signer, 'sign', '--ks', (Join-Path $signing 'release.p12'),
        '--ks-key-alias', 'agf-guide', '--ks-pass', 'env:AGF_GUIDE_SIGNING_PASS',
        '--key-pass', 'env:AGF_GUIDE_SIGNING_PASS', '--v1-signing-enabled', 'false',
        '--v2-signing-enabled', 'true', '--v3-signing-enabled', 'true', '--v4-signing-enabled', 'false',
        '--out', $signed, $aligned)
    Invoke-BuildTool $jvm @('-jar', $signer, 'verify', '--verbose', '--print-certs', $signed)
    Invoke-BuildTool $align @('-c', '-p', '4', 'signed.apk')
    $package = [IO.Compression.ZipFile]::OpenRead($signed)
    try {
        $webEntry = $package.GetEntry('assets/index.html')
        $stagedDocument = Get-Item -LiteralPath (Join-Path $stageWeb 'index.html')
        if (!$webEntry -or $webEntry.Length -ne $stagedDocument.Length) {
            throw 'The packaged guide document is incomplete.'
        }
        $stagedHash = (Get-FileHash -LiteralPath $stagedDocument.FullName -Algorithm SHA256).Hash
        $stream = $webEntry.Open()
        try { $packedHash = (Get-FileHash -InputStream $stream -Algorithm SHA256).Hash }
        finally { $stream.Dispose() }
        if ($stagedHash -ne $packedHash) { throw 'APK document differs from the staged guide.' }
    } finally { $package.Dispose() }
    $publication = [IO.FileStream]::new((Join-Path $buildDir 'publish.lock'),
        [IO.FileMode]::OpenOrCreate, [IO.FileAccess]::ReadWrite, [IO.FileShare]::None,
        1, [IO.FileOptions]::DeleteOnClose)
    try {
        Publish-Apk $signed $output (Join-Path $work 'previous.apk')
    } finally { $publication.Dispose() }
    Write-Output "APK: $output"
} finally {
    $env:AGF_GUIDE_SIGNING_PASS = $previousPass
    Pop-Location
    Remove-TemporaryDirectory $work $buildDir
}
