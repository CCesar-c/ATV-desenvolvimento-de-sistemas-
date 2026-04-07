class Funcionario {
    constructor(nome, salario) {
        this.nome = nome;
        this.salario = salario;
    }
}

class Dev extends Funcionario{
    constructor(nome, salario, linguagem) {
        super(nome, salario);
        this.linguagem = linguagem;
        this.bonus = 1000;
    }
    adicionar_liguagem(lingua){
        this.linguagem = lingua;
        console.log("Linguagem adicionada");
    }
    tipoLinguagem() {
        console.log(this.linguagem);
    }
    calcularSalario() {
        console.log(this.salario + this.bonus);
    }
}
class Desiner {
    constructor(nome, salario, ferramenta) {
        this.nome = nome;
        this.salario = salario;
        this.ferramenta = ferramenta;
    }
    adicionar_ferramenta(ferramenta) {
        this.ferramenta = ferramenta;
        console.log("Ferramenta adicionada");
    }
}
const dev1 = new Dev("João", 5000, "JavaScript");
dev1.tipoLinguagem();
dev1.calcularSalario();

const desiner1 = new Desiner("Maria", 4000, "Photoshop");
desiner1.adicionar_ferramenta("Illustrator");
console.log(desiner1.ferramenta);