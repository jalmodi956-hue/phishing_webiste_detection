function togglePassword() {

    var password = document.getElementById("password");
    var button = document.getElementById("toggleBtn");

    if (password.type === "password") {
        password.type = "text";
        button.innerHTML = "🙈 Hide";
    } else {
        password.type = "password";
        button.innerHTML = "👁️ Show";
    }
}

function checkStrength() {

    let password = document.getElementById("password").value;

    let score = 0;

    if (password.length >= 8) score += 20;
    if (/[A-Z]/.test(password)) score += 20;
    if (/[a-z]/.test(password)) score += 20;
    if (/[0-9]/.test(password)) score += 20;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 20;

    document.getElementById("length").innerHTML =
    password.length >= 8 ? "✅ At least 8 Characters" : "❌ At least 8 Characters";

    document.getElementById("upper").innerHTML =
    /[A-Z]/.test(password) ? "✅ One Uppercase Letter" : "❌ One Uppercase Letter";

    document.getElementById("lower").innerHTML =
    /[a-z]/.test(password) ? "✅ One Lowercase Letter" : "❌ One Lowercase Letter";

    document.getElementById("number").innerHTML =
    /[0-9]/.test(password) ? "✅ One Number" : "❌ One Number";

    document.getElementById("special").innerHTML =
    /[!@#$%^&*(),.?":{}|<>]/.test(password)
    ? "✅ One Special Character"
    : "❌ One Special Character";
    let strength = "";
    let color = "";

    if (score <= 20) {
        strength = "Very Weak";
        color = "red";
    } else if (score <= 40) {
        strength = "Weak";
        color = "red";
    } else if (score <= 60) {
        strength = "Medium";
        color = "orange";
    } else if (score <= 80) {
        strength = "Strong";
        color = "green";
    } else {
        strength = "Very Strong";
        color = "green";
    }
    function generatePassword() {

    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const special = "!@#$%^&*()_+";

    const all = upper + lower + numbers + special;

    let password = "";

    password += upper[Math.floor(Math.random() * upper.length)];
    password += lower[Math.floor(Math.random() * lower.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += special[Math.floor(Math.random() * special.length)];

    while (password.length < 12) {
        password += all[Math.floor(Math.random() * all.length)];
    }

    document.getElementById("password").value = password;

    // Strength Check Update
    checkStrength();
    document.querySelector(".strength-fill").style.width = score + "%";
}


    function copyPassword(){

    let password = document.getElementById("password");

    if(password.value == ""){
        alert("Please enter or generate a password first.");
        return;
    }

    navigator.clipboard.writeText(password.value);

    alert("✅ Password Copied!");
}

    function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

    let btn = document.getElementById("darkModeBtn");

    if (document.body.classList.contains("dark-mode")) {
        btn.innerHTML = "☀️ Light Mode";
    } else {
        btn.innerHTML = "🌙 Dark Mode";
    }

}
    document.getElementById("strength").innerText = strength;
    document.getElementById("score").innerText = score + "/100";

    let bar = document.getElementById("bar");
    bar.style.width = score + "%";
    bar.className = "strength-fill " + color;
}
