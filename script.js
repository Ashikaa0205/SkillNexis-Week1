alert("Welcome to My Portfolio!");

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "" || email === "" || message === "") {

        document.getElementById("formMessage").textContent =
            "Please fill all the fields!";

    }
    else if (!emailPattern.test(email)) {

        document.getElementById("formMessage").textContent =
            "Please enter a valid email!";

    }
    else {

        document.getElementById("formMessage").textContent =
            "Message submitted successfully!";

        contactForm.reset();

    }

});