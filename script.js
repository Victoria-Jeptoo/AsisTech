// Find the parts of the page we need 
var navbar = document.getElementById("mainNav");
var navMenu = document.getElementById("navMenu");
var navLinks = document.querySelectorAll(".nav-link");
var sections = document.querySelectorAll("section, header");
var numbers = document.querySelectorAll("[data-count]");


//  Close the mobile menu when a link is clicked 
for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    
    if (navMenu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });
}


// ===== 2. Everything that happens when the page scrolls =====
function handleScroll() {


  if (window.scrollY > 50) {
    navbar.classList.add("navbar-scrolled");
  } else {
    navbar.classList.remove("navbar-scrolled");
  }


  var currentSection = "home";

  for (var i = 0; i < sections.length; i++) {
    if (window.scrollY + 120 >= sections[i].offsetTop) {
      currentSection = sections[i].id;
    }
  }

 
  for (var j = 0; j < navLinks.length; j++) {
    navLinks[j].classList.remove("active");

    if (navLinks[j].getAttribute("href") === "#" + currentSection) {
      navLinks[j].classList.add("active");
    }
  }

  
  startCounters();
}

window.addEventListener("scroll", handleScroll);
handleScroll();  



var countersStarted = false;

function startCounters() {
  if (countersStarted) {
    return;   
  }

 
  var position = numbers[0].getBoundingClientRect().top;

  if (position < window.innerHeight) {
    countersStarted = true;

    for (var i = 0; i < numbers.length; i++) {
      countUp(numbers[i]);
    }
  }
}

function countUp(element) {
  var target = Number(element.getAttribute("data-count"));
  var current = 0;

  var timer = setInterval(function () {
    current = current + 1;
    element.textContent = current + "+";

    if (current >= target) {
      clearInterval(timer);  
    }
  }, 20);   
}