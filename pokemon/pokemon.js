var listaNombre = [
  "bulbasaur",
  "ivysaur",
  "venusaur",
  "charmander",
  "charmeleon",
  "charizard",
  "squirtle",
  "wartortle",
  "blastoise",
  "caterpie",
  "metapod",
  "butterfree",
  "weedle",
  "kakuna",
  "beedrill",
  "pidgey",
  "pidgeotto",
  "pidgeot",
  "rattata",
  "raticate",
  "spearow",
  "fearow",
  "ekans",
  "arbok",
  "pikachu",
  "raichu",
  "sandshrew",
  "sandslash",
  "nidoran-f",
  "nidorina",
  "nidoqueen",
  "nidoran-m",
  "nidorino",
  "nidoking",
  "clefairy",
  "clefable",
  "vulpix",
  "ninetales",
  "jigglypuff",
  "wigglytuff",
  "zubat",
  "golbat",
  "oddish",
  "gloom",
  "vileplume",
  "paras",
  "parasect",
  "venonat",
  "venomoth",
  "diglett",
  "dugtrio",
  "meowth",
  "persian",
  "psyduck",
  "golduck",
  "mankey",
  "primeape",
  "growlithe",
  "arcanine",
  "poliwag",
  "poliwhirl",
  "poliwrath",
  "abra",
  "kadabra",
  "alakazam",
  "machop",
  "machoke",
  "machamp",
  "bellsprout",
  "weepinbell",
  "victreebel",
  "tentacool",
  "tentacruel",
  "geodude",
  "graveler",
  "golem",
  "ponyta",
  "rapidash",
  "slowpoke",
  "slowbro",
  "magnemite",
  "magneton",
  "farfetchd",
  "doduo",
  "dodrio",
  "seel",
  "dewgong",
  "grimer",
  "muk",
  "shellder",
  "cloyster",
  "gastly",
  "haunter",
  "gengar",
  "onix",
  "drowzee",
  "hypno",
  "krabby",
  "kingler",
  "voltorb"
]


function BuscarPokemon() {
    let azar = Math.floor(Math.random() * 10)
    if (azar == 1) {
        //sale el pokemon
        Ejemplo()
    }else{
        console.log("no salio ningun pokemon");
        
    }
    
}


var nombre = document.getElementById("nombre")
var altura = document.getElementById("altura")
var peso = document.getElementById("peso")
var imagen = document.getElementById("imagen")


async function Ejemplo() {
    let azar = Math.floor(Math.random() * 100)
    

    let respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/" + listaNombre[azar])
    let pokemon = await respuesta.json()
    
}
    
    
    


    



    nombre.innerHTML = "Nombre: " + pokemon.name
    altura.innerHTML = "Altura: " + pokemon.height
    peso.innerHTML = "Peso: " + pokemon.weight

    imagen.src = pokemon.sprites.front_shiny
    // document.writeln("Nombre: " + pokemon.name)
    // document.writeln("Altura: " + pokemon.height)
    // document.writeln("Peso: " + pokemon.weight)
