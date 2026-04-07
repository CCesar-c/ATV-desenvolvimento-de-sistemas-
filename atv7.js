class Biblioteca {
    constructor(nome) {
        this.nome = nome;
        this.livros = [];
    }
    addLivros(nome, autor, ano){
        const livro = {
            nome: nome,
            autor: autor,
            ano: ano,
            tem: true
        }
        this.livros.push(livro);
        console.log(`Livro "${nome}" adicionado à biblioteca "${this.nome}".`);
    }
    retirarLivros(nome){
        const index = this.livros.findIndex(livro => livro.nome === nome);
        if (index !== -1) {
            if (this.livros[index].tem == true) {
                console.log(`Livro "${nome}" retirado da biblioteca "${this.nome}".`);
                this.livros[index].tem = false;
            }
            else{
                console.log(`Livro "${nome}" não está disponível para retirada.`);
            }
        } else {
            console.log(`Livro "${nome}" não encontrado na biblioteca.`);
        }
    }
    devolver(nome){
        const index = this.livros.findIndex(livro => livro.nome === nome);
        if (index !== -1) {
            if (this.livros[index].tem == false) {
                console.log(`Livro "${nome}" devolvido à biblioteca "${this.nome}".`);
                this.livros[index].tem = true;
            }
            else{
                console.log(`Livro "${nome}" já está disponível na biblioteca.`);
            }
        } else {
            console.log(`Livro "${nome}" não encontrado na biblioteca.`);
        }

    }
    todos_livros(){
        for (let index = 0; index < this.livros.length; index++) {
            console.log(`Livro: ${this.livros[index].nome}, Autor: ${this.livros[index].autor}, Ano: ${this.livros[index].ano}, Disponível: ${this.livros[index].tem}`);
            
        }
    }
}

const biblioteca = new Biblioteca("Biblioteca Central");
biblioteca.addLivros("O Senhor dos Anéis", "J.R.R. Tolkien", 1954);
biblioteca.addLivros("Harry Potter e a Pedra Filosofal", "J.K. Rowling", 1997);
biblioteca.addLivros("1984", "George Orwell", 1949);

biblioteca.retirarLivros("O Senhor dos Anéis");
biblioteca.devolver("O Senhor dos Anéis");

biblioteca.todos_livros();