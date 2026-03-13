// MOBILE NAVBAR

const toggle = document.getElementById("menu-toggle");
const nav = document.querySelector(".nav-links");

toggle.onclick = () => {
nav.classList.toggle("active");
};


// TYPED ANIMATION

var typed = new Typed(".typing",{

strings:[
"Frontend Developer",
"Web Developer",
"IT Student"
],

typeSpeed:80,
backSpeed:50,
loop:true

});


// PARTICLES BACKGROUND

particlesJS("particles-js",{

particles:{

number:{value:80},

size:{value:3},

move:{speed:2},

line_linked:{enable:true}

}

});


// SCROLL ANIMATION

ScrollReveal().reveal('.hero',{delay:200});
ScrollReveal().reveal('#about',{delay:300});
ScrollReveal().reveal('#skills',{delay:300});
ScrollReveal().reveal('#projects',{delay:300});
ScrollReveal().reveal('#contact',{delay:300});