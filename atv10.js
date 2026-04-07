class sistema_pedidos {
    constructor() {
        this.clientes = [];
        this.produtos = [];
        this.pedidos = [];
    }
    cadastrar_cliente(nome, email) {
        if (this.clientes.some(c => c.nome === nome)) {
            console.log("Cliente já cadastrado. Por favor, escolha outro nome.");
            return;
        }
        this.clientes.push({ nome: nome, email: email });
        console.log(`Cliente cadastrado: ${nome} (${email}).`);
    }
    cadastrar_produto(nome, preco) {
        if (this.produtos.some(p => p.nome === nome)) {
            console.log("Produto já cadastrado. Por favor, escolha outro nome.");
            return;
        }
        this.produtos.push({ nome: nome, preco: preco });
        console.log(`Produto cadastrado: ${nome} por R$${preco}.`);

    }
    fazer_pedido(nome_cliente, nome_produto) {
        const cliente = this.clientes.find(c => c.nome === nome_cliente);
        const produto = this.produtos.find(p => p.nome === nome_produto);
        if (!cliente) {
            console.log("Cliente não encontrado. Por favor, cadastre o cliente antes de fazer um pedido.");
            return;
        }
        if (!produto) {
            console.log("Produto não encontrado. Por favor, cadastre o produto antes de fazer um pedido.");
            return;
        }
        this.pedidos.push({ cliente: cliente.nome, produto: produto.nome, preco: produto.preco });
        console.log(`Pedido realizado: ${cliente.nome} comprou ${produto.nome} por R$${produto.preco}.`);
    }
}
const sistema = new sistema_pedidos();
sistema.cadastrar_cliente("João", "joao@email.com");
sistema.cadastrar_produto("Notebook", 3000);
sistema.fazer_pedido("João", "Notebook");