// Seleccionar el formulario
const formulario = document.querySelector("#form_contacto")

if (formulario) {
    formulario.addEventListener("submit",
        (event) => {
            //Evitar que el formulario se envie
            event.preventDefault();

            //Obtener los valores de mi formulario
            const nombre = document.getElementById("nombre").value;
            const descripcion = document.getElementById("mensaje").value;
            const correo = document.getElementById("correo").value;

            //Imprimir los valores por consola
            console.log("Nombre", nombre)
            console.log("Correo", correo)
            console.log("Mensaje es", descripcion)

            alert(`Hola ${nombre}\n
                tu correo es ${correo}\n
                y el motivo de tu mensaje es ${descripcion}`)
        })
} else {
    console.error("No se pudo encontrar el formulario con el ID #contacto")
}