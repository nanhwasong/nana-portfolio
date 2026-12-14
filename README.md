# Nana Portfolio

HTML, CSS, JavaScript를 학습하면서 직접 제작한 반응형 포트폴리오 웹사이트입니다.

GitHub API를 이용해 공개 저장소를 실시간으로 불러오고, 반응형 레이아웃, 다크모드, 입력 검증 등 JavaScript 기능을 구현했습니다.

## 🌐 배포 사이트

**GitHub Pages**

https://nanhwasong.github.io/nana-portfolio/

---

## 🛠 사용 기술

- HTML5
- CSS3
- JavaScript
- Git / GitHub
- GitHub REST API
- GitHub Pages
- VS Code / Live Server

---

## ✨ 주요 기능

### 1. 반응형 웹

PC와 모바일 화면 크기에 맞춰 레이아웃이 변경되도록 구현했습니다.

모바일에서는 햄버거 메뉴를 사용하며, 메뉴 선택 시 해당 영역으로 부드럽게 이동합니다.

![모바일 반응형 화면](screenshots/04_mobile_responsive.png)

---

### 2. 다크모드

라이트모드와 다크모드를 전환할 수 있습니다.

선택한 테마는 `localStorage`에 저장하여 페이지를 새로고침해도 유지되도록 구현했습니다.

![다크모드 화면](screenshots/05_dark_mode.png)

---

### 3. GitHub API 프로젝트 연동

GitHub REST API를 사용해 `nanhwasong` 계정의 공개 저장소를 자동으로 불러옵니다.

각 프로젝트 카드에는 저장소 이름, 설명, 사용 언어와 GitHub 바로가기 링크가 표시됩니다.

API 요청 실패 및 요청 한도 초과 상황에 대한 오류 처리와 다시 시도 기능도 구현했습니다.

![GitHub API 프로젝트 목록](screenshots/05_dark_mode.png)

---

### 4. Contact 폼 입력 검증

이름, 이메일, 메시지를 입력하지 않았거나 이메일 형식이 올바르지 않은 경우 오류 메시지를 표시합니다.

현재 Contact 폼은 학습용으로 실제 이메일 전송 기능은 포함하지 않았습니다.

![Contact 폼 입력 검증](screenshots/06_contact_validation.png)

---

### 5. 사용자 편의 기능

- 상단 메뉴 부드러운 스크롤 이동
- 스크롤 시 헤더 그림자 효과
- 맨 위로 이동 버튼
- 스크롤 위치에 따른 콘텐츠 등장 효과
- 모바일 햄버거 메뉴
- 다크모드 설정 저장

---

## 🚀 GitHub Pages 배포

완성한 프로젝트를 Git으로 관리하고 GitHub 저장소에 Push한 뒤, `main` 브랜치를 GitHub Pages에 연결하여 실제 웹사이트로 배포했습니다.

![GitHub Pages 배포 화면](screenshots/03_github_pages_deployed.png)

---

## 📌 Git / GitHub 작업 과정

### Git 저장소 첫 커밋

프로젝트 폴더를 Git 저장소로 초기화하고 HTML, CSS, JavaScript, README 파일을 첫 번째 버전으로 기록했습니다.

![Git 첫 커밋](screenshots/01_git_initial_commit.png)

### GitHub 첫 Push

로컬 Git 저장소와 GitHub 원격 저장소를 연결하고 `main` 브랜치를 GitHub에 처음 Push했습니다.

![GitHub 첫 Push](screenshots/02_github_first_push.png)

---

## 📁 프로젝트 구조

```text
nana-portfolio/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── screenshots/
│   ├── 01_git_initial_commit.png
│   ├── 02_github_first_push.png
│   ├── 03_github_pages_deployed.png
│   ├── 04_mobile_responsive.png
│   ├── 05_dark_mode.png
│   └── 06_contact_validation.png
├── index.html
└── README.md
```

---

## 📚 구현하면서 학습한 내용

이 프로젝트를 통해 HTML 문서 구조, CSS Flex/Grid와 반응형 디자인, JavaScript DOM 조작 및 이벤트 처리, `localStorage`, `IntersectionObserver`, `fetch`와 `async/await`, Git 버전 관리, GitHub 원격 저장소 및 GitHub Pages 배포 과정을 학습했습니다.

---

## 🔗 GitHub

GitHub: https://github.com/nanhwasong

Repository: https://github.com/nanhwasong/nana-portfolio