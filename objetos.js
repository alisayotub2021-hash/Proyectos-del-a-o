var alisaTelefono =  "iphone"
var alisaColor = "azul"
var alisaMemoria = 200

var ivanTelefono = "redmi"
var ivanColor = "negro"
var ivanMemoria = 232

var danielTelefono = "iphone"
var danielColor = "negro"
var danielMemoria = 132

var chloetelefono = "iphone"
var chloeColor = "blanco"
var chloeMemoria = 512


var objetochloe = {
    nombre:"iphone",
    color:"blanco",
    memoria:512,
    año:2024
}


var objetoDaniel = {
    nombre:"iphone",
    color:"negro",
    memoria:132,
    año:2020
}

var objetoIvan = {
    nombre:"redmi",
    color:"negro",
    memoria:232,
    regaladoPor:"madre"

}



function ConstruirAuto(numeroRuedas) {
    this.ruedas=numeroRuedas,
    this.motor="si",
    this.ventanas=4,
    this.puertas=2

}



var autoNuevo = new ConstruirAuto(4)
console.log(autoNuevo);

var autoNuevo2 = new ConstruirAuto(5)
console.log(autoNuevo2);


function CrearMail(mail,contraseña) {
    this.mail=mail
    this.contraseña=contraseña
}

function CrearClae(profesor,alumnos,materia,libro) {
    this.profesor=profesor
    this.alumnos=alumnos
    this.materia=materia
    this.libro=libro

}