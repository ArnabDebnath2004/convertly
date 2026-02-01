let nav = document.querySelector(".navbar-wrap");
window.onscroll = function () {
  if (document.documentElement.scrollTop > 30) {
    nav.classList.add("scroll-on");
  } else {
    nav.classList.remove("scroll-on");
  }
};

let nav1=document.querySelectorAll(".nav-link");
let nav2=document.querySelector(".navbar-collapse.collapse");
nav1.forEach(function(a){
    a.addEventListener("click",function(){
        nav2.classList.remove("show");
    })
})