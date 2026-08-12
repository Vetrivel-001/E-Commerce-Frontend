// ============================================================
// VR-TECH - Auth Page Logic
// Handles login, register and forgot-password (3-step demo).
// ============================================================

(function () {
    const OTP_KEY = "vrtech_otp";

    function setFieldError(inputId, message) {
        const input = document.getElementById(inputId);
        if (!input) return;
        const field = input.closest(".field");
        const error = field.querySelector(".field-error");
        if (message) {
            field.classList.add("invalid");
            if (error) error.textContent = message;
        } else {
            field.classList.remove("invalid");
            if (error) error.textContent = "";
        }
    }

    function validEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validPhone(phone) {
        return /^[6-9]\d{9}$/.test(phone);
    }

    function redirectAfterAuth() {
        const params = new URLSearchParams(window.location.search);
        const target = params.get("redirect");
        return target || "account.html";
    }

    // Keep the redirect target when switching between login/register
    const params = new URLSearchParams(window.location.search);
    const redirect = params.get("redirect");
    document.querySelectorAll(".auth-switch a").forEach(function (link) {
        if (!redirect) return;
        const href = link.getAttribute("href");
        if (href && href.indexOf("?") === -1) {
            link.setAttribute("href", href + "?redirect=" + encodeURIComponent(redirect));
        }
    });

    // ============================================================
    // LOGIN
    // ============================================================
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const email = document.getElementById("login-email").value.trim().toLowerCase();
            const password = document.getElementById("login-password").value;
            const user = findUser(email);

            let ok = true;
            if (!validEmail(email)) {
                setFieldError("login-email", "Enter a valid email address.");
                ok = false;
            } else {
                setFieldError("login-email", "");
            }

            if (!password) {
                setFieldError("login-password", "Enter your password.");
                ok = false;
            } else {
                setFieldError("login-password", "");
            }

            if (!ok) return;

            if (!user) {
                showToast("No account found with this email", "error");
                return;
            }
            if (user.password !== password) {
                showToast("Incorrect password", "error");
                return;
            }

            setCurrentUser(email);
            showToast("Welcome back, " + (user.name || "friend").split(" ")[0] + "!");
            setTimeout(function () { location.href = redirectAfterAuth(); }, 700);
        });
    }

    // ============================================================
    // REGISTER
    // ============================================================
    const registerForm = document.getElementById("register-form");
    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("reg-name").value.trim();
            const email = document.getElementById("reg-email").value.trim().toLowerCase();
            const phone = document.getElementById("reg-phone").value.trim();
            const password = document.getElementById("reg-password").value;
            const confirm = document.getElementById("reg-confirm").value;

            let ok = true;
            if (name.length < 3) {
                setFieldError("reg-name", "Please enter your full name.");
                ok = false;
            } else {
                setFieldError("reg-name", "");
            }

            if (!validEmail(email)) {
                setFieldError("reg-email", "Enter a valid email address.");
                ok = false;
            } else {
                setFieldError("reg-email", "");
            }

            if (!validPhone(phone)) {
                setFieldError("reg-phone", "Enter a valid 10-digit mobile number.");
                ok = false;
            } else {
                setFieldError("reg-phone", "");
            }

            if (password.length < 6) {
                setFieldError("reg-password", "Password must be at least 6 characters.");
                ok = false;
            } else {
                setFieldError("reg-password", "");
            }

            if (confirm !== password) {
                setFieldError("reg-confirm", "Passwords do not match.");
                ok = false;
            } else {
                setFieldError("reg-confirm", "");
            }

            if (!ok) return;

            if (findUser(email)) {
                showToast("An account already exists with this email", "error");
                return;
            }

            const users = getUsers();
            users.push({ name: name, email: email, phone: phone, password: password, createdAt: new Date().toISOString() });
            saveUsers(users);

            setCurrentUser(email);
            showToast("Account created. Welcome to VR-TECH!");
            setTimeout(function () { location.href = redirectAfterAuth(); }, 700);
        });
    }

    // ============================================================
    // FORGOT PASSWORD (demo OTP flow)
    // ============================================================
    const step1 = document.getElementById("forgot-step-1");
    const step2 = document.getElementById("forgot-step-2");
    const step3 = document.getElementById("forgot-step-3");

    if (step1 && step2 && step3) {
        let resetEmail = "";

        step1.addEventListener("submit", function (event) {
            event.preventDefault();

            const email = document.getElementById("forgot-email").value.trim().toLowerCase();
            if (!validEmail(email)) {
                setFieldError("forgot-email", "Enter a valid email address.");
                return;
            }
            setFieldError("forgot-email", "");

            if (!findUser(email)) {
                showToast("No account found with this email", "error");
                return;
            }

            const otp = String(Math.floor(100000 + Math.random() * 900000));
            setLS(OTP_KEY, { otp: otp, email: email, expires: Date.now() + 10 * 60 * 1000 });

            resetEmail = email;
            document.getElementById("otp-demo-note").textContent =
                "Demo mode: your OTP is " + otp;
            document.getElementById("forgot-otp").value = "";

            step1.style.display = "none";
            step2.style.display = "block";
        });

        step2.addEventListener("submit", function (event) {
            event.preventDefault();

            const stored = getLS(OTP_KEY, null);
            const entered = document.getElementById("forgot-otp").value.trim();

            if (!stored || stored.email !== resetEmail) {
                setFieldError("forgot-otp", "OTP expired. Please try again.");
                return;
            }
            if (Date.now() > stored.expires) {
                setFieldError("forgot-otp", "OTP expired. Please try again.");
                return;
            }
            if (stored.otp !== entered) {
                setFieldError("forgot-otp", "Incorrect OTP.");
                return;
            }

            setFieldError("forgot-otp", "");
            step2.style.display = "none";
            step3.style.display = "block";
        });

        step3.addEventListener("submit", function (event) {
            event.preventDefault();

            const password = document.getElementById("forgot-new-password").value;
            const confirm = document.getElementById("forgot-confirm").value;

            let ok = true;
            if (password.length < 6) {
                setFieldError("forgot-new-password", "Password must be at least 6 characters.");
                ok = false;
            } else {
                setFieldError("forgot-new-password", "");
            }

            if (confirm !== password) {
                setFieldError("forgot-confirm", "Passwords do not match.");
                ok = false;
            } else {
                setFieldError("forgot-confirm", "");
            }

            if (!ok) return;

            const users = getUsers();
            const user = users.find(function (u) { return u.email === resetEmail; });
            if (user) user.password = password;
            saveUsers(users);

            localStorage.removeItem(OTP_KEY);
            showToast("Password updated successfully!");
            setTimeout(function () { location.href = "login.html"; }, 700);
        });
    }
})();
