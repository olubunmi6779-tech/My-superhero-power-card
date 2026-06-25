class Superhero {

    constructor(name, power, mission, color) {
        this.name = name;
        this.power = power;
        this.mission = mission;
        this.color = color;
    }

    displayCard() {
        return `
            <div class="card ${this.color}">
                <h2>${this.name}</h2>
                <p><strong>Power:</strong> ${this.power}</p>
                <p><strong>Mission:</strong> ${this.mission}</p>
            </div>
        `;
    }
}

let hero1 = new Superhero(
    "Spider-Man",
    "Web Shooting",
    "Protect New York and its civilians",
    "spiderman"
);

let hero2 = new Superhero(
    "Batman",
    "Intelligence",
    "Fight Crime and protect Gotham city",
    "batman"
);

let hero3 = new Superhero(
    "Wonder Woman",
    "Super Strength",
    "Save Humanity and promote peace",
    "wonderwoman"
);

document.getElementById("heroes").innerHTML =
    hero1.displayCard() +
    hero2.displayCard() +
    hero3.displayCard();