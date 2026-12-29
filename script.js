// ==================================
// 1. DISPLAY CURRENT YEAR
// ==================================

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// ==================================
// 2. EVENT SELECTION
// ==================================

const eventSelect = document.getElementById("event");

const notifyCheckbox = document.getElementById("notify");

const eventButton = document.getElementById("event-btn");

const eventMessage = document.getElementById("event-message");


eventButton.addEventListener("click", function () {

    const selectedEvent = eventSelect.value;

    const notificationEnabled = notifyCheckbox.checked;

    if (selectedEvent === "") {

        eventMessage.textContent = "Please select an event first.";

        eventMessage.style.color = "orange";

        return;

    }

    if (notificationEnabled) {

        eventMessage.textContent =
            "You selected " + selectedEvent +
            ". Notification preference enabled for this demo.";

    } else {

        eventMessage.textContent =
            "You selected " + selectedEvent + ".";

    }

    eventMessage.style.color = "lightgreen";

});


// ==================================
// 3. LOGIN FORM VALIDATION
// ==================================

const loginForm = document.getElementById("login-form");

const emailInput = document.getElementById("email");

const passwordInput = document.getElementById("password");

const loginMessage = document.getElementById("login-message");


loginForm.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    const email = emailInput.value.trim();

    const password = passwordInput.value;

    // Check email
    if (!emailInput.checkValidity()) {

        loginMessage.textContent = "Please enter a valid email address.";

        loginMessage.style.color = "orange";

        return;

    }

    // Check password length
    if (password.length < 8) {

        loginMessage.textContent =
            "Password must contain at least 8 characters.";

        loginMessage.style.color = "orange";

        return;

    }

    // Demo login response
    loginMessage.textContent =
        "Form validated successfully! Demo login only.";

    loginMessage.style.color = "lightgreen";

});


// ==================================
// 4. CLEAR LOGIN MESSAGE WHEN TYPING
// ==================================

emailInput.addEventListener("input", function () {

    loginMessage.textContent = "";

});

passwordInput.addEventListener("input", function () {

    loginMessage.textContent = "";

});


// ==================================
// 5. CLEAR EVENT MESSAGE ON CHANGE
// ==================================

eventSelect.addEventListener("change", function () {

    eventMessage.textContent = "";

});
