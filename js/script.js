class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque = "";
        let nomeHeroi = "";
        switch (this.tipo) {
            case "mago":
                ataque = "magia";
                nomeHeroi = "Merlin";
                break;
            case "guerreiro":
                ataque = "espada";
                nomeHeroi = "Arthur";
                break;
            case "monge":
                ataque = "artes marciais";
                nomeHeroi = "Li";
                break;
            case "ninja":
                ataque = "shuriken";
                nomeHeroi = "Hanzo";
                break;
            default:
                ataque = "um ataque indefinido";
                nomeHeroi = "Herói";
                break;
        }

        const outputElement = document.getElementById("output");
        // Limpa a saída anterior
        outputElement.innerHTML = ""; 
        
        const attackMessage = document.createElement("p");
        // Usei o nome do herói definido no switch para dar mais personalidade
        attackMessage.textContent = `O ${this.tipo} ${nomeHeroi} atacou usando ${ataque}`;
        outputElement.appendChild(attackMessage);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const heroButtons = document.querySelectorAll('[data-hero-type]');

    heroButtons.forEach(button => {
        button.addEventListener('click', () => {
            const heroType = button.getAttribute('data-hero-type');
            // Crio um herói genérico com idade 30, o nome será pego no método atacar.
            const heroi = new Heroi("Genérico", 30, heroType);
            heroi.atacar();
        });
    });
});
