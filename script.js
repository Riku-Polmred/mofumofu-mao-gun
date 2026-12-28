function loadCharacters() {

    const list = document.getElementById("characterList");

    const groups = {};

    characters.forEach(character => {

        if (!groups[character.affiliation]) {
            groups[character.affiliation] = [];
        }

        groups[character.affiliation].push(character);

    });

    for (const affiliation in groups) {

        const groupSection = document.createElement("section");

        groupSection.innerHTML = `
            <h2>${affiliation}</h2>
        `;

        groups[affiliation].forEach(character => {

            const characterBox = document.createElement("div");

            let role = "";

            if (affiliation === "幹部") {
                role = character.executiveRole;
            }

            if (affiliation === "官僚") {
                role = character.bureaucratRole;
            }

            if (affiliation === "軍人") {
                role = character.militaryRole;
            }

            if (affiliation === "その他") {
                role = character.executiveRole;
            }

            characterBox.innerHTML = `
    <a href="character.html?name=${encodeURIComponent(character.name)}">
        <h3>${character.name}</h3>
    </a>

    <p class="character-role">${role || ""}</p>

    <p>${character.intro || ""}</p>
`;

            groupSection.appendChild(characterBox);

        });

        list.appendChild(groupSection);

    }

}

loadCharacters();