
/* =========================
   CREATE FALLING PETALS
========================== */

function createPetals() {

    const numberOfPetals = 25;

    for (let i = 0; i < numberOfPetals; i++) {

        const petal = document.createElement("div");

        petal.className = "petal";

        petal.style.left =
            Math.random() * 100 + "vw";

        petal.style.animationDuration =
            (6 + Math.random() * 8) + "s";

        petal.style.animationDelay =
            Math.random() * 8 + "s";

        petal.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        document.body.appendChild(petal);
    }
}

createPetals();


/* =========================
   SCROLL REVEAL
========================== */

const revealElements =
    document.querySelectorAll(".reveal");

const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                }

            });

        },
        {
            threshold: 0.15
        }
    );

revealElements.forEach(element => {
    observer.observe(element);
});