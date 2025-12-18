// click function
var icon = document.querySelector(".toggle i");
      var submenu = document.getElementById("nav");

      icon.onclick = function() {
      submenu.classList.toggle("kingsley");
        icon.classlist.replace("fa-bars", "fa-close");
      }

  

//  onload function
function preload(){
  var preloader = document.getElementById("preloader")
  preloader.style.display = "none";
}
// onscroll fuction


var topbar = document.querySelector(".topbar");
var backt = document.querySelector(".back");
window.addEventListener("scroll", () =>  {
  if(window.pageYOffset > 400){
    topbar.classList.add("topbackground");
    backt.style.display= "block";
  }else {
   topbar.classlist.remove("topbackground");
   backt.style.display ="none"
  }
})