let input1=document.getElementById("input1")
let input2=document.getElementById("input2")
let input3=document.getElementById("input3")
let input4=document.getElementById("input4")
let presionar=document.getElementById("boton")
let Contenedor=document.getElementById("caja")
let arreglo=[]

presionar.addEventListener("click",resultado)
function resultado(){

let entrada1=input1.value
let entrada2=input2.value
let entrada3=input3.value
let entrada4=input1.value

let mascota={

nombre: entrada1,
edad: entrada2,
raza: entrada3,
NombreDueño: entrada4
}
arreglo.push(mascota)


contenedor.innerHTML=contenedor.innerHTML+`<div>
<p>${mascota.nombre}</p>
<p>${mascota.edad}</p>
<p>${mascota.raza}</p>
<p>${mascota.NombreDueño}</p>
</div>`





}