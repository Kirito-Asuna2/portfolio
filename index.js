window.onload = function () {

  // DARK MODE
  var toggleBtn = document.getElementById("toggleBtn");
  if (toggleBtn) {
    toggleBtn.onclick = function () {
      document.body.classList.toggle("dark");
    };
  }

  // FADE CARDS
  var cards = document.querySelectorAll(".card");
  for (var i = 0; i < cards.length; i++) {
    (function(index) {
      setTimeout(function () {
        cards[index].style.opacity = 1;
      }, index * 200);
    })(i);
  }

  // 3D TILT
  var tiltCards = document.querySelectorAll(".tilt");
  for (var i = 0; i < tiltCards.length; i++) {
    tiltCards[i].addEventListener("mousemove", function (e) {
      var rect = this.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;

      var rotateX = (y / rect.height - 0.5) * 10;
      var rotateY = (x / rect.width - 0.5) * -10;

      this.style.transform = "rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg)";
    });

    tiltCards[i].addEventListener("mouseleave", function () {
      this.style.transform = "rotateX(0) rotateY(0)";
    });
  }

  // MAGNETIC BUTTON
  var buttons = document.querySelectorAll(".magnetic");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("mousemove", function (e) {
      var rect = this.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;

      this.style.transform = "translate(" + (x * 0.2) + "px, " + (y * 0.2) + "px)";
    });

    buttons[i].addEventListener("mouseleave", function () {
      this.style.transform = "translate(0,0)";
    });
  }

  // 🔥 TEMP GLOW ON NAV CLICK
  var navLinks = document.querySelectorAll("nav a");

  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function () {
      var targetId = this.getAttribute("href").substring(1);
      var targetSection = document.getElementById(targetId);

      if (targetSection) {
        targetSection.classList.add("section-glow");

        setTimeout(function () {
          targetSection.classList.remove("section-glow");
        }, 1500);
      }
    });
  }

  // NAV ACTIVE (SCROLL)
  var sections = document.querySelectorAll("section");

  window.addEventListener("scroll", function () {
    var currentId = "";

    for (var i = 0; i < sections.length; i++) {
      var sectionTop = sections[i].offsetTop - 100;
      var sectionHeight = sections[i].clientHeight;

      if (window.scrollY >= sectionTop &&
          window.scrollY < sectionTop + sectionHeight) {
        currentId = sections[i].id;
      }
    }

    for (var i = 0; i < navLinks.length; i++) {
      navLinks[i].classList.remove("active");

      if (navLinks[i].getAttribute("href") === "#" + currentId) {
        navLinks[i].classList.add("active");
      }
    }
  });

  // PARTICLES
  if (typeof tsParticles !== "undefined") {
    tsParticles.load("particles-js", {
      particles: {
        number: { value: 60 },
        size: { value: 3 },
        move: { enable: true },
        links: { enable: true, color: "#00f2ff" }
      }
    });
  }

};