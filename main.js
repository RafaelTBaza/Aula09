// //só existe 151 pokemons 
// // o resto é frescura 

// //meus pokemon


// // time perfeito 6 pokemon



// let nomePokemon1 = "Suicune"
// let nomePokemon2 = "Mewtwo"
// let nomePokemon3 = "Raikou"
// let nomePokemon4 = "Rayquaza"
// let nomePokemon5 = "Moltres"
// let nomePokemon6 = "Celebi"


// let tipoPokemon1 = "Água"
// let tipoPokemon2 = "Psiquico"
// let tipoPokemon3 = "Eletrico"
// let tipoPokemon4 = "Dragão"
// let tipoPokemon5 = "Fogo"
// let tipoPokemon6 = "Planta"
//console.log(`meu Pokémon favorito é ${nomePokemon4} ele é do tipo ${tipoPokemon4}`);

let pokemon1 = {
    nome: "Rayquaza",
    tipo: "dragão/Voador",
    habilidade: "Outrage",
    ataque: 150,
    defesa: 90,
    apresentacao: function () {
        return `Dados Pokémon \nNome: ${this.nome} \nTipo: ${this.tipo} \nHabilidade: ${this.habilidade}`
    }
}

console.log(pokemon1.apresentacao())