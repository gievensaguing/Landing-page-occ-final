// ===== ELEMENTS =====
const navLinks = document.getElementById("navLinks");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const toTop = document.getElementById("toTop");


// ===== FUNCTIONS (gitawag gikan sa HTML onclick) =====

// Ablihi o sirhi ang menu
function toggleMenu() {
  navLinks.classList.toggle("open");
}

// Balik sa ibabaw sa page
function goToTop() {
  window.scrollTo(0, 0);
}

// Ipakita ang popup uban ang gi-click nga picture
function openLightbox(imageSource) {
  lbImg.src = imageSource;
  lightbox.style.display = "grid";
}

// Itago ang popup
function closeLightbox() {
  lightbox.style.display = "none";
}




// ===== SCROLL (dili pwede sa HTML onclick) =====

// Ipakita ang back-to-top button kung molapas na sa 300px ang scroll
window.onscroll = function () {
  if (window.scrollY > 300) {
    toTop.classList.add("show");
  } else {
    toTop.classList.remove("show");
  }
};

// ===== FOOTER YEAR =====
document.getElementById("year").textContent = new Date().getFullYear();