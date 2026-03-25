const texts = [
    "Full Stack",
    "Frontend Designer",
    "Backend Developer",
    "Web Designer",
    "Software Tester"
];

let index = 0;
let charIndex = 0;
const typingSpeed = 150; // Velocidad de escritura
const erasingSpeed = 100; // Velocidad de borrado
const delayBetweenWords = 2000; // Pausa entre palabras
const textElement = document.getElementById("animated-text");

function type() {
    if (charIndex < texts[index].length) {
        textElement.textContent += texts[index].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
    } else {
        setTimeout(erase, delayBetweenWords);
    }
}

function erase() {
    if (charIndex > 0) {
        textElement.textContent = texts[index].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingSpeed);
    } else {
        index = (index + 1) % texts.length; // Pasar a la siguiente palabra
        setTimeout(type, typingSpeed);
    }
}

// Iniciar la animación
document.addEventListener("DOMContentLoaded", () => {
    type();
});



// Numeros de la cantiadad de proyectos estos nuemros se cambian cada que se refresque la imagen
const counts = document.querySelectorAll('.count');
const speed = 97; // Ajusta la velocidad según sea necesario

counts.forEach((counter) => {
  function update() {
    const target = +counter.getAttribute('data-target'); // Convertir a número
    const count = +counter.innerText; // Convertir a número
    const increment = Math.ceil(target / speed); // Incremento dinámico

    if (count < target) {
      counter.innerText = count + increment; // Suma el incremento
      setTimeout(update, 15); // Llama de nuevo a la función después de 15ms
    } else {
      counter.innerText = target; // Asegúrate de que el número final sea exacto
    }
  }

  update();
});


// Flechas de los projects

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".projects-container").forEach((container) => {
        const scrollLeft = container.querySelector(".scroll-left");
        const scrollRight = container.querySelector(".scroll-right");
        const projectsWrapper = container.querySelector(".projects-wrapper");

        scrollLeft.addEventListener("click", () => {
            projectsWrapper.scrollBy({ left: -300, behavior: "smooth" });
        });

        scrollRight.addEventListener("click", () => {
            projectsWrapper.scrollBy({ left: 300, behavior: "smooth" });
        });
    });
});


// Hamburguer menu
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let section = document.querySelector('section');
let navLinks = document.querySelectorAll('.header nav a');


window.onscroll = () => {
    section.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        }
    })
}

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

document.getElementById("copyBtn").addEventListener("click", function(e) {
    e.preventDefault();

    const email = this.getAttribute("data-email");

    navigator.clipboard.writeText(email).then(() => {
        alert("Correo copiado: " + email);
    }).catch(err => {
        console.log("Error al copiar:", err);
    });
});
