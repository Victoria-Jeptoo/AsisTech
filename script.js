// Wait until the whole page has loaded before running anything
document.addEventListener("DOMContentLoaded", function () {

  // ========== GRAB THE ELEMENTS WE NEED ==========
  const navbar   = document.getElementById("mainNav");
  const navMenu  = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll("#navMenu .nav-link");
  const sections = document.querySelectorAll("section[id], header[id]");


  // ========== 1. CLOSE THE MOBILE MENU AFTER CLICKING A LINK ==========
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      // "show" is the class Bootstrap adds while the menu is open
      if (navMenu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });


  // ========== 2. NAVBAR SHADOW + ACTIVE LINK WHILE SCROLLING ==========
  function handleScroll() {
    // a) Add a shadow once we've scrolled down a little
    if (window.scrollY > 50) {
      navbar.classList.add("navbar-scrolled");
    } else {
      navbar.classList.remove("navbar-scrolled");
    }

    // b) Work out which section is currently in view
    let currentId = "home";
    const scrollPosition = window.scrollY + 120;   // 120 = a little offset for the navbar

    sections.forEach(function (section) {
      if (scrollPosition >= section.offsetTop) {
        currentId = section.id;
      }
    });

    // c) Highlight the link that matches that section
    navLinks.forEach(function (link) {
      const isCurrent = link.getAttribute("href") === "#" + currentId;
      link.classList.toggle("active", isCurrent);
    });
  }

  window.addEventListener("scroll", handleScroll);
  handleScroll();   // run once on load so the right link starts highlighted


  // ========== 3. COUNT-UP NUMBERS IN THE ABOUT SECTION ==========
  const counters = document.querySelectorAll("[data-count]");
  let countersStarted = false;

  function runCounters() {
    counters.forEach(function (counter) {
      const target = Number(counter.dataset.count);   // reads data-count="120"
      const duration = 1500;                          // total time: 1.5 seconds
      const startTime = performance.now();

      function update(now) {
        
        const progress = Math.min((now - startTime) / duration, 1);
        counter.textContent = Math.floor(progress * target) + "+";

        if (progress < 1) {
          requestAnimationFrame(update);   // keep going until finished
        }
      }

      requestAnimationFrame(update);
    });
  }

  const statsArea = document.querySelector(".stat-box");

  if (statsArea) {
    const observer = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting && !countersStarted) {
        countersStarted = true;   
        runCounters();
      }
    }, { threshold: 0.4 });      

    observer.observe(statsArea);
  }

});