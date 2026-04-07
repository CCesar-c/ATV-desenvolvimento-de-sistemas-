class sistema_login {
    constructor() {
        this.usuario = [];
    }
    cadastrar_usuario(nome, senha) {
        if (this.usuario.some(u => u.nome === nome)) {
            console.log("Nome de usuário já existe. Por favor, escolha outro nome.");
            return;
        }
        this.usuario.push({ nome: nome, senha: senha });
    }
    logar(nome, senha){
        const user = this.usuario.find(u => u.nome === nome && u.senha === senha);
        if (user) {
            console.log("Login realizado com sucesso.");
        } else {
            console.log("Nome de usuário ou senha incorretos.");
        }
    }
}
const sistema = new sistema_login();
sistema.cadastrar_usuario("usuario1", "senha123");
sistema.cadastrar_usuario("usuario2", "senha456");
sistema.logar("usuario1", "senha123");