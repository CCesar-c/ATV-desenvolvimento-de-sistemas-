class Carrinho {
    constructor() {
        this.carrinho_array = [];
    }
    adicionarProduto(nome, preco, quantidade) {
        const novo_item = {
            nome: nome,
            preco: preco,
            quantidade: quantidade
        }
        this.carrinho_array.push(novo_item);
        console.log("Produto adicionado ao carrinho:", novo_item);
        
    }
    removeProduto(nome){
        const index = this.carrinho_array.findIndex(item => item.nome === nome);
        if (index !== -1) {
            this.carrinho_array.splice(index, 1);
            console.log(`Produto ${nome} removido do carrinho.`);
        }else{
            console.log(`Produto ${nome} não encontrado no carrinho.`);
        }
    }
    calcularTotal() {
        const total = this.carrinho_array.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);
        console.log("Total do carrinho:", total);
    }
}
const carro =  new Carrinho();

carro.adicionarProduto("gustavo", 10, 2)
// carro.removeProduto("gustavo")
carro.calcularTotal()