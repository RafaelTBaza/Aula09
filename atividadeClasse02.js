class Funcionario {
    constructor(nome, cargo, salario, horasTrabalhadas) {
        this.nome = nome
        this.cargo = cargo
        this.salario = salario
        this.horasTrabalhadas = horasTrabalhadas

    }
    mostrarDados() {
        return `Nome: ${this.nome} \nCargo: ${this.cargo} \nSalario: R$ ${this.salario} \nHoras Trabalhadas: ${this.horasTrabalhadas} hr \n`
    }
    aumentarSalario() {
        if (this.salario > 2000) {
            this.salario = this.salario + (this.salario * 0.10)

        }
        if (this.salario <= 2000) {
            this.salario = this.salario + (this.salario * 0.15)
            
        }

    }
}

let funcionario1 = new Funcionario("Rafael", "Operador Logistico", 2400, 10)
let funcionario2 = new Funcionario("Guilherme", "Free Lance", 2000, 10)

funcionario1.aumentarSalario()
funcionario2.aumentarSalario()
funcionario1.cargo = "Lider"
console.log(funcionario1.mostrarDados())
console.log(funcionario2.mostrarDados())