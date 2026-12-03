class Jogo {
    constructor(nome, genero, plataforma, horasJogadas, nota) {
        this.nome = nome
        this.genero = genero
        this.plataforma = plataforma
        this.horasJogadas = horasJogadas
        this.nota = nota
    }
    mostrarJogo(){
        return `Nome: ${this.nome} \nGenero: ${this.genero} \nPlataforma: ${this.plataforma} \nHoras Jogadas: ${this.horasJogadas} \nNota: ${this.nota}\n`
    }

    registrarHoras(horasRecebidas) {
         this.horasJogadas = this.horasJogadas + horasRecebidas
    }

    avaliarJogos(novaAvaliacao){
        

        if(novaAvaliacao < 0 || novaAvaliacao > 10){
            console.log("Alteração de nota invalida, insira a nota novamente \n" )
            return false 
        
        }else{this.nota = novaAvaliacao

        }

    }
}

let jogo1 = new Jogo("Legend of Zelda - Ocarina of Time", "Ação e Aventura", "Nintendo Switch 2", 15, 6)
let jogo2 = new Jogo("Need for Speed - Heat", "Corrida", "Playstation 4, PC, Xbox One", 42, 10)
let jogo3 = new Jogo("Mortal Kombat 1", "Luta", "Playstation 5", 36, 7)



jogo1.registrarHoras(5)
jogo2.registrarHoras(12)
jogo1.avaliarJogos(9)
jogo2.avaliarJogos(11)
jogo3.horasJogadas = 24
console.log(jogo1.mostrarJogo())
console.log(jogo2.mostrarJogo())
console.log(jogo3.mostrarJogo())
