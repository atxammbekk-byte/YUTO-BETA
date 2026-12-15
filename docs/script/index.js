let splide = new Splide('.splide', {
  type: 'loop',
  perPage: 3,
  focus: 'center',
  autoplay: true,
})

splide.mount()

window.onload = function () {
    location.reload();
};

if (!sessionStorage.getItem("visited")) {
    sessionStorage.setItem("visited", "true");
    location.reload();
}


document.addEventListener("DOMContentLoaded", () => {

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".pr-card");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedFilter = button.dataset.filter;

            filterButtons.forEach((btn) => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            projectCards.forEach((card) => {
                const category = card.dataset.category;

                if (selectedFilter === "all" || selectedFilter === category) {
                    card.classList.remove("hide");
                } else {
                    card.classList.add("hide");
                }
            });
        });
    });


    const splideElement = document.querySelector(".splide");

    if (splideElement) {
        const splide = new Splide(".splide", {
            type: "loop",
            perPage: 3,
            perMove: 1,
            gap: "1rem",
            autoplay: true,
            interval: 3000,
            pauseOnHover: true,
            arrows: true,
            pagination: false,

            breakpoints: {
                1024: {
                    perPage: 2
                },
                600: {
                    perPage: 1
                }
            }
        });

        splide.mount();
    }


    const animatedElements = document.querySelectorAll(
        ".hero-left, .about-img, .about-text, .progres-text, .project-text, .pr-card, .contact"
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    animatedElements.forEach((element) => {
        element.classList.add("reveal");
        observer.observe(element);
    });


    const menuButton = document.querySelector(".menu-toggle");
    const navbarMid = document.querySelector(".navbar-mid");

    if (menuButton && navbarMid) {
        menuButton.addEventListener("click", () => {
            navbarMid.classList.toggle("active");
            menuButton.classList.toggle("active");
        });

        navbarMid.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navbarMid.classList.remove("active");
                menuButton.classList.remove("active");
            });
        });
    }


    const telegramLinks = document.querySelectorAll(".telegram-link");

    telegramLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const username = link.dataset.username;

            if (username) {
                event.preventDefault();
                window.open(
                    `https://t.me/${username}`,
                    "_blank",
                    "noopener,noreferrer"
                );
            }
        });
    });

});


const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".pr-card");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        projectCards.forEach((card) => {

            const category = card.dataset.category;

            if (
                selectedFilter === "all" ||
                selectedFilter === category
            ) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }

        });

    });

});
