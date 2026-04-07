class Usuario {
    constructor(nome, senha) {
        this.nome = nome;
        this.senha = senha;
    }
    fazer_login(nome_tentado, senha_tentada) {
        if (senha_tentada === this.senha && nome_tentado === this.nome) {
            console.log("Login realizado com sucesso!");
        } else {
            console.log("Nome de usuário ou senha incorretos.");
        }
    }
}

const new_usuario = new Usuario("admin", "1234");
new_usuario.fazer_login("admin", "1234");
new_usuario.fazer_login("admin", "4321");