const tasks = [
    { question: "Wer ist der Mann, _____ du die ganze Zeit anschaust?", answer: "den" },
    { question: "Ich habe eine Freundin, _____ Johnny Depp nicht gefällt.", answer: "der" },
    { question: "Hast du das Buch gelesen, _____ da auf dem Tisch liegt?", answer: "das" },
    { question: "Hast du einen Freund, _____ du alles erzählen kannst?", answer: "dem" },
    { question: "Wie heißt der Sänger, _____ du so toll findest?", answer: "den" },
    { question: "Wohin fährt der Bus, _____ hier steht?", answer: "der" },
    { question: "Schon wieder diese komische Frau, _____ so viel redet!", answer: "die" },
    { question: "Es gibt viele Menschen, _____ Alkohol nicht schmeckt.", answer: "denen" },
    { question: "Wie findest du den Film, _____ wir gestern gesehen haben?", answer: "den" },
    { question: "Wo ist der Junge, _____ dieser Hund gehört?", answer: "dem" },
    { question: "Wann kommen die Leute, _____ du zum Essen eingeladen hast?", answer: "die" },
    { question: "Ich hätte gern ein Haus, _____ direkt am Meer liegt.", answer: "das" },
    { question: "Hier sind die Leute, _____ mit dir sprechen wollen.", answer: "die" },
    { question: "Woher kommt das Mädchen, _____ du gestern kennengelernt hast?", answer: "das" },
    { question: "Erinnerst du dich an den Fußballspieler, _____ nach dem Spiel geweint hat?", answer: "der" },
    { question: "Die Studenten, _____ das Auto gehört, kommen aus Kenia.", answer: "denen" },
    { question: "Ist München die Stadt, _____ dir am besten gefällt?", answer: "die" },
    { question: "Wer ist der Mann, _____ du einen Kuss gegeben hast?", answer: "dem" }
];

const container = document.getElementById("cardsContainer");
const fireworks = document.getElementById("fireworks");

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function createCards(tasks) {
    container.innerHTML = "";

    shuffle(tasks).forEach(task => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">${task.question}</div>
                <div class="card-back">
                    <p>${task.answer}</p>
                    <div>
                        <button class="correctBtn">✅</button>
                        <button class="wrongBtn">❌</button>
                    </div>
                </div>
            </div>
        `;

        // Klicken auf die Karte dreht sie um, wenn sie noch nicht umgedreht ist
        // card.addEventListener("click", () => {
        //     if (!card.classList.contains("flipped")) {
        //         card.classList.add("flipped");
        //     }
        // });


        card.addEventListener("click", () => {
            card.classList.toggle("flipped");
        });


        // Beim "Richtig"-Button entfernen wir die Karte
        card.querySelector(".correctBtn").onclick = (e) => {
            e.stopPropagation(); // Prevent card flip
            card.classList.add("fade-out"); // fades out a card when you click the "checked" sign

            // Wait for the transition to finish before removing
            setTimeout(() => {
                card.remove();
                checkEnd();
            }, 600); // Match the CSS transition duration
        };


        // Beim "Falsch"-Button soll die Karte nach 1 Sekunde wieder umgedreht und neu positioniert werden
        card.querySelector(".wrongBtn").onclick = (e) => {
            e.stopPropagation();
            setTimeout(() => {
                card.classList.remove("flipped");
                repositionCard(card);
            }, 1000);
        };

        container.appendChild(card);
    });
}

// Diese Funktion entfernt die Karte aus dem Container und fügt sie an einer zufälligen Position wieder ein.
function repositionCard(card) {
    // Zuerst entfernen wir die Karte aus dem Container
    container.removeChild(card);
    // Bestimme die Anzahl der aktuell vorhandenen Karten
    const children = container.children;
    // Wähle einen zufälligen Index zwischen 0 und der Anzahl der vorhandenen Karten (inklusive Möglichkeit, am Ende einzufügen)
    const randomIndex = Math.floor(Math.random() * (children.length + 1));
    if (randomIndex === children.length) {
        container.appendChild(card);
    } else {
        container.insertBefore(card, children[randomIndex]);
    }
}



// Überprüft, ob alle Karten entfernt wurden und das Feuerwerk angezeigt werden soll.
function checkEnd() {
    if (container.children.length === 0) {
        fireworks.style.display = "block";
        setTimeout(() => { fireworks.style.display = "none"; }, 4000);
    }
}

createCards(tasks);

// layout toggling logic

const toggleBtn = document.getElementById("toggleLayoutBtn");
let isStacked = false;

toggleBtn.addEventListener("click", () => {
    isStacked = !isStacked;
    container.classList.toggle("stack-mode", isStacked);
    container.classList.toggle("grid-mode", !isStacked);
});
