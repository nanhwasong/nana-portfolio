const currentYear = document.querySelector("#current-year");

currentYear.textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

        const targetId = link.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        targetSection.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth"
        });

        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});
const siteHeader = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
    if (window.scrollY >= 60) {
        siteHeader.classList.add("scrolled");
    } else {
        siteHeader.classList.remove("scrolled");
    }
});
const scrollTopButton = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {
    if (window.scrollY >= 300) {
        scrollTopButton.classList.add("visible");
    } else {
        scrollTopButton.classList.remove("visible");
    }
});
scrollTopButton.addEventListener("click", () => {
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
    });
});
const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;

if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.textContent = "☀";
    themeToggle.setAttribute("aria-label", "라이트 모드로 변경");
} else {
    document.documentElement.removeAttribute("data-theme");
    themeToggle.textContent = "☾";
    themeToggle.setAttribute("aria-label", "다크 모드로 변경");
}

themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");

        themeToggle.textContent = "☾";
        themeToggle.setAttribute("aria-label", "다크 모드로 변경");
    } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");

        themeToggle.textContent = "☀";
        themeToggle.setAttribute("aria-label", "라이트 모드로 변경");
    }
});
const revealSections = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.2
    }
);

revealSections.forEach((section) => {
    revealObserver.observe(section);
});
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");
const formResult = document.querySelector("#form-result");
nameInput.addEventListener("input", () => {
    nameError.textContent = "";
});

emailInput.addEventListener("input", () => {
    emailError.textContent = "";
});

messageInput.addEventListener("input", () => {
    messageError.textContent = "";
});
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    nameError.textContent = "";

    if (nameInput.value.trim() === "") {
        nameError.textContent = "이름을 입력해 주세요.";
    }

    emailError.textContent = "";

    if (emailInput.value.trim() === "") {
        emailError.textContent = "이메일을 입력해 주세요.";
    } else if (!emailInput.validity.valid) {
        emailError.textContent = "올바른 이메일 형식으로 입력해 주세요.";
    }
    messageError.textContent = "";

    if (messageInput.value.trim() === "") {
        messageError.textContent = "메시지를 입력해 주세요.";
    }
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
const projectsStatus = document.querySelector("#projects-status");
const projectsList = document.querySelector("#projects-list");
const githubApiUrl = "https://api.github.com/users/nanhwasong/repos";
const state = {
    repositories: [],
    filteredRepositories: [],
    loading: false,
    error: null
};
const fetchProjects = async () => {
    state.loading = true;
    state.error = null;

    projectsStatus.textContent = "GitHub 저장소를 불러오는 중입니다.";
    projectsList.replaceChildren();

    try {
        const response = await fetch(githubApiUrl);

        if (response.status === 403) {
            throw new Error("GITHUB_RATE_LIMIT");
        }

        if (!response.ok) {
            throw new Error(`HTTP 오류: ${response.status}`);
        }

       state.repositories = await response.json();

state.filteredRepositories = state.repositories.filter(
    (repository) => !repository.fork
);

        if (state.repositories.length === 0) {
    state.loading = false;
    projectsStatus.textContent = "공개된 GitHub 저장소가 없습니다.";
    return;
}
        projectsStatus.textContent =
           `${state.filteredRepositories.length}개의 공개 저장소를 표시합니다.`;
       const projectCards = state.filteredRepositories.map((repository) => {
        const {
                name,
                description,
                language,
                html_url
            } = repository;

            return `
        <article class="project-card">
            <h3>${name}</h3>
            <p>${description || "등록된 프로젝트 설명이 없습니다."}</p>
            <p>Language: ${language || "정보 없음"}</p>
            <a href="${html_url}" target="_blank" rel="noopener noreferrer">
                GitHub에서 보기
            </a>
        </article>
    `;
        });

        projectsList.innerHTML = projectCards.join("");
        state.loading = false;
    } catch (error) {
    state.loading = false;
    state.error = error.message;

    console.error("GitHub 저장소를 불러오지 못했습니다.", error);

        if (error.message === "GITHUB_RATE_LIMIT") {
            projectsStatus.textContent =
                "GitHub API 요청 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.";
        } else {
            projectsStatus.textContent =
                "GitHub 저장소를 불러오지 못했습니다.";

            const retryButton = document.createElement("button");
            retryButton.type = "button";
            retryButton.textContent = "다시 시도";

            retryButton.addEventListener("click", () => {
                fetchProjects();
            });

            projectsStatus.appendChild(retryButton);
        }
    }
};

fetchProjects();