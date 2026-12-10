// WATAIR - JAVASCRIPT

// 1. NAVIGATION
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", function() {
    navLinks.classList.toggle("open");
});

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("open");
    });
});


// 2. HEADER BEIM SCROLLEN
const header = document.getElementById("header");

window.addEventListener("scroll", function() {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


// 3. SCROLL-ANIMATIONEN
const animatedElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

animatedElements.forEach(function(element) {
    observer.observe(element);
});


// 4. GERÄTEKOMPONENTEN
const componentButtons = document.querySelectorAll(".component");
const componentDetail = document.getElementById("componentDetail");

const componentInformation = [
    {
        title: "Lufteinlass und Vorfilter",
        text: "Über den Lufteinlass gelangt Umgebungsluft in das Gerät. Ein Vorfilter soll größere Staub- und Schmutzpartikel zurückhalten, bevor die Luft weitergeleitet wird."
    },
    {
        title: "Lüfter",
        text: "Der Lüfter sorgt dafür, dass die Umgebungsluft durch das Gerät strömt. Die Luftbewegung ist wichtig, damit kontinuierlich neue feuchte Luft zum Kühlbereich gelangt."
    },
    {
        title: "Kühlmodul",
        text: "Das Kühlmodul kühlt die Luft ab. Wenn die Luft ausreichend abgekühlt wird, kann ein Teil der enthaltenen Feuchtigkeit zu flüssigem Wasser kondensieren."
    },
    {
        title: "Kondensatwanne",
        text: "Die Kondensatwanne fängt das Wasser auf, das sich am gekühlten Bereich bildet. Von dort kann es kontrolliert in den Wassertank geleitet werden."
    },
    {
        title: "Wassertank",
        text: "Der Tank dient als Zwischenspeicher für das gewonnene Wasser. Er soll außerdem so gestaltet sein, dass das Wasser möglichst geschützt aufbewahrt wird."
    },
    {
        title: "Display und Steuerung",
        text: "Die Steuerung überwacht Sensoren und steuert die Bauteile. Das Display kann später beispielsweise Temperatur, Luftfeuchtigkeit, Betriebszustand und Wassermenge anzeigen."
    },
    {
        title: "Filterstufen",
        text: "Die geplanten Filterstufen sollen die Wasserqualität verbessern. Welche Filter notwendig sind, muss durch Untersuchungen und Wasseranalysen bestimmt werden."
    },
    {
        title: "Pumpe und Wasserweg",
        text: "Die Pumpe transportiert das Wasser durch die vorgesehenen Leitungen. Der Wasserweg verbindet die Auffangwanne, den Tank und die Aufbereitungsstufen."
    }
];

componentButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        componentButtons.forEach(function(otherButton) {
            otherButton.classList.remove("active");
        });

        button.classList.add("active");

        const componentNumber = Number(button.dataset.component);
        const information = componentInformation[componentNumber];

        const label = document.createElement("span");
        label.className = "eyebrow";
        label.textContent = "BAUTEIL " + String(componentNumber + 1).padStart(2, "0");

        const heading = document.createElement("h3");
        heading.textContent = information.title;

        const paragraph = document.createElement("p");
        paragraph.textContent = information.text;

        componentDetail.replaceChildren(label, heading, paragraph);
    });
});


// 5. DEMO-FORMULAR
const interestForm = document.getElementById("interestForm");
const formCard = document.getElementById("formCard");
const successCard = document.getElementById("successCard");
const successMessage = document.getElementById("successMessage");
const backButton = document.getElementById("backButton");

interestForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!interestForm.checkValidity()) {
        interestForm.reportValidity();
        return;
    }

    const firstName = document.getElementById("firstName").value;
    const interest = document.getElementById("interest").value;

    successMessage.textContent =
        "Hallo " + firstName +
        "! Deine Demo-Anfrage zum Thema " +
        interest +
        " wurde erfolgreich simuliert.";

    formCard.style.display = "none";
    successCard.classList.add("visible");

    successCard.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // Die Formulardaten werden nicht gespeichert.
    // Es wird nichts an einen Server gesendet.
    // Es findet keine echte Bestellung statt.
});


// 6. ZURÜCK ZUM FORMULAR
backButton.addEventListener("click", function() {
    successCard.classList.remove("visible");
    formCard.style.display = "block";
    interestForm.reset();

    formCard.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});