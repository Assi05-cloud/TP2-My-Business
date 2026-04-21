const ideas = [
    "Vente en ligne",
    "Ventes des accessoires électroniques",
    "Ventes des ebooks",
    "Créer un AirBNB",
    "Maintenance informatique"
];

let currentIdeaIndex = 0;

function showIdea() {
    const ideaText = document.getElementById("idea-text");
    ideaText.textContent = ideas[currentIdeaIndex];
    const modal = document.getElementById("modal");
    modal.style.display = "block";
}

function nextIdea() {
    currentIdeaIndex++;
    if (currentIdeaIndex >= ideas.length) {
        currentIdeaIndex = 0;
    }
    showIdea();
}

function saveIdea() {
    const ideaText = document.getElementById("idea-text");
    const idea = ideaText.textContent;
    const ideasContainer = document.getElementById("ideas-container");
    const ideaElement = document.createElement("div");
    ideaElement.classList.add("idea");
    ideaElement.textContent = idea;
    ideasContainer.appendChild(ideaElement);
    modal.style.display = "none";
}

const generateButton = document.getElementById("generate-idea-button");
generateButton.addEventListener("click", showIdea);

const nextButton = document.getElementById("next-idea");
nextButton.addEventListener("click", nextIdea);

const saveButton = document.getElementById("save-idea");
saveButton.addEventListener("click", saveIdea);