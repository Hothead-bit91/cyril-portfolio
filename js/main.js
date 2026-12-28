// =========================
// CURRENT YEAR
// =========================

const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();


// =========================
// PROJECT DATA
// =========================

const projects = [
    {
        title: "BABS Website",

        description:
            "A modern and responsive landing page designed to showcase the BABS brand through a clean and user-friendly interface.",

        category: "website",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript"
        ],

        image:
            "assets/images/projects/babs-website.jpg",

        imageAlt:
            "BABS website landing page designed and developed by Cyril Wambua",

        github:
            "https://github.com/Hothead-bit91/babs-website",

        liveDemo: "https://babs-website-iota.vercel.app",

        featured: true
    },

    {
        title: "Sumerian Kenya Website",

        description: "Sumerian Kenya is a female-led digital marketing and growth agency based in Nairobi, offering affordable, SME-focused solutions including social media management, website development, graphic design, SEO, and online advertising to help businesses build stronger brands and increase their online visibility.",

        category: "website",

        technologies: [
            "Next.js",
            "Tailwind CSS",
            "React.js"
        ],

        image: 
            "assets/images/projects/Sumerian Kenya.png",

        imageAlt:
            "Sumerian Kenya website designed and developed by Cyril Wambua",

        github:
            "https://github.com/Hothead-bit91/sumerian-kenya-website",

        liveDemo: "https://www.sumerian.co.ke",

        featured: false
        
    }
];


// =========================
// PROJECT ELEMENTS
// =========================

const featuredProjectContainer =
    document.getElementById("featured-project");

const projectsContainer =
    document.getElementById("projects-container");


// =========================
// CREATE TECHNOLOGY TAGS
// =========================

function createTechnologyTags(technologies) {

    return technologies
        .map(
            (technology) => `
                <span class="project-tag">
                    ${technology}
                </span>
            `
        )
        .join("");
}


// =========================
// RENDER FEATURED PROJECT
// =========================

function renderFeaturedProject() {

    const featuredProject =
        projects.find(
            (project) =>
                project.featured === true
        );


    if (!featuredProject) {
        featuredProjectContainer.innerHTML = "";
        return;
    }


    const technologies =
        createTechnologyTags(
            featuredProject.technologies
        );


    featuredProjectContainer.innerHTML = `

        <article class="featured-project-card">

            <div class="featured-project-image">

                <img
                    src="${featuredProject.image}"
                    alt="${featuredProject.imageAlt}"
                    width="1366"
                    height="604"
                    loading="eager"
                    decoding="async"
                >

            </div>


            <div class="featured-project-content">

                <p class="featured-label">
                    FEATURED PROJECT
                </p>


                <p class="project-category">
                    ${featuredProject.category}
                </p>


                <h3>
                    ${featuredProject.title}
                </h3>


                <p class="project-description">
                    ${featuredProject.description}
                </p>


                <div class="project-technologies">

                    ${technologies}

                </div>


                <div class="project-links">

                    <a
                        href="${featuredProject.github}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View Code ↗
                    </a>


                    ${
                        featuredProject.liveDemo
                            ? `
                                <a
                                    href="${featuredProject.liveDemo}"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Live Demo ↗
                                </a>
                            `
                            : ""
                    }

                </div>

            </div>

        </article>

    `;
}


// =========================
// RENDER OTHER PROJECTS
// =========================

function renderProjects(filter = "all") {

    const filteredProjects =
        projects.filter((project) => {

            const isNotFeatured =
                project.featured === false;

            const matchesFilter =
                filter === "all"
                    ? true
                    : project.category === filter;

            return isNotFeatured && matchesFilter;

        });


    projectsContainer.innerHTML =
        filteredProjects
            .map((project) => {

                const technologies =
                    createTechnologyTags(
                        project.technologies
                    );


                return `

                    <article class="project-card">

                        <div class="project-image">

                            <img
                                src="${project.image}"
                                alt="${project.imageAlt || project.title + " project preview"}"
                                width="1200"
                                height="675"
                                loading="lazy"
                                decoding="async"
                            >

                        </div>


                        <div class="project-content">

                            <p class="project-category">
                                ${project.category}
                            </p>


                            <h3>
                                ${project.title}
                            </h3>


                            <p class="project-description">
                                ${project.description}
                            </p>


                            <div class="project-technologies">

                                ${technologies}

                            </div>


                            <div class="project-links">

                                <a
                                    href="${project.github}"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    View Code ↗
                                </a>


                                ${
                                    project.liveDemo
                                        ? `
                                            <a
                                                href="${project.liveDemo}"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                Live Demo ↗
                                            </a>
                                        `
                                        : ""
                                }

                            </div>

                        </div>

                    </article>

                `;

            })
            .join("");


    if (filteredProjects.length === 0) {

        projectsContainer.innerHTML = "";

    }

}


// =========================
// INITIALIZE PROJECTS
// =========================

renderFeaturedProject();

renderProjects();

// =========================
// PROJECT FILTERING
// =========================

const filterButtons =
    document.querySelectorAll(".filter-btn");


filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const filter =
            button.dataset.filter;


        filterButtons.forEach(
            (filterButton) => {

                filterButton.classList.remove(
                    "active"
                );

            }
        );


        button.classList.add(
            "active"
        );


        renderProjects(filter);

    });

});

// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle =
    document.querySelector(".menu-toggle");

const navLinks =
    document.querySelector(".nav-links");


function closeMobileMenu() {

    navLinks.classList.remove("active");

    menuToggle.classList.remove("active");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );
}


function openMobileMenu() {

    navLinks.classList.add("active");

    menuToggle.classList.add("active");

    menuToggle.setAttribute(
        "aria-expanded",
        "true"
    );

    menuToggle.setAttribute(
        "aria-label",
        "Close navigation menu"
    );
}


menuToggle.addEventListener(
    "click",
    () => {

        const isOpen =
            menuToggle.getAttribute(
                "aria-expanded"
            ) === "true";


        if (isOpen) {

            closeMobileMenu();

        } else {

            openMobileMenu();

        }

    }
);


// =========================
// CLOSE MENU AFTER CLICK
// =========================

const navigationLinks =
    document.querySelectorAll(
        ".nav-links a"
    );


navigationLinks.forEach((link) => {

    link.addEventListener(
        "click",
        () => {

            closeMobileMenu();

        }
    );

});

// =========================
// SKILLS DATA
// =========================

const skillGroups = [
    {
        title: "Frontend",
        description:
            "Building responsive and interactive user interfaces.",

        skills: [
            "HTML5",
            "CSS3",
            "JavaScript",
        ]
    },

    {
        title: "Backend & Data",
        description:
            "Working with server-side technologies and databases.",

        skills: [
            "PHP",
            "SQL"
        ]
    },

    {
        title: "Tools & Frameworks",
        description:
            "Tools and frameworks that improve development workflow.",

        skills: [
            "Tailwind CSS",
            "React.js",
            "Next.js",
            "Git",
            "VS Code"
        ]
    }
];

// =========================
// RENDER SKILLS
// =========================

const skillsContainer =
    document.getElementById("skills-container");


function renderSkills() {

    skillsContainer.innerHTML =
        skillGroups
            .map((group) => {

                const skills =
                    group.skills
                        .map(
                            (skill) => `
                                <span class="skill-item">
                                    ${skill}
                                </span>
                            `
                        )
                        .join("");


                return `
                    <article class="skill-group">

                        <div class="skill-group-header">

                            <span class="skill-index">
                                ${String(
                                    skillGroups.indexOf(group) + 1
                                ).padStart(2, "0")}
                            </span>

                            <h3>
                                ${group.title}
                            </h3>

                        </div>


                        <p class="skill-group-description">
                            ${group.description}
                        </p>


                        <div class="skill-list">

                            ${skills}

                        </div>

                    </article>
                `;

            })
            .join("");
}


renderSkills();

// =========================
// CONTACT FORM
// =========================

const contactForm =
    document.getElementById("contact-form");

const nameInput =
    document.getElementById("name");

const emailInput =
    document.getElementById("email");

const messageInput =
    document.getElementById("message");

const formStatus =
    document.getElementById("form-status");


function showError(
    input,
    errorElement,
    message
) {

    input.setAttribute(
        "aria-invalid",
        "true"
    );

    errorElement.textContent =
        message;
}


function clearError(
    input,
    errorElement
) {

    input.removeAttribute(
        "aria-invalid"
    );

    errorElement.textContent =
        "";
}


function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


function validateContactForm() {

    let isValid = true;


    // =========================
    // NAME
    // =========================

    if (
        nameInput.value.trim().length < 2
    ) {

        showError(
            nameInput,
            document.getElementById(
                "name-error"
            ),
            "Please enter your name."
        );

        isValid = false;

    } else {

        clearError(
            nameInput,
            document.getElementById(
                "name-error"
            )
        );

    }


    // =========================
    // EMAIL
    // =========================

    if (
        !isValidEmail(
            emailInput.value.trim()
        )
    ) {

        showError(
            emailInput,
            document.getElementById(
                "email-error"
            ),
            "Please enter a valid email address."
        );

        isValid = false;

    } else {

        clearError(
            emailInput,
            document.getElementById(
                "email-error"
            )
        );

    }


    // =========================
    // MESSAGE
    // =========================

    if (
        messageInput.value.trim().length < 10
    ) {

        showError(
            messageInput,
            document.getElementById(
                "message-error"
            ),
            "Please enter at least 10 characters."
        );

        isValid = false;

    } else {

        clearError(
            messageInput,
            document.getElementById(
                "message-error"
            )
        );

    }


    return isValid;
}


// =========================
// LOCAL VALIDATION
// =========================

contactForm.addEventListener(
    "submit",
    (event) => {

        if (!validateContactForm()) {

            event.preventDefault();

            formStatus.textContent =
                "Please correct the errors above.";

            const firstInvalid =
                contactForm.querySelector(
                    '[aria-invalid="true"]'
                );

            if (firstInvalid) {

                firstInvalid.focus();

            }

        }

    }
);

// =========================
// SCROLL REVEAL
// =========================

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.1
        }
    );


revealElements.forEach((element) => {

    revealObserver.observe(element);

});

// =========================
// ACTIVE NAVIGATION
// =========================

const sections =
    document.querySelectorAll("section[id]");

const activeNavLinks =
    document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );


function setActiveNavLink(sectionId) {

    activeNavLinks.forEach((link) => {

        const target =
            link.getAttribute("href");

        link.classList.toggle(
            "active",
            target === `#${sectionId}`
        );

    });

}


const navObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    setActiveNavLink(
                        entry.target.id
                    );

                }

            });

        },
        {
            threshold: 0.3
        }
    );


sections.forEach((section) => {

    navObserver.observe(section);

});

// =========================
// SCROLL PROGRESS
// =========================

const scrollProgress =
    document.getElementById("scroll-progress");


let scrollProgressTicking = false;


function updateScrollProgress() {

    if (scrollProgressTicking) {
        return;
    }


    scrollProgressTicking = true;


    requestAnimationFrame(() => {

        const scrollTop =
            window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;


        const progress =
            scrollHeight > 0
                ? (scrollTop / scrollHeight) * 100
                : 0;


        scrollProgress.style.width =
            `${progress}%`;


        scrollProgressTicking = false;

    });

}


window.addEventListener(
    "scroll",
    updateScrollProgress,
    { passive: true }
);


updateScrollProgress();