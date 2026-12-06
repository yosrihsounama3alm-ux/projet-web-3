const projectList = document.getElementById("project-list");

async function loadProjects() {

    try {

        let response = await fetch("../shared/data/projects.json");

        if (!response.ok) {
            throw new Error("Erreur de chargement du fichier JSON");
        }

        let projects = await response.json();

        projectList.innerHTML = "";

        projects.forEach(project => {

            let card = document.createElement("article");

            card.classList.add("project-card");

            card.innerHTML = `
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <span>${project.category}</span>
            `;

            projectList.appendChild(card);

        });

    } catch (error) {

        console.error("Erreur :", error);

        projectList.innerHTML = "<p>Impossible de charger les projets.</p>";

    }

}
if (projectList) {
    loadProjects();
}

let allProjects = [];

async function loadProjects() {

    try {

        const response = await fetch("../shared/data/projects.json");

        if (!response.ok) {
            throw new Error("Erreur de chargement JSON");
        }

        allProjects = await response.json();

        displayProjects(allProjects);

    } catch (error) {

        console.error("Erreur :", error);

        const projectList = document.getElementById("project-list");

        if (projectList) {
            projectList.innerHTML = "<p>Impossible de charger les projets.</p>";
        }

    }
}

function displayProjects(projects) {

    const projectList = document.getElementById("project-list");

    if (!projectList) return;

    projectList.innerHTML = "";

    if (projects.length === 0) {
        projectList.innerHTML = "<p>Aucun projet trouvé.</p>";
        return;
    }

    projects.forEach(project => {

        const card = document.createElement("article");

        card.classList.add("project-card");

        card.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <span>${project.category}</span>
        `;

        projectList.appendChild(card);

    });

}

const searchInput = document.getElementById("search-project");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const searchValue = this.value.toLowerCase();

        const filteredProjects = allProjects.filter(project =>
            project.title.toLowerCase().includes(searchValue) ||
            project.description.toLowerCase().includes(searchValue)
        );

        displayProjects(filteredProjects);

    });

}

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        const category = this.dataset.category;

        let filteredProjects;

        if (category === "Tous") {

            filteredProjects = allProjects;

        } else {

            filteredProjects = allProjects.filter(project =>
                project.category === category
            );

        }

        displayProjects(filteredProjects);

    });

});

loadProjects();
