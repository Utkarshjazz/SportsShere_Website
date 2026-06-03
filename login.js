function login(){
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const msg = document.getElementById("message");

    if(user === "admin" && pass === "1234"){
        msg.style.color = "lightgreen";
        msg.textContent = "Login successful!";
        window.location.href = "index.html";

        setTimeout(() => {
            window.location.href = "home.html";
        }, 1000);
    } else {
        msg.style.color = "red";
        msg.textContent = "Invalid username or password";
    }
}

function togglePassword(){
    const password = document.getElementById("password");
    password.type = password.type === "password" ? "text" : "password";
}

document.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        login();
    }
});