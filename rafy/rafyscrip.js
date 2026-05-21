const MYBUTTON = document.getElementById("scrolltopBtn");
const navbar = document.querySelector(".navbar");

window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (window.scrollY > 100) {
    MYBUTTON.style.display = "block";
  } else {
    MYBUTTON.style.display = "none";
  }
;}

MYBUTTON.onclick = function() {
    wimdow.scrollto({
        top: 0,
        behavior: "smooth"
    });
};

MYBUTTON.addEventListener("scroll", function() {
    if (window.scrollY > 100) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
})

function togglelmenu() {
  document.queery
}