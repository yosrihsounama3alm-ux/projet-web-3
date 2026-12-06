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
