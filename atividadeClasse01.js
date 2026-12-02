

class Livro {
   
    constructor(titulo, autor, ano, genero) {
        this.titulo = titulo
        this.autor = autor
        this.ano = ano
        this.genero = genero
    }
    apresentarLivro() {
        return `Livro: ${this.titulo} \nAutor: ${this.autor} \nAno de lançamento: ${this.ano} \nGenero: ${this.genero}\n`
    }
  
    
}

let livro1 = new Livro("Maze Runner", "James Dashner", 2009, "Distopia")
let livro2 = new Livro("A Odisséia", "Homero", "VIII ou VII D.C", "Poema Épico")
let livro3 = new Livro("Percy Jackson", "Rick Riordan", 2005, "Aventura e Fantasia")

livro2.genero = "Mitologia"

console.log(livro1.apresentarLivro())
console.log(livro2.apresentarLivro())
console.log(livro3.apresentarLivro())
