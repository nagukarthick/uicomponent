const track = document.querySelector(".slides"); // the track
const eachslide = document.querySelectorAll(".slide"); // all slides
const prevbtn = document.querySelector(".prev");
const nextbtn = document.querySelector(".next");
const dots = document.querySelectorAll(".dot");

let index = 0;

function updatecarousal() {
  track.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

nextbtn.addEventListener("click", () => {
  index = (index + 1) % eachslide.length; // wrap forward
  updatecarousal();
});

prevbtn.addEventListener("click", () => {
  index = (index - 1 + eachslide.length) % eachslide.length; // wrap backward safely
  updatecarousal();
});

// initialize
updatecarousal();

setInterval(() => {
  index = (index + 1) % eachslide.length; // wrap forward
  updatecarousal();
}, 2000);

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;
    updatecarousal(index);
  });
});
//tab//
const buttons = document.querySelectorAll(".butn");
const contents = document.querySelectorAll(".tab-content");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    // Hide all contents
    contents.forEach((content) => content.classList.remove("active"));

    // Remove active state from all buttons
    buttons.forEach((btn) => btn.classList.remove("present"));

    // Show the selected tab content
    const tabId = button.getAttribute("data-tab");
    document.getElementById(tabId).classList.add("active");

    // Highlight the clicked button
    button.classList.add("present");
  });
});
//FAQ accordion/
const accordions = document.querySelectorAll(".accordion");

accordions.forEach((accordion) => {
  const btn = accordion.querySelector(".accordion-btn");

  btn.addEventListener("click", () => {
    // Close all other accordions
    accordions.forEach((item) => {
      if (item !== accordion) {
        item.classList.remove("active");
      }
    });

    // Toggle the clicked one
    accordion.classList.toggle("active");
  });
});
//form validation//
document.getElementById("myform").addEventListener("submit", function (e) {
  e.preventDefault();
  document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
  let isvalid = true;
  // username //
  const name = document.getElementById("fullname").value; // use 'value' not 'Value'
  if (name === "") {
    document.getElementById("name-error").textContent = "Fullname is required";
    isvalid = false;
  }
  //emaill//
  const email = document.getElementById("email").value;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    document.getElementById("email-error").textContent = "Email is required";
    isvalid = false;
  } else if (!emailRegex.test(email)) {
    document.getElementById("email-error").textContent =
      "Enter a valid emailid";
    isvalid = false;
  }

  //password//
  const password = document.getElementById("password").value;
  const passwordRegex = /^(?=.*[a-z])(?=.*\d).{6,}$/;
  if (password === "") {
    document.getElementById("password-error").textContent =
      "password is required";
    isvalid = false;
  } else if (!passwordRegex.test(password)) {
    document.getElementById("password-error").textContent =
      "Password must be at least 6 characters, include a letter and a number";
    isvalid = false;
  }

  //birthdate//
  const birthdate = document.getElementById("birthdate").value;
  if (birthdate === "") {
    document.getElementById("birthdate-error").textContent =
      "birthdate should be mention";
    isvalid = false;
  }
  //genderselection//
  const gender = document.getElementById("gender").value;
  if (gender === "") {
    document.getElementById("gender-error").textContent =
      "please select gender";
    isvalid = false;
  }
  if (isvalid) {
    alert("form submitted successfully");
    document.getElementById("myform").reset();
  }
});
//Toggle visbility//
document
  .getElementById("toggle-passwrd")
  .addEventListener("click", function () {
    const inputpassword = document.getElementById("password");
    const type =
      inputpassword.getAttribute("type") === "password" ? "text" : "password";
    inputpassword.setAttribute("type", type);
  });
//lazyimages//
document.addEventListener("DOMContentLoaded", () => {
  const lazyImages = document.querySelectorAll("img[data-src]");

  const loadImage = (img) => {
    img.src = img.dataset.src; // move data-src → src
    img.removeAttribute("data-src");
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        loadImage(entry.target);
        observer.unobserve(entry.target);
      }
    });
  });

  lazyImages.forEach((img) => observer.observe(img));
});
//togelenavbar//
const togglebutn = document.getElementById("droptoggle");
const subllinks = document.querySelector(".sub-links");
const dropicon = document.querySelector(".drop-icon");
togglebutn.addEventListener("click", (e) => {
  e.preventDefault();
  subllinks.classList.toggle("show");
  dropicon.classList.toggle("rotate");
});
//loginaccount//
const log = document.querySelector(".log");
const closebtn = document.querySelector(".closebtn");
const logbutton = document.querySelector(".btn");
const overlay = document.querySelector(".overlay");

logbutton.addEventListener("click", () => {
  overlay.style.display = "block";
  log.style.display = "block";
});

closebtn.addEventListener("click", () => {
  overlay.style.display = "none";
  log.style.display = "none";
});
