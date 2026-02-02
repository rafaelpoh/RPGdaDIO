const heroisData = {
  mago: { nome: "Merlin", ataque: "magia" },
  guerreiro: { nome: "Arthur", ataque: "espada" },
  monge: { nome: "Li", ataque: "artes marciais" },
  ninja: { nome: "Hanzo", ataque: "shuriken" },
};

class Heroi {
  constructor(idade, tipo) {
    this.idade = idade;
    this.tipo = tipo;
    const heroiData = heroisData[tipo] || { nome: "Herói", ataque: "um ataque indefinido" };
    this.nome = heroiData.nome;
    this.ataque = heroiData.ataque;
  }

  atacar() {
    const outputElement = document.getElementById("output");
    outputElement.innerHTML = "";
    const attackMessage = document.createElement("p");
    attackMessage.textContent = `O ${this.tipo} ${this.nome} atacou usando ${this.ataque}.`;
    outputElement.appendChild(attackMessage);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const heroButtons = document.querySelectorAll("[data-hero-type]");

  heroButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const heroType = button.getAttribute("data-hero-type");
      const heroi = new Heroi(30, heroType);
      heroi.atacar();
    });
  });
});
