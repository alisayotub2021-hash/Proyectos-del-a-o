function CrerNotas(rayas,texto,nombre) {
    this.rayas=rayas
    this.texto=texto
    this.nombre=nombre

}
//var nota = new CrerNotas(5,"comparar en el super","recordaorio")
//console.log(nota);

function GuardarNotas(){
    var Titulo = document.getElementById("Titulo")
    console.log(Titulo.value);
    var Texto = document.getElementById("Texto")   
    console.log(Texto.value);

    var nota = new CrerNotas(5, Texto.value, Titulo.value)
    console.log(nota)

    
    var h1 = document.createElement("h1")

    h1.innerHTML = nota.nombre

    document.body.appendChild(h1)
    
    var h2 = document.createElement("h2")

    h2.innerHTML = nota.texto

    document.body.appendChild(h2)

    localStorage.setItem("nota", JSON.stringify(nota))


}

var notaGuardada = JSON.parse(localStorage.getItem("nota"))

var h1 = document.createElement("h1")

h1.innerHTML = notaGuardada.nombre

document.body.appendChild(h1)

var h2 = document.createElement("h2")

h2.innerHTML = notaGuardada.texto

document.body.appendChild(h2)





