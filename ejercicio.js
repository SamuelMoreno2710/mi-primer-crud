let entrada1=document.getElementById("input1")

let entrada2=document.getElementById("input2")

let entrada3=document.getElementById("input3")

let entrada4=document.getElementById("Maestro")

let presionar=document.getElementById("boton")

let contenedor=document.getElementById("Caja")

let arreglo=[]

boton.addEventListener("click",resultado)

function resultado(){
let entra1=entrada1.value
let entra2=entrada2.value
let entra3=entrada3.value
let entra4=entrada4.value
let estudiante={

nombre: entra1,
edad: entra2,
curso: entra3,
maestro: entra4
}
arreglo.push(estudiante)

contenedor.innerHTML=contenedor.innerHTML+`<div>
<p>${estudiante.nombre}</p>
<p>${estudiante.edad}</p>
<p>${estudiante.curso}</p>
<p>${estudiante.maestro}</p>
</div>`

}