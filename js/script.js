document.addEventListener("DOMContentLoaded", function () {
    /* =========================
        ELEMENT REFERENCES
    ========================= */
    const nameGate = document.getElementById("name-gate");
    const saveNameBtn = document.getElementById("save-name-btn");
    const userNameInput = document.getElementById("user-name-input");
    const userNameText = document.getElementById("user-name");

    const logoutBtn = document.getElementById("logout-btn");

    const guestModal = document.getElementById("guest-modal");
    const guestConfirm = document.getElementById("guest-confirm");
    const guestCancel = document.getElementById("guest-cancel");
    const guestSessionInfo = document.getElementById("guest-session-info");

    const form = document.getElementById("contact-form");
    const popupSuccess = document.getElementById("popup-success");

    const mainContent = document.getElementById("main-content");

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const messageInput = document.getElementById("messageText");

    const errorName = document.getElementById("error-name");
    const errorEmail = document.getElementById("error-email");
    const errorPhone = document.getElementById("error-phone");
    const errorMessage = document.getElementById("error-messageText");

    /* =========================
        STATE HELPERS
    ========================= */
    function isLoggedIn() {
        return localStorage.getItem("username") || sessionStorage.getItem("isGuest");
    }

    function openNameGate() {
        nameGate.classList.add("active");
        document.body.classList.add("no-scroll");
    }

    function closeNameGate() {
        nameGate.classList.remove("active");
        document.body.classList.remove("no-scroll");
    }

    function showGuestSessionInfo() {
        guestSessionInfo.classList.add("show");
        setTimeout(() => {
            guestSessionInfo.classList.remove("show");
        }, 4000);
    }

    /* =========================
        INITIAL CHECK
    ========================= */
    const storedUser = localStorage.getItem("username");
    const guestFlag = sessionStorage.getItem("isGuest");

    if (storedUser) {
        userNameText.textContent = storedUser;
        closeNameGate();
    } else if (guestFlag) {
        sessionStorage.removeItem("isGuest");

        setTimeout(() => {
            openNameGate();
            showGuestSessionInfo();
        }, 50);
    } else {
        openNameGate();
    }

    /* =========================
        LOGIN BUTTON
    ========================= */
    saveNameBtn.addEventListener("click", function () {
        const userName = userNameInput.value.trim();

        if (!userName) {
            guestModal.classList.add("show");
            mainContent.classList.add("blur-background");
            return;
        }

        localStorage.setItem("username", userName);
        userNameText.textContent = userName;

        mainContent.classList.remove("blur-background");
        closeNameGate();
    });

    /* ENTER key untuk submit name */
    userNameInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            saveNameBtn.click();
        }
    });

    /* ESC untuk tutup guest modal */
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            guestModal.classList.remove("show");
        }
    });

    /* =========================
        GUEST FLOW
    ========================= */
    guestConfirm.addEventListener("click", function () {
        guestModal.classList.remove("show");
        sessionStorage.setItem("isGuest", "true");

        userNameText.textContent = "Guest";

        mainContent.classList.remove("blur-background");
        closeNameGate();
    });

    guestCancel.addEventListener("click", function () {
        guestModal.classList.remove("show");
        mainContent.classList.remove("blur-background");
    });

    /* =========================
        LOGOUT
    ========================= */
    logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("username");
        sessionStorage.removeItem("isGuest");

        userNameInput.value = "";
        userNameText.textContent = "";

        window.scrollTo({ top: 0, behavior: "smooth" });

        setTimeout(() => {
            openNameGate();
        }, 300);
    });

    /* =========================
        NAV PROTECTION
    ========================= */
    document.querySelectorAll(".navbar a").forEach(link => {
        link.addEventListener("click", function (e) {
            if (!isLoggedIn()) {
                e.preventDefault();
                openNameGate();
            }
        });
    });

    /* =========================
        FORM VALIDATION SYSTEM
    ========================= */
    function showError(input, errorElement, message) {
        input.classList.add("error");
        errorElement.textContent = message;
    }

    function clearError(input, errorElement) {
        input.classList.remove("error");
        errorElement.textContent = "";
    }

    function validateName() {
        if (nameInput.value.trim() === "") {
            showError(nameInput, errorName, "Nama wajib diisi.");
            return false;
        }
        clearError(nameInput, errorName);
        return true;
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {
            showError(emailInput, errorEmail, "Email wajib diisi.");
            return false;
        }

        if (!emailRegex.test(email)) {
            showError(emailInput, errorEmail, "Format email tidak valid.");
            return false;
        }

        clearError(emailInput, errorEmail);
        return true;
    }

    function validatePhone() {
        const phone = phoneInput.value.trim();

        if (phone === "") {
            showError(phoneInput, errorPhone, "Nomor telepon wajib diisi.");
            return false;
        }

        if (!/^\d+$/.test(phone)) {
            showError(phoneInput, errorPhone, "Nomor telepon harus berupa angka.");
            return false;
        }

        clearError(phoneInput, errorPhone);
        return true;
    }

    function validateMessage() {
        if (messageInput.value.trim() === "") {
            showError(messageInput, errorMessage, "Pesan wajib diisi.");
            return false;
        }
        clearError(messageInput, errorMessage);
        return true;
    }

    /* Real-time validation */
    nameInput.addEventListener("input", validateName);
    emailInput.addEventListener("input", validateEmail);
    phoneInput.addEventListener("input", validatePhone);
    messageInput.addEventListener("input", validateMessage);

    /* Submit handler */
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!isLoggedIn()) {
            openNameGate();
            return;
        }

        const isValid =
            validateName() &&
            validateEmail() &&
            validatePhone() &&
            validateMessage();

        if (!isValid) return;

        const submitTime = new Date().toLocaleString("id-ID");

        document.getElementById("result-name").textContent = nameInput.value.trim();
        document.getElementById("result-email").textContent = emailInput.value.trim();
        document.getElementById("result-phone").textContent = phoneInput.value.trim();
        document.getElementById("result-message").textContent = messageInput.value.trim();
        document.getElementById("result-time").textContent = submitTime;

        popupSuccess.classList.add("show");

        setTimeout(() => {
            popupSuccess.classList.remove("show");
        }, 3000);

        form.reset();
    });

    /* =========================
        SCROLL REVEAL
    ========================= */
    const revealElements = document.querySelectorAll(".reveal");

    function revealOnScroll() {
        const windowHeight = window.innerHeight;

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;

            if (elementTop < windowHeight - 100) {
                el.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();
});
