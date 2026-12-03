"""Assemble the Android document and right-size its offline image library."""
import base64
import hashlib
import json
import re
import shutil
import sys
import tempfile
from html import escape
from io import BytesIO
from pathlib import Path
from xml.etree import ElementTree

from PIL import Image


def stage_image(source, target, relative):
    target.parent.mkdir(parents=True, exist_ok=True)
    if source.suffix == ".svg":
        shutil.copyfile(source, target)
        return target

    with Image.open(source) as image:
        if source.suffix == ".png":
            # The supplied Korean schedules and reward sheets keep every original pixel.
            compressed = BytesIO()
            image.save(compressed, "WEBP", lossless=True, method=5, exact=True)
            if compressed.tell() < source.stat().st_size:
                target = target.with_suffix(".webp")
                target.write_bytes(compressed.getvalue())
                return target
            shutil.copyfile(source, target)
            return target

        group = relative.parent.name
        text_sheet = group == "events" or "vending" in source.stem or "-view-" in source.stem
        if source.name == "floor-map.jpg":
            limit, quality = 3840, 92
        elif text_sheet:
            limit, quality = max(image.size), 89
        elif group in ("goods", "perks"):
            limit, quality = 960, 84
        else:
            limit, quality = 1200, 84
        resize = max(image.size) > limit
        if not resize and source.stat().st_size < 80 * 1024:
            shutil.copyfile(source, target)
            return target

        if resize:
            image.thumbnail((limit, limit), Image.Resampling.LANCZOS)
        encoded = BytesIO()
        if source.suffix in (".jpg", ".jpeg"):
            image.save(encoded, "JPEG", quality=quality, optimize=True, progressive=True)
        elif source.suffix == ".webp":
            image.save(encoded, "WEBP", quality=quality, method=5, alpha_quality=100)
        else:
            raise ValueError(f"Unknown image format: {source}")
        if resize or encoded.tell() < source.stat().st_size * 0.88:
            target.write_bytes(encoded.getvalue())
        else:
            shutil.copyfile(source, target)
        return target


def stage_document(source, stage, images):
    html = (source / "index.html").read_text(encoding="utf-8")
    script_hashes = []

    def script_tag(text):
        # CSP hashes cover the exact UTF-8 content after HTML newline normalization.
        text = text.replace("\r\n", "\n").replace("\r", "\n")
        text = re.sub(r"</script", lambda _: r"<\/script", text, flags=re.IGNORECASE)
        checksum = base64.b64encode(hashlib.sha256(text.encode("utf-8")).digest()).decode("ascii")
        script_hashes.append(f"'sha256-{checksum}'")
        return "<script>" + text + "</script>"

    def inline_style(match):
        css = (source / match[1]).read_text(encoding="utf-8")
        return "<style>" + css + "</style>"

    def inline_script(match):
        return script_tag((source / match[1]).read_text(encoding="utf-8"))

    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', inline_style, html)
    html = re.sub(r'<script src="([^"]+)"></script>', inline_script, html)
    # The main map, mascot and logo render even if JavaScript has not run yet.
    html = re.sub(r'(<img\b[^>]*?\bsrc=")(assets/[^"]+)"',
                  lambda m: m[1] + images[m[2]] + '"', html)
    html = re.sub(r'(<link rel="icon" href=")(assets/[^"]+)"',
                  lambda m: m[1] + images[m[2]] + '"', html)
    html = html.replace('<img id="mapimage"', '<img id="mapimage" src="' +
                        images["assets/floor-map.jpg"] + '"', 1)
    bootstrap = Path(__file__).with_name("image-bindings.js").read_text(encoding="utf-8")
    html = html.replace("</head>", script_tag(bootstrap) + "</head>", 1)
    html = html.replace('<header class="site-header">', '<header class="site-header" id="top">', 1)
    html = html.replace('class="identity" href="./"', 'class="identity" href="#top"', 1)
    manifest = Path(__file__).parent / "app/src/main/AndroidManifest.xml"
    version = ElementTree.parse(manifest).getroot().attrib["{http://schemas.android.com/apk/res/android}versionName"]
    html = html.replace('<span id="zoomvalue">', '<small style="color:#655c70;font-size:11px">'
                        f'{escape(version)}</small><span id="zoomvalue">', 1)
    if re.search(r'<(?:script|img)\b[^>]*\ssrc="(?!data:)|<link\b[^>]*\shref="(?!data:)', html, re.IGNORECASE):
        raise ValueError("Android document still references an external subresource")
    # Place the large index after the visible map markup and before scripts that create booth cards.
    body_scripts = html.index("<script>", html.index("</dialog>", html.index('id="photo"')))
    catalog = '<script id="agf-images" type="application/json">' + json.dumps(
        images, separators=(",", ":"), sort_keys=True) + '</script>'
    html = html[:body_scripts] + catalog + html[body_scripts:]
    csp = ("default-src 'none'; img-src data:; style-src 'unsafe-inline'; "
           "script-src " + " ".join(script_hashes) + "; object-src 'none'; "
           "frame-src 'none'; base-uri 'none'; form-action 'none'")
    html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8"><meta '
                        'http-equiv="Content-Security-Policy" content="' + csp + '">', 1)
    (stage / "index.html").write_bytes(html.encode("utf-8"))


def prepare(source, stage):
    source = source.resolve(strict=True)
    stage.mkdir(parents=True, exist_ok=True)
    if any(stage.iterdir()):
        raise ValueError("Mobile asset staging directory must be empty")
    images = {}
    mime = {".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png",
            ".jpg": "image/jpeg", ".jpeg": "image/jpeg"}
    source_size = compact_size = 0
    with tempfile.TemporaryDirectory(dir=stage.parent) as temp:
        for original in sorted((source / "assets").rglob("*")):
            if not original.is_file():
                continue
            relative = original.relative_to(source)
            target = stage_image(original, Path(temp) / relative, relative)
            payload = target.read_bytes()
            images[relative.as_posix()] = (
                "data:" + mime[target.suffix] + ";base64," + base64.b64encode(payload).decode("ascii"))
            source_size += original.stat().st_size
            compact_size += len(payload)
    stage_document(source, stage, images)
    print(f"{len(images)} images embedded in the document: {source_size:,} -> {compact_size:,} bytes")


if __name__ == "__main__":
    prepare(Path(sys.argv[1]), Path(sys.argv[2]))
