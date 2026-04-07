class Conta {
    constructor(nome, saldo) {
        this.nome = nome;
        this.saldo = saldo;
    }
    adicionarValor(valor) {
        this.saldo += valor;
    }
    retirarValor(valor) {
        if (valor > this.saldo) {
            console.log("Saldo insuficiente");
        } else {
            this.saldo -= valor;
        }
    }
    exibirSaldo() {
        console.log(`Saldo atual: R$ ${this.saldo.toFixed(2)}`);
    }
    trasferencias_entre_contas(valor, contaDestino) {
        if (valor > this.saldo) {
            console.log("Saldo insuficiente para transferência");
        } else {
            this.retirarValor(valor);
            contaDestino.adicionarValor(valor);
            console.log(`Transferência de R$ ${valor.toFixed(2)} realizada com sucesso para ${contaDestino.nome}`);
        }
    }
}

const conta1 = new Conta("João", 1000);
const conta2 = new Conta("Maria", 500);

conta1.exibirSaldo(); // Saldo atual: R$ 1000.00
conta1.adicionarValor(200);
conta1.exibirSaldo(); // Saldo atual: R$ 1200.00

conta1.trasferencias_entre_contas(300, conta2); // Transferência de R$ 300.00 realizada com sucesso para Maria
conta1.exibirSaldo();