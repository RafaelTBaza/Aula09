// criando classes
//camelCase - funçoes e variaveis e pastas
//snake_case - somente variaveis e pastas
//PascalCase - sómente classes
//kebab-case - Arquivos, pastas

//nome
//idade
//altura
//profisao

class Pessoa {
    constructor(nomePessoa, idadePessoa, profissaoPessoa){
        this.nome = nomePessoa
        this.idade = idadePessoa
        this.profissao = profissaoPessoa
    }
    

quemSouEu(){
    return`Oi, eu sou o ${this.nome} tenho ${this.idade} e trabalho como ${this.profissao}`
 
}
ondeMoro(){
    return `Moro na rua: ${this.lougradouro} N° ${this.nCasa}\n`
}



atualizarProfissao(novaProfissao){
    if (novaProfissao == ""){
        console.log("Por favor informe uma profissão valida!")
        return false
    }
    this.profissao = novaProfissao
}

atualizarEnereço(lougradouro, nCasa){

    if(lougradouro != "" && nCasa >= 0){
        this.lougradouro = lougradouro
        this.nCasa = nCasa
    }else{
        console.log("Endereço não cadastrado, por favor revise!")
    }
}

}

let pessoa1 = new Pessoa("Rafael", 26, "Operador Logístico")
let pessoa2 = new Pessoa("Paulo", 23, "Docente TI")



pessoa1.profissao = "Programador"
pessoa1.atualizarEnereço("Rua Salvador", 103)
console.log(pessoa1.quemSouEu())
console.log(pessoa1.ondeMoro())


pessoa2.atualizarEnereço("Rua Padre Manoel", 5)
console.log(pessoa2.quemSouEu())
console.log(pessoa2.ondeMoro())



