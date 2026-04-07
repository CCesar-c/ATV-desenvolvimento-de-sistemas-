class Produto {
    constructor(nome, preco, quantidade) {
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
    }
    adicionarEstoque(quantidade) {
        this.quantidade += quantidade;
        console.log(`Estoque atualizado: ${this.quantidade} unidades de ${this.nome}.`);
    }
    vender(quantidade) {
        if (quantidade > this.quantidade) {
            console.log("Quantidade insuficiente em estoque.");
        } else {
            this.quantidade -= quantidade;
            console.log(`Venda realizada: ${quantidade} unidades de ${this.nome}.`);
        }
    }
}
const produto1 = new Produto("Notebook", 3000, 10);
produto1.adicionarEstoque(5);
produto1.vender(3);
