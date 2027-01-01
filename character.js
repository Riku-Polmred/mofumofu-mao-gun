function loadCharacter() {

    const params = new URLSearchParams(location.search);
    const name = params.get("name");

    const detail = document.getElementById("characterDetail");
    const title = document.getElementById("characterName");

    const character = characters.find(
        character => character.name === name
    );

    if (!character) {

        detail.innerHTML = `
            <p>キャラクターが見つかりませんでした。</p>
        `;

        return;
    }

    title.textContent = character.name;
document.getElementById("character-id").textContent =
    "ID: " + String(character.id).padStart(6, "0");
    let role = "";

    if (character.affiliation === "幹部") {
        role = character.executiveRole;
    }

    if (character.affiliation === "官僚") {
        role = character.bureaucratRole;
    }

    if (character.affiliation === "軍人") {
        role = character.militaryRole;
    }

    if (character.affiliation === "その他") {
        role = character.executiveRole;
    }


    // 詳細プロフィールの項目を作る
    let extraSections = "";


    if (character.timeline) {

        extraSections += `
            <div class="extra-section">

                <button onclick="toggleSection('timeline')">
                    ▶ 個人年表
                </button>

                <div id="timeline" class="extra-content">
                    <p>${character.timeline}</p>
                </div>

            </div>
        `;

    }


    if (character.authorMemo) {

        extraSections += `
            <div class="extra-section">

                <button onclick="toggleSection('authorMemo')">
                    ▶ 作者メモ
                </button>

                <div id="authorMemo" class="extra-content">
                    <p>${character.authorMemo}</p>
                </div>

            </div>
        `;

    }


    if (character.related) {

    const relatedText = character.related;

    const colonIndex = relatedText.indexOf("：");

    let relatedName = relatedText;
    let relatedDescription = "";

    if (colonIndex !== -1) {

        relatedName = relatedText.substring(0, colonIndex);
        relatedDescription = relatedText.substring(colonIndex + 1);

    }

    extraSections += `
        <div class="extra-section">

            <button onclick="toggleSection('related')">
                ▶ 関連キャラクター
            </button>

            <div id="related" class="extra-content">

                <p>
                    <a href="character.html?name=${encodeURIComponent(relatedName)}">
                        ${relatedName}
                    </a>

                    ${relatedDescription ? `：${relatedDescription}` : ""}
                </p>

            </div>

        </div>
    `;

}


    detail.innerHTML = `

        ${
    character.image
    ? `<img src="${character.image}" alt="${character.name}">`
    : ""
}

        <h2>プロフィール</h2>

        <p>
            <strong>所属：</strong>${character.affiliation || ""}
        </p>

        ${
            role
            ? `<p><strong>役職：</strong>${role}</p>`
            : ""
        }

        ${
            character.creator
            ? `<p><strong>作者：</strong>${character.creator}</p>`
            : ""
        }

        ${
            character.gender
            ? `<p><strong>性別：</strong>${character.gender}</p>`
            : ""
        }

        ${
            character.birthday
            ? `<p><strong>誕生日：</strong>${character.birthday}</p>`
            : ""
        }

        ${
            character.species
            ? `<p><strong>種族：</strong>${character.species}</p>`
            : ""
        }

        ${
            character.age
            ? `<p><strong>年齢：</strong>${character.age}</p>`
            : ""
        }

        ${
            character.likes
            ? `<p><strong>好きなもの：</strong>${character.likes}</p>`
            : ""
        }

        ${
            character.dislikes
            ? `<p><strong>嫌いなもの：</strong>${character.dislikes}</p>`
            : ""
        }

        ${
            character.hobby
            ? `<p><strong>趣味：</strong>${character.hobby}</p>`
            : ""
        }


        <h2>キャラクター紹介</h2>

        <p>
            ${character.intro || ""}
        </p>


        ${
            character.x
            ? `
                <p>
                    <a href="${character.x}" target="_blank">
                        Xを見る
                    </a>
                </p>
            `
            : ""
        }


        ${
            extraSections
            ? `
                <h2>詳細プロフィール</h2>
                ${extraSections}
            `
            : ""
        }

    `;

}


function toggleSection(id) {

    const section = document.getElementById(id);

    if (section.style.display === "none") {

        section.style.display = "block";

    } else {

        section.style.display = "none";

    }

}


loadCharacter();