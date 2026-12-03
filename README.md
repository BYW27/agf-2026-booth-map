# AGF 2026 부스 지도

[**V1.0 APK 다운로드 · GitHub Releases**](https://github.com/BYW27/agf-2026-booth-map/releases/tag/V1.0)

**V1.0** · Android용 오프라인 행사장 지도

부스를 눌러 현장 이벤트, 시간표, 참가 특전과 판매 굿즈를 볼 수 있습니다. 지도와 사진은 APK 안에 들어 있습니다. 들를 부스, 관심 부스와 시간대별 방문 일정은 기기에 저장됩니다. 부스별 행사 홈페이지는 외부 브라우저에서 열립니다.

## 설치

Android에서 APK를 열어 설치하세요. 기존 부스 지도 사용자는 앱을 설치한 상태에서 **업데이트**를 선택하면 저장한 일정을 유지할 수 있습니다.

## 프로젝트 구성

- `agf-guide/dist/` — 행사장 지도, 부스 데이터, 웹 화면과 이미지 원본
- `android/app/src/main/` — Android 앱과 런처 리소스
- `android/prepare-web.py` — 모바일용 이미지를 최적화해 오프라인 문서에 포함하는 도구
- `android/build.ps1` — APK 빌드와 서명 검증

Windows에서 JDK 17, Android SDK Platform 35와 Build Tools 35.0.0, Python과 Pillow를 준비한 뒤 프로젝트 루트에서 다음 명령을 실행합니다.

```powershell
.\android\build.ps1
```

기존 앱의 업데이트를 빌드하려면 처음 서명할 때 사용한 Windows 계정의 서명 키가 필요합니다.
