AOS.init({
  duration: 1000,
  once: true
});

function topFunction() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// Appointment Form
const form = document.getElementById("appointmentForm");

if (form) {
  form.addEventListener("submit", function(e) {
    
    e.preventDefault();
    
    const name = document.getElementById("name").value;
    
    const phone = document.getElementById("phone").value;
    
    const message = document.getElementById("message").value;
    
    const text = `🏥 JOY Clinic Appointment

Name: ${name}

Phone: ${phone}

Message: ${message}`;
    
    window.open(
      "https://wa.me/919360394172?text=" + encodeURIComponent(text),
      "_blank"
    );
    
  });
}

// Hero Slider
const slides = document.querySelectorAll(".slide");

let current = 0;

setInterval(() => {
  
  slides[current].classList.remove("active");
  
  current = (current + 1) % slides.length;
  
  slides[current].classList.add("active");
  
}, 5000);function toggleMenu() {
  
  document
    .getElementById("menu")
    .classList.toggle("active");
  
}const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  
  const update = () => {
    
    const target = +counter.getAttribute("data-target");
    
    const count = +counter.innerText;
    
    const increment = target / 100;
    
    if (count < target) {
      
      counter.innerText = Math.ceil(count + increment);
      
      setTimeout(update, 20);
      
    } else {
      
      counter.innerText = target + "+";
      
    }
    
  };
  
  update();
  
});window.onload = function() {
  
  setTimeout(function() {
    
    document.getElementById("loader").style.display = "none";
    
  }, 1500);
  
}