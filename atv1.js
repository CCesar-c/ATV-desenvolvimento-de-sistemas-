class Retangulo {
    constructor(base, altura) {
        this.base = base;
        this.altura = altura;
    }
    calcular_area(){
        console.log(this.base * this.altura);
    }
    calcular_perimetro(){
        console.log(2 * (this.base + this.altura));
    }
}

const new_retangulo = new Retangulo(5, 10);
new_retangulo.calcular_area();
new_retangulo.calcular_perimetro();