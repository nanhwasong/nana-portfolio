# Nana Portfolio

HTML, CSS, JavaScript를 학습하면서 직접 제작한 반응형 포트폴리오 웹사이트입니다.

GitHub API를 이용해 공개 저장소를 실시간으로 불러오고, 반응형 레이아웃, 다크모드, 입력 검증 등 JavaScript 기능을 구현했습니다.

## 🌐 배포 사이트

**GitHub Pages**

https://nanhwasong.github.io/nana-portfolio/

---

## 🖥 최종 완성 결과

모든 기능 구현과 테스트를 완료하고 GitHub Pages에 배포한 최종 PC 화면입니다.

아래 화면은 실제 배포 주소에서 실행한 최종 포트폴리오로, 상단 메뉴, Hero, 프로필 이미지 등 전체 디자인이 정상적으로 적용된 결과입니다.

![최종 포트폴리오 PC 화면](screenshots/07_final_desktop.png)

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

모바일을 기본 화면으로 구성하고 `768px`, `1024px`을 기준으로 태블릿과 PC 레이아웃이 변경되도록 구현했습니다.

모바일에서는 햄버거 메뉴를 사용하며, 메뉴 선택 시 해당 영역으로 부드럽게 이동합니다.

아래 화면은 모바일 크기에서 콘텐츠와 프로젝트 카드가 화면 너비에 맞게 배치되는 것을 확인한 결과입니다.

![모바일 반응형 화면](screenshots/04_mobile_responsive.png)

---

### 2. 다크모드

라이트모드와 다크모드를 전환할 수 있습니다.

선택한 테마는 `localStorage`에 저장하여 페이지를 새로고침해도 유지되도록 구현했습니다.

**⭐ 보너스 기능:** 사용자가 별도로 테마를 저장하지 않은 경우 `prefers-color-scheme`을 이용해 시스템의 다크모드 설정을 감지하여 자동 적용합니다.

아래 화면은 다크모드로 전환했을 때 배경, 글자, 카드 등의 테마가 함께 변경된 결과입니다.

![다크모드 화면](screenshots/05_dark_mode.png)

---

### 3. GitHub API 프로젝트 연동

GitHub REST API를 사용해 `nanhwasong` 계정의 공개 저장소를 자동으로 불러옵니다.

각 프로젝트 카드에는 저장소 이름, 설명, 사용 언어와 GitHub 바로가기 링크가 표시됩니다.

데이터를 불러오는 중에는 로딩 상태를 표시하고, 공개 저장소가 없는 경우에는 빈 상태를 안내합니다.

API 요청 실패 및 요청 한도 초과(403) 상황에 대한 오류 처리와 다시 시도 기능도 구현했습니다.

아래 화면의 프로젝트 카드들은 HTML에 직접 입력한 것이 아니라 GitHub API에서 공개 저장소 정보를 받아 동적으로 생성한 결과입니다.

![GitHub API 프로젝트 목록](screenshots/05_dark_mode.png)

---

### 4. Contact 폼 입력 검증

이름, 이메일, 메시지를 입력하지 않았거나 이메일 형식이 올바르지 않은 경우 각 입력창 주변에 오류 메시지를 표시합니다.

입력 내용을 수정하면 해당 오류 메시지가 사라지도록 `input` 이벤트도 적용했습니다.

현재 Contact 폼은 학습용으로 실제 이메일 전송 기능은 포함하지 않았습니다.

아래 화면은 필수 입력값이 없거나 입력 형식이 잘못된 상태에서 폼을 제출했을 때 오류 메시지가 표시되는 결과입니다.

![Contact 폼 입력 검증](screenshots/06_contact_validation.png)

---

### 5. 사용자 편의 기능

- 상단 메뉴 부드러운 스크롤 이동
- 60px 이상 스크롤 시 헤더 스타일 변경
- 300px 이상 스크롤 시 맨 위로 이동 버튼 표시
- `IntersectionObserver`를 이용한 콘텐츠 등장 효과
- 모바일 햄버거 메뉴
- 다크모드 설정 저장
- 모션 감소 설정(`prefers-reduced-motion`) 고려

---

## 📚 과제 목표 및 핵심 학습 내용

### 1. 시맨틱 HTML과 웹페이지 구조

`header`, `nav`, `main`, `section`, `article`, `footer`와 같은 시맨틱 태그를 사용했습니다.

단순히 화면을 나누기 위한 태그가 아니라 각 영역의 역할을 HTML 구조 자체에서 알 수 있도록 구성했습니다.

Hero, About, Skills, Projects, Contact 영역을 각각 `section`으로 구분하고, 독립적인 기술 및 프로젝트 항목에는 `article`을 사용했습니다.

폼에서는 `label`의 `for`와 입력 요소의 `id`를 연결하고, 프로필 이미지에는 의미를 설명하는 `alt` 속성을 사용했습니다.

### 2. Flexbox와 Grid

Flexbox는 메뉴나 About 영역처럼 요소를 한 방향으로 배치하고 정렬할 때 사용했습니다.

Grid는 여러 개의 Skills 및 Projects 카드를 화면 크기에 따라 여러 열로 배치하는 데 사용했습니다.

즉, 한 방향의 정렬이 중요한 곳에는 Flexbox를, 여러 카드의 행과 열 배치가 필요한 곳에는 Grid를 선택했습니다.

### 3. DOM 선택과 이벤트 처리

`querySelector()`와 `querySelectorAll()`을 이용해 HTML 요소를 JavaScript에서 선택했습니다.

선택한 요소에 `addEventListener()`를 연결하여 클릭, 스크롤, 입력, 폼 제출과 같은 사용자 행동을 처리했습니다.

예를 들어 햄버거 메뉴 버튼을 클릭하면 `classList.toggle()`로 메뉴의 상태를 변경하고, 변경된 클래스에 따라 화면에서 메뉴가 열리거나 닫히도록 구현했습니다.

이를 통해 다음 흐름을 이해했습니다.

**사용자 이벤트 → JavaScript 실행 → DOM 상태 변경 → 화면 변경**

### 4. ES6+ JavaScript 문법

이 프로젝트에서는 `const`, `let`, 화살표 함수, 구조 분해 할당, 템플릿 리터럴, `map()` 등의 JavaScript 문법을 사용했습니다.

특히 GitHub API에서 받은 저장소 배열에 `map()`을 사용해 각각의 저장소 데이터를 프로젝트 카드 HTML로 변환했습니다.

구조 분해 할당을 이용해 저장소 객체에서 `name`, `description`, `language`, `html_url` 값을 꺼내 사용하고, 템플릿 리터럴로 카드 HTML을 동적으로 생성했습니다.

### 5. Fetch API와 async/await

GitHub의 공개 저장소 정보를 가져오기 위해 `fetch()`를 사용했습니다.

비동기 작업을 읽기 쉽게 처리하기 위해 `async/await`을 사용하고 `try/catch`를 통해 오류를 처리했습니다.

API 기능은 다음과 같이 여러 상태를 고려해 구현했습니다.

**로딩 → 성공 → 빈 결과 또는 오류 → 다시 시도**

이를 통해 외부 데이터를 가져오는 것뿐만 아니라 데이터가 도착하기 전과 실패했을 때의 화면도 함께 설계해야 한다는 점을 학습했습니다.

### 6. 상태 변화와 화면 업데이트

웹페이지의 여러 기능을 단순한 버튼 동작이 아니라 상태 변화의 흐름으로 구현했습니다.

- 다크모드: 버튼 클릭 → 테마 상태 변경 → DOM 속성 변경 → 화면 변경 → `localStorage` 저장
- GitHub API: 요청 시작 → 로딩 상태 → 데이터 수신 → 프로젝트 카드 생성
- Contact 폼: 제출 이벤트 → 입력값 검사 → 오류 또는 성공 상태 → 화면 메시지 변경
- 스크롤 애니메이션: 화면 진입 감지 → 클래스 추가 → 콘텐츠 표시

이를 통해 JavaScript에서 **이벤트 → 상태 변화 → DOM 업데이트 → 화면 변화**로 이어지는 기본적인 UI 동작 구조를 학습했습니다.

---

## 🚀 GitHub Pages 배포

완성한 프로젝트를 Git으로 관리하고 GitHub 저장소에 Push한 뒤, `main` 브랜치를 GitHub Pages에 연결하여 실제 웹사이트로 배포했습니다.

아래 화면은 GitHub Pages 설정 후 실제 웹사이트가 정상적으로 배포된 것을 확인한 증빙입니다.

![GitHub Pages 배포 화면](screenshots/03_github_pages_deployed.png)

---

## 📌 Git / GitHub 작업 과정

### Git 저장소 첫 커밋

프로젝트 폴더를 Git 저장소로 초기화하고 HTML, CSS, JavaScript, README 파일을 첫 번째 버전으로 기록했습니다.

아래 화면은 최초 프로젝트 파일을 Git에 기록한 첫 커밋 결과입니다.

![Git 첫 커밋](screenshots/01_git_initial_commit.png)

### GitHub 첫 Push

로컬 Git 저장소와 GitHub 원격 저장소를 연결하고 `main` 브랜치를 GitHub에 처음 Push했습니다.

아래 화면은 로컬에서 작성한 프로젝트가 GitHub 원격 저장소에 정상적으로 Push된 결과입니다.

![GitHub 첫 Push](screenshots/02_github_first_push.png)

---

## 📁 프로젝트 구조

```text
nana-portfolio/
├── css/
│   └── style.css
├── images/
│   └── profile.png
├── js/
│   └── script.js
├── screenshots/
│   ├── 01_git_initial_commit.png
│   ├── 02_github_first_push.png
│   ├── 03_github_pages_deployed.png
│   ├── 04_mobile_responsive.png
│   ├── 05_dark_mode.png
│   ├── 06_contact_validation.png
│   └── 07_final_desktop.png
├── index.html
└── README.md
```

### 📷 스크린샷 설명

- **01_git_initial_commit.png** → 최초 Git 커밋이 정상 생성된 기록
- **02_github_first_push.png** → 로컬 프로젝트를 GitHub 원격 저장소에 처음 Push한 기록
- **03_github_pages_deployed.png** → GitHub Pages로 실제 배포된 화면
- **04_mobile_responsive.png** → 모바일 화면에서 햄버거 메뉴와 반응형 레이아웃이 적용된 결과
- **05_dark_mode.png** → 다크모드 적용 결과와 GitHub API로 불러온 프로젝트 카드
- **06_contact_validation.png** → 빈 값 또는 잘못된 이메일 입력 시 오류 메시지가 표시되는 결과
- **07_final_desktop.png** → 모든 기능 구현 및 테스트 후 최종 배포된 PC 화면

---

## 🔗 GitHub

GitHub: https://github.com/nanhwasong

Repository: https://github.com/nanhwasong/nana-portfolio