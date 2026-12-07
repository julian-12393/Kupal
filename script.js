
// ======================================
// DEMO LOGIN ACCOUNT
// ======================================

const demoEmail = "admin@gmail.com";
const demoPassword = "12345";


// ======================================
// LOGIN FUNCTION
// ======================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        if (email === demoEmail && password === demoPassword) {

            sessionStorage.setItem("loggedIn", "true");
            sessionStorage.setItem("userEmail", email);

            alert("Login successful! Welcome to Boarding House Hub.");

            window.location.href = "index.html";

        } else {

            alert("Invalid email or password. Please try again.");

        }

    });

}


// ======================================
// CHECK LOGIN STATUS
// ======================================

const isLoggedIn = sessionStorage.getItem("loggedIn");

if (window.location.pathname.endsWith("index.html") ||
    window.location.pathname === "/") {

    if (isLoggedIn !== "true") {

        window.location.href = "login.html";

    }

}


// ======================================
// SHOW LOGIN AND LOGOUT BUTTONS
// ======================================

const loginLink = document.getElementById("loginLink");
const logoutBtn = document.getElementById("logoutBtn");

if (loginLink && logoutBtn) {

    if (isLoggedIn === "true") {

        loginLink.hidden = true;
        logoutBtn.hidden = false;

    } else {

        loginLink.hidden = false;
        logoutBtn.hidden = true;

    }

}


// ======================================
// LOGOUT FUNCTION
// ======================================

function logout() {

    sessionStorage.removeItem("loggedIn");
    sessionStorage.removeItem("userEmail");

    alert("You have successfully logged out.");

    window.location.href = "login.html";

}


// ======================================
// ROOM INQUIRY
// ======================================

function bookRoom(roomName) {

    alert(
        "You selected: " + roomName +
        "\n\nThank you for your interest in Boarding House Hub!" +
        "\nPlease contact us for room availability."
    );

}


// ======================================
// CONTACT FORM
// ======================================

function sendMessage(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {

        alert("Please fill in all fields.");
        return;

    }

    alert(
        "Thank you, " + name +
        "!\n\nYour message has been received."
    );

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);

    event.target.reset();

}
