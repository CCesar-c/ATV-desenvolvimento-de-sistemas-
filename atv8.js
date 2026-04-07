class Forma {
    constructor(nome, altura, base) {
        this.nome = nome;
        this.altura = altura;
        this.base = base;
    }
    clacularArea() {
        switch (this.nome) {
            case "triangulo":
                console.log("area do triangulo: " + (this.base * this.altura) / 2);
                break;
            case "quadrado":
                console.log("area do quadrado: " + (this.base * this.base));
                break;
            case "retangulo":
                console.log("area do retangulo: " + (this.base * this.altura));
                break;
            case "circulo":
                console.log("area do circulo: " + (Math.PI * Math.pow(this.base, 2)));
                break;
            default:
                console.log("Forma geométrica não reconhecida.");
                break;
        }
    }
}
const triangulo = new Forma("triangulo", 10, 5);
triangulo.clacularArea();
const quadrado = new Forma("quadrado", 0, 5);
quadrado.clacularArea();
const retangulo = new Forma("retangulo", 10, 5);
retangulo.clacularArea();
const circulo = new Forma("circulo", 0, 5);
circulo.clacularArea();