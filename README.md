# Nana Portfolio

HTML, CSS, JavaScript를 학습하면서 직접 제작한 반응형 포트폴리오
웹사이트입니다.

GitHub API를 이용해 공개 저장소를 실시간으로 불러오고, 반응형 레이아웃,
다크모드, 입력 검증 등 JavaScript 기능을 구현했습니다.

단순히 화면을 구성하는 것에 그치지 않고 HTML의 구조, CSS의 표현,
JavaScript의 동작을 분리하고 사용자 이벤트가 상태 변화와 화면 업데이트로
이어지는 과정을 이해하는 데 중점을 두었습니다.

## 🌐 배포 사이트

**GitHub Pages**

https://nanhwasong.github.io/nana-portfolio/

------------------------------------------------------------------------

## 🖥 최종 완성 결과

모든 기능 구현과 테스트를 완료하고 GitHub Pages에 배포한 최종 PC
화면입니다.

아래 화면은 실제 배포 주소에서 실행한 최종 포트폴리오로, 상단 메뉴,
Hero, 프로필 이미지 등 전체 디자인이 정상적으로 적용된 결과입니다.

![최종 포트폴리오 PC 화면](screenshots/07_final_desktop.png)

------------------------------------------------------------------------

## 🛠 사용 기술

-   HTML5
-   CSS3
-   JavaScript
-   Git / GitHub
-   GitHub REST API
-   GitHub Pages
-   VS Code / Live Server

------------------------------------------------------------------------

## ✨ 주요 기능

### 1. 반응형 웹

모바일 화면을 기본으로 구성하고 `768px`, `1024px`을 기준으로 태블릿과 PC
레이아웃이 확장되도록 구현했습니다.

화면이 가장 제한적인 모바일에서 핵심 콘텐츠와 사용 흐름을 먼저 구성한 뒤
더 넓은 화면에서 레이아웃을 확장하는 방식으로 작성했습니다.

모바일에서는 햄버거 메뉴를 사용하며, 메뉴 선택 시 해당 영역으로 부드럽게
이동합니다.

아래 화면은 모바일 크기에서 콘텐츠와 프로젝트 카드가 화면 너비에 맞게
배치되는 것을 확인한 결과입니다.

![모바일 반응형 화면](screenshots/04_mobile_responsive.png)

------------------------------------------------------------------------

### 2. 다크모드

라이트모드와 다크모드를 전환할 수 있습니다.

사용자가 테마 버튼을 클릭하면 JavaScript가 현재 테마를 확인하고
`data-theme` 속성을 변경합니다. CSS는 변경된 테마에 맞는 색상 변수를
적용하여 전체 화면을 변경합니다.

선택한 테마는 `localStorage`에 저장하여 페이지를 새로고침해도 유지되도록
구현했습니다.

이 기능은 다음과 같은 흐름으로 동작합니다.

**버튼 클릭 → 현재 테마 확인 → 테마 상태 변경 → DOM 속성 변경 → CSS 적용
→ 화면 변경 → localStorage 저장**

**⭐ 보너스 기능:** 사용자가 별도로 테마를 저장하지 않은 경우
`prefers-color-scheme`을 이용해 시스템의 다크모드 설정을 감지하여 자동
적용합니다.

#### 보너스 기능 확인 방법

평가 중 시스템 다크모드가 자동 적용되지 않는 것처럼 보이면, 이전에
사이트에서 선택한 테마가 브라우저에 저장되어 있는지 확인합니다. 저장된
테마가 있으면 시스템 설정 대신 사용자의 저장 설정이 우선합니다.

1.  GitHub Pages 사이트를 Chrome에서 엽니다.
2.  `F12`를 눌러 개발자 도구를 열고 `Console` 탭을 선택합니다.
3.  아래 명령어를 입력하고 Enter를 누릅니다.

``` javascript
localStorage.removeItem("theme");
```

4.  `undefined`가 표시되어도 정상입니다. 저장값 삭제 명령은 별도의
    반환값을 돌려주지 않습니다.
5.  `F5`를 눌러 페이지를 새로고침합니다.
6.  저장된 테마가 없는 상태에서 Windows/브라우저의 시스템 테마 설정에
    따라 사이트 테마가 적용되는지 확인합니다.

**확인 기준**

-   시스템 다크모드 + 저장된 테마 없음 → 사이트 다크모드
-   시스템 라이트모드 + 저장된 테마 없음 → 사이트 라이트모드
-   저장된 테마 있음 → 시스템 설정과 관계없이 저장된 테마 우선

> 이 명령어는 평가·테스트를 위해 저장된 테마 선택 기록을 초기화할 때
> 사용합니다. 실행 후 반드시 새로고침해야 합니다.

#### 실제 적용 코드

``` javascript
const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;

if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
    document.documentElement.setAttribute("data-theme", "dark");
} else {
    document.documentElement.removeAttribute("data-theme");
}

themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
    } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
    }
});
```

아래 화면은 다크모드로 전환했을 때 배경, 글자, 카드 등의 테마가 함께
변경된 결과입니다.

![다크모드 화면](screenshots/05_dark_mode.png)

------------------------------------------------------------------------

### 3. GitHub API 프로젝트 연동

GitHub REST API를 사용해 `nanhwasong` 계정의 공개 저장소를 자동으로
불러옵니다.

각 프로젝트 카드에는 저장소 이름, 설명, 사용 언어와 GitHub 바로가기
링크가 표시됩니다.

데이터 요청을 시작하면 먼저 로딩 상태를 표시하고, 응답이 도착하면 결과에
따라 화면을 변경합니다.

-   요청 중: GitHub 저장소를 불러오는 중이라는 로딩 상태 표시
-   성공: 프로젝트 카드 목록 표시
-   빈 결과: 공개 저장소가 없다는 안내 표시
-   요청 실패: 오류 안내 및 다시 시도 기능 표시
-   API 요청 한도 초과(403): 별도의 안내 메시지 표시

`fetch()`와 `async/await`를 이용해 API 응답을 기다리고, `try/catch`를
이용해 정상 처리와 오류 처리를 구분했습니다.

전체 흐름은 다음과 같습니다.

**API 요청 → 로딩 표시 → 응답 대기 → 데이터 확인 → 카드 생성**

오류가 발생하면:

**API 요청 → 오류 발생 → catch 처리 → 오류 상태 표시 → 다시 시도**

아래 화면의 프로젝트 카드들은 HTML에 직접 입력한 것이 아니라 GitHub
API에서 공개 저장소 정보를 받아 동적으로 생성한 결과입니다.

![GitHub API 프로젝트 목록](screenshots/05_dark_mode.png)

------------------------------------------------------------------------

### 4. Contact 폼 입력 검증

Contact 폼에는 이름, 이메일, 메시지 입력란이 있습니다.

이름이나 메시지가 비어 있거나 이메일 형식이 올바르지 않은 경우 각 입력창
주변에 오류 메시지를 표시합니다.

폼을 제출할 때 `event.preventDefault()`를 사용하여 기본 제출 동작을 막고
JavaScript에서 입력값을 검사합니다.

입력 내용을 수정하면 `input` 이벤트가 발생하여 해당 오류 메시지가
사라지도록 구현했습니다.

동작 흐름은 다음과 같습니다.

**폼 제출 → 입력값 검사 → 정상/오류 상태 판단 → 오류 또는 성공 메시지
표시**

#### 실제 적용 코드

``` javascript
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameValid = nameInput.value.trim() !== "";
    const isEmailValid =
        emailInput.value.trim() !== "" && emailInput.validity.valid;
    const isMessageValid = messageInput.value.trim() !== "";

    if (isNameValid && isEmailValid && isMessageValid) {
        formResult.textContent =
            "입력 내용을 확인했습니다. 이 폼은 학습용이며 실제 이메일은 전송되지 않습니다.";
    } else {
        formResult.textContent = "";
    }
});
```

현재 Contact 폼은 학습용으로 실제 이메일 전송 기능은 포함하지
않았습니다.

아래 화면은 필수 입력값이 없거나 입력 형식이 잘못된 상태에서 폼을
제출했을 때 오류 메시지가 표시되는 결과입니다.

![Contact 폼 입력 검증](screenshots/06_contact_validation.png)

------------------------------------------------------------------------

### 5. 사용자 편의 기능

-   상단 메뉴 부드러운 스크롤 이동
-   60px 이상 스크롤 시 헤더 스타일 변경
-   300px 이상 스크롤 시 맨 위로 이동 버튼 표시
-   `IntersectionObserver`를 이용한 콘텐츠 등장 효과
-   모바일 햄버거 메뉴
-   다크모드 설정 저장
-   모션 감소 설정(`prefers-reduced-motion`) 고려

------------------------------------------------------------------------

## 📚 개발하면서 적용한 주요 개념

### 1. 역할에 따른 파일 분리

프로젝트의 구조와 기능을 한 파일에 모두 작성하지 않고 역할에 따라
나누었습니다.

-   `index.html` : 웹페이지의 내용과 전체 구조
-   `css/style.css` : 색상, 글꼴, 배치, 반응형 화면 등 시각적인 표현
-   `js/script.js` : 사용자 이벤트, DOM 조작, API 호출, 폼 검사 등 동작
-   `images/` : 웹페이지에서 사용하는 이미지

HTML은 **구조**, CSS는 **표현**, JavaScript는 **동작**을 담당하도록
분리했습니다.

이렇게 역할을 나누면 기능이나 디자인을 수정할 때 관련 파일을 쉽게 찾을
수 있고, 프로젝트가 커져도 코드를 관리하기 편리합니다.

#### 실제 코드에서 확인

`index.html`에서 CSS와 JavaScript를 별도 파일로 연결했습니다.

``` html
<link rel="stylesheet" href="css/style.css">
<script src="js/script.js" defer></script>
```

-   `style.css`는 화면의 디자인과 배치를 담당합니다.
-   `script.js`는 클릭, 스크롤, API 호출 같은 동작을 담당합니다.

------------------------------------------------------------------------

### 2. 시맨틱 HTML과 웹페이지 구조

`header`, `nav`, `main`, `section`, `article`, `footer`와 같은 시맨틱
태그를 사용했습니다.

단순히 화면을 나누기 위한 `div`만 사용하는 대신 각 영역이 어떤 역할을
하는지 HTML 구조 자체에서 알 수 있도록 구성했습니다.

-   `header` : 페이지 상단 영역
-   `nav` : 주요 메뉴
-   `main` : 페이지의 핵심 콘텐츠
-   `section` : Hero, About, Skills, Projects, Contact와 같은 주제별
    영역
-   `article` : 독립적으로 구분할 수 있는 기술 및 프로젝트 카드
-   `footer` : 페이지 하단 정보

폼에서는 `label`의 `for`와 입력 요소의 `id`를 연결하고, 프로필
이미지에는 의미를 설명하는 `alt` 속성을 사용했습니다.

#### 실제 코드에서 확인

아래 코드는 현재 `index.html`에서 실제 사용한 태그를 짧게 발췌한
것입니다.

``` html
<header class="site-header">
```

-   `header` : 사이트 상단 영역입니다.

``` html
<nav class="navbar" aria-label="주요 메뉴">
```

-   `nav` : Home, About, Skills 등 주요 메뉴 영역입니다.

``` html
<main>
```

-   `main` : 페이지의 핵심 콘텐츠 전체를 감쌉니다.

``` html
<section id="about" class="about reveal">
```

-   `section` : About처럼 하나의 주제를 가진 영역을 구분합니다.

``` html
<article class="skill-card">
```

-   `article` : 각각 독립적으로 구분할 수 있는 기술 카드에 사용했습니다.

``` html
<footer class="site-footer">
```

-   `footer` : 페이지 하단의 이름, 링크, 저작권 정보를 담습니다.

폼의 `label`과 입력창도 실제로 연결했습니다.

``` html
<label for="email">이메일</label>
<input type="email" id="email" name="email" required>
```

`for="email"`과 `id="email"`이 연결되어 어떤 입력창의 설명인지 알 수
있습니다.

------------------------------------------------------------------------

### 3. CSS 변수와 테마 관리

반복해서 사용하는 색상, 폰트, 간격은 `:root`의 CSS 변수로 정의했습니다.

예를 들어 배경색이나 글자색을 여러 선택자에 각각 직접 작성하는 대신
하나의 변수로 관리하면 디자인을 변경할 때 변수 값만 수정해 관련 스타일을
일관되게 변경할 수 있습니다.

다크모드도 `[data-theme="dark"]`에서 같은 변수들의 값만 다르게
정의했습니다.

따라서 각 요소의 CSS를 다시 작성하지 않고 테마에 따라 변수 값이 바뀌면서
전체 화면의 색상이 함께 변경됩니다.

#### 실제 코드에서 확인

`style.css`의 실제 CSS 변수입니다.

``` css
:root {
    --color-background: #f8f5ef;
    --color-text: #332e2a;
    --color-accent: #8a6f58;
}

[data-theme="dark"] {
    --color-background: #211e1b;
    --color-text: #f3eee8;
    --color-accent: #c2a487;
}
```

같은 변수 이름의 값만 바꾸기 때문에 각 요소의 색상을 하나씩 다시
작성하지 않아도 전체 테마가 함께 변경됩니다.

------------------------------------------------------------------------

### 4. Flexbox와 Grid

Flexbox와 Grid는 배치하려는 요소의 형태에 따라 구분해서 사용했습니다.

Flexbox는 네비게이션이나 About 영역처럼 요소를 **한 방향으로 배치하고
정렬하는 것이 중요한 곳**에 사용했습니다.

Grid는 Skills와 Projects처럼 여러 개의 카드를 **행과 열 형태로 배치하고
화면 크기에 따라 카드 수가 자연스럽게 변경되어야 하는 곳**에
사용했습니다.

즉,

**한 방향의 정렬 → Flexbox**

**여러 카드의 행·열 배치 → Grid**

라는 기준으로 선택했습니다.

#### 실제 코드에서 확인

네비게이션은 한 방향 정렬이 중요해서 Flexbox를 사용했습니다.

``` css
.navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
```

여러 프로젝트 카드는 행과 열로 배치하기 위해 Grid를 사용했습니다.

``` css
.projects-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 24px;
}
```

즉, **한 방향 정렬은 Flexbox**, **여러 카드의 행·열 배치는 Grid**로
구분했습니다.

------------------------------------------------------------------------

### 5. DOM 선택과 이벤트 처리

JavaScript에서는 `querySelector()`와 `querySelectorAll()`을 이용해
필요한 HTML 요소를 선택했습니다.

HTML에 `onclick`과 같은 JavaScript 동작을 직접 작성하지 않고
`addEventListener()`를 사용해 JavaScript 파일에서 이벤트를 연결했습니다.

이렇게 하면 HTML은 페이지 구조에 집중하고 JavaScript는 사용자 동작
처리에 집중할 수 있어 구조와 동작을 분리해서 관리할 수 있습니다.

프로젝트에서는 다음과 같은 이벤트를 사용했습니다.

-   `click` : 햄버거 메뉴, 다크모드, 맨 위로 이동
-   `scroll` : 헤더 스타일과 맨 위 버튼 표시
-   `submit` : Contact 폼 검사
-   `input` : 입력 내용 수정 시 오류 메시지 제거

예를 들어 햄버거 버튼을 클릭하면 `classList.toggle()`로 `active`
클래스를 변경하고, CSS가 해당 클래스에 맞는 메뉴 화면을 표시합니다.

**사용자 이벤트 → JavaScript 실행 → 상태 또는 DOM 변경 → 화면 변경**

이라는 흐름으로 동작합니다.

#### 실제 코드에서 확인

햄버거 메뉴 요소를 선택하고 클릭 이벤트를 연결한 실제 코드입니다.

``` javascript
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});
```

`querySelector()`로 HTML 요소를 찾고, `addEventListener()`로 클릭을
감지한 뒤 `active` 클래스를 변경합니다. HTML의 `onclick` 속성은 사용하지
않았습니다.

------------------------------------------------------------------------

### 6. ES6+ JavaScript와 배열 처리

이 프로젝트에서는 `const`, 화살표 함수, 구조 분해 할당, 템플릿 리터럴,
`map()` 등의 JavaScript 문법을 사용했습니다.

GitHub API에서 받은 저장소 데이터는 배열 형태이므로 `map()`을 이용해
저장소 하나하나를 프로젝트 카드 HTML로 변환했습니다.

처리 과정은 다음과 같습니다.

**GitHub 저장소 배열 → `map()` 실행 → 각 저장소 정보 추출 → 템플릿
리터럴로 카드 생성 → `join("")` → `innerHTML`로 화면 표시**

구조 분해 할당을 이용해 저장소 객체에서 `name`, `description`,
`language`, `html_url` 값을 꺼내 사용했습니다.

GitHub API에서 받은 전체 저장소 배열에는 `filter()`를 적용하여 fork
저장소를 제외하고 직접 관리하는 저장소만 선별했습니다.

선별된 저장소 배열에 `map()`을 적용하여 각 저장소를 프로젝트 카드 HTML로
변환했습니다.

처리 과정은 다음과 같습니다.

**GitHub 저장소 배열 → `filter()`로 fork 저장소 제외 → `map()`으로 카드
생성 → `join("")` → `innerHTML`로 화면 표시**

#### 실제 코드에서 확인

GitHub API에서 받은 저장소 중 fork 저장소를 제외하고, 남은 저장소를
카드로 변환합니다.

``` javascript
state.filteredRepositories = state.repositories.filter(
    (repository) => !repository.fork
);

const projectCards = state.filteredRepositories.map((repository) => {
    const { name, description, language, html_url } = repository;
    // 각 저장소를 프로젝트 카드 HTML로 변환
});
```

-   `filter()` : 조건에 맞는 저장소만 선별합니다.
-   `map()` : 선별된 저장소 각각을 화면에 표시할 카드로 변환합니다.
-   구조 분해 할당 : `name`, `description`, `language`, `html_url`을
    꺼내 사용합니다.

------------------------------------------------------------------------

### 7. Fetch API와 비동기 처리

GitHub의 공개 저장소 정보를 가져오기 위해 `fetch()`를 사용했습니다.

외부 API의 응답은 즉시 도착하는 것이 아니기 때문에 `async/await`을
이용해 응답을 기다린 후 다음 작업을 진행하도록 구성했습니다.

API 호출 부분은 `try/catch`로 감싸 정상적인 응답과 오류 상황을
구분했습니다.

정상적으로 데이터를 받으면 프로젝트 카드를 만들고, 데이터가 없으면 빈
상태를 표시합니다.

API 호출 과정에서 오류가 발생하면 `catch`에서 오류 메시지를 표시하며,
일반적인 요청 실패의 경우 사용자가 다시 호출할 수 있는 버튼을
제공합니다.

따라서 API 기능은 단순히 데이터를 가져오는 것뿐 아니라 다음 상태를 함께
고려했습니다.

**로딩 → 성공 / 빈 결과 / 오류 → 필요한 화면 업데이트**

#### 실제 코드에서 확인

GitHub API 응답을 기다리고 오류를 처리하는 핵심 부분입니다.

``` javascript
try {
    const response = await fetch(githubApiUrl);

    if (response.status === 403) {
        throw new Error("GITHUB_RATE_LIMIT");
    }

    if (!response.ok) {
        throw new Error(`HTTP 오류: ${response.status}`);
    }

    state.repositories = await response.json();
} catch (error) {
    state.error = error.message;
}
```

`await`로 API 응답을 기다리고, 문제가 생기면 `catch`에서 오류 상태를
처리합니다.

------------------------------------------------------------------------

### 8. 상태 변화와 화면 업데이트

GitHub API 기능에서는 관련 상태를 하나의 `state` 객체에 모아
관리했습니다.

`state` 객체에서는 다음 상태를 관리합니다.

-   `repositories` : API에서 받은 전체 저장소
-   `filteredRepositories` : `filter()`로 선별한 저장소
-   `loading` : API 데이터를 불러오는 중인지 나타내는 상태
-   `error` : API 요청 중 발생한 오류 상태

API 요청이 시작되면 `loading`을 `true`로 변경하고, 데이터를 정상적으로
받거나 오류가 발생하면 다시 `false`로 변경합니다.

API에서 받은 데이터는 `repositories`에 저장하고, `filter()`로 fork
저장소를 제외한 결과는 `filteredRepositories`에 저장합니다. 이후 선별된
데이터를 `map()`으로 프로젝트 카드로 변환하여 화면에 표시합니다.

오류가 발생하면 오류 내용을 `error`에 저장하고 오류 안내 화면을
표시합니다.

관련 상태를 하나의 객체에 모으면 여러 일반 변수로 각각 관리하는 것보다
현재 상태를 한곳에서 확인하기 쉽고, 상태 변경과 화면 업데이트의 흐름을
추적하기 편리합니다.

동작 흐름은 다음과 같습니다.

**API 요청 → `state` 변경 → `filter()`로 데이터 선별 → `map()`으로 카드
생성 → DOM 업데이트 → 화면 변경**

#### 실제 코드에서 확인

GitHub API와 관련된 상태를 하나의 객체에 모았습니다.

``` javascript
const state = {
    repositories: [],
    filteredRepositories: [],
    loading: false,
    error: null
};
```

-   `repositories` : API에서 받은 전체 저장소
-   `filteredRepositories` : 필터링한 저장소
-   `loading` : 데이터를 불러오는 중인지 여부
-   `error` : 오류 내용

여러 변수를 흩어 놓지 않고 한곳에서 관리해 **상태 변경 → DOM 업데이트 →
화면 변경** 흐름을 확인하기 쉽게 했습니다.

------------------------------------------------------------------------

### 9. 모바일 퍼스트 반응형 설계

이 프로젝트는 모바일 화면의 기본 스타일을 먼저 작성하고, 화면이 커질수록
미디어 쿼리를 이용해 태블릿과 데스크톱 레이아웃을 확장하는 모바일 퍼스트
방식으로 구현했습니다.

기본 CSS는 모바일 화면을 기준으로 작성하고, `768px` 이상에서는 태블릿,
`1024px` 이상에서는 데스크톱 화면에 맞게 레이아웃을 조정했습니다.

모바일 퍼스트 방식을 사용하면 작은 화면에서 필요한 핵심 콘텐츠와 기능을
먼저 구성한 뒤 큰 화면에 필요한 레이아웃을 추가할 수 있어 반응형 구조를
관리하기 쉽습니다.

#### 실제 코드에서 확인

화면 크기에 따라 레이아웃을 변경하는 실제 CSS입니다.

``` css
@media (max-width: 768px) {
    .menu-toggle {
        display: block;
    }

    .nav-menu {
        display: none;
    }

    .about {
        flex-direction: column;
    }
}
```

작은 화면에서는 햄버거 버튼을 표시하고 일반 메뉴를 숨기며, About 영역도
세로로 배치합니다. 화면 크기에 맞춰 필요한 레이아웃만 변경하는 방식으로
반응형 화면을 구성했습니다.

------------------------------------------------------------------------

## 📝 프로젝트를 진행하며 배운 점

이번 프로젝트를 통해 HTML, CSS, JavaScript가 각각 구조, 디자인, 동작을
담당하면서 하나의 웹페이지를 구성하는 과정을 직접 경험했습니다.

특히 단순히 화면을 만드는 것에서 끝나는 것이 아니라 사용자의 행동에 따라
상태가 변경되고, 그 결과 DOM이 변경되어 실제 화면이 달라지는 흐름을
이해할 수 있었습니다.

GitHub API를 연동하면서 `fetch`, `async/await`, `try/catch`를 이용한
비동기 처리 방법을 익혔고, API에서 받은 배열 데이터를 `filter()`로
선별하고 `map()`으로 프로젝트 카드로 변환하는 과정도 적용했습니다.

다크모드를 구현하면서는 사용자가 직접 선택한 테마를 `localStorage`에
저장하는 방법과, (⭐ 보너스 미션)저장된 설정이 없을 때 `prefers-color-scheme`을 이용해
운영체제의 테마를 확인하는 방법을 배웠습니다.

또한 기능을 구현하는 것뿐만 아니라 실제 브라우저와 GitHub Pages에서
기능이 정상적으로 작동하는지 직접 확인하는 과정도 중요하다는 것을 알게
되었습니다.

------------------------------------------------------------------------

## 🚀 프로젝트를 마치며

처음에는 각각의 HTML, CSS, JavaScript 기능을 개별적으로 구현하는 데
집중했지만, 프로젝트를 완성하면서 여러 기능이 서로 연결되어 하나의
웹서비스가 만들어지는 과정을 이해할 수 있었습니다.

특히 문제가 발생했을 때 코드를 무조건 수정하기보다 브라우저 개발자
도구와 실행 결과를 확인하면서 원인을 찾아가는 과정이 중요하다는 점을
배웠습니다.

이번 프로젝트에서 익힌 반응형 웹, DOM 조작, 이벤트 처리, 상태 관리, API
연동과 GitHub Pages 배포 경험을 바탕으로 앞으로는 더 다양한 기능을 가진
웹서비스 개발로 확장해 보고자 합니다.
