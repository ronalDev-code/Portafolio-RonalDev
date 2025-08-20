let menuVisible = false;
//Función que oculta o muestra el menu
function mostrarOcultarMenu(){
    if(menuVisible){
        document.getElementById("nav").classList ="";
        menuVisible = false;
    }else{
        document.getElementById("nav").classList ="responsive";
        menuVisible = true;
    }
}

function seleccionar(){
    //oculto el menu una vez que selecciono una opcion
    document.getElementById("nav").classList = "";
    menuVisible = false;
}
//Funcion que aplica las animaciones de las habilidades
function efectoHabilidades(){
    var skills = document.getElementById("skills");
    var distancia_skills = window.innerHeight - skills.getBoundingClientRect().top;
    if(distancia_skills >= 300){
        let habilidades = document.getElementsByClassName("progreso");
        habilidades[0].classList.add("javascript");
        habilidades[1].classList.add("htmlcss");
        habilidades[2].classList.add("photoshop");
        habilidades[3].classList.add("diseño");
        habilidades[4].classList.add("java");
        habilidades[5].classList.add("comunicacion");
        habilidades[6].classList.add("trabajo");
        habilidades[7].classList.add("creatividad");
        habilidades[8].classList.add("dedicacion");
        habilidades[9].classList.add("proyect");
    }
}


//detecto el scrolling para aplicar la animacion de la barra de habilidades
window.onscroll = function(){
    efectoHabilidades();

} 



const form = document.querySelector("form");
const mensaje = document.getElementById("form-mensaje");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // Evita el envío directo

    const formData = new FormData(form);

    fetch(form.action, {
        method: "POST",
        body: formData,
        headers: {
        Accept: "application/json"
    }
    })
    .then(response => {
        if (response.ok) {
        mensaje.textContent = "✅ ¡Mensaje enviado correctamente!";
        mensaje.style.backgroundColor = "#2ecc71"; // verde suave
        mensaje.style.color = "#fff";
        mensaje.style.padding = "12px 20px";
        mensaje.style.borderRadius = "8px";
        mensaje.style.fontWeight = "600";
        mensaje.style.textAlign = "center";
        mensaje.style.marginTop = "15px";
        mensaje.style.display = "block";

        form.reset(); // Limpia el formulario

        // Oculta el mensaje después de 5 segundos
        setTimeout(() => {
            mensaje.style.display = "none";
        }, 5000);
    } else {
        throw new Error("Error al enviar");
    }
    })
    .catch(error => {
        mensaje.textContent = "❌ Hubo un error. Inténtalo nuevamente.";
        mensaje.style.backgroundColor = "#e74c3c";
        mensaje.style.color = "#fff";
        mensaje.style.padding = "12px 20px";
        mensaje.style.borderRadius = "8px";
        mensaje.style.fontWeight = "600";
        mensaje.style.textAlign = "center";
        mensaje.style.marginTop = "15px";
        mensaje.style.display = "block";

    setTimeout(() => {
        mensaje.style.display = "none";
        }, 5000);
    });
    });





