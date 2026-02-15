// Temporary storage
let storedUsername = "";
let storedPassword = "";

function register(){

    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;

    if(user === "" || pass === ""){
        alert("Please fill all fields!");
        return;
    }

    storedUsername = user;
    storedPassword = pass;

    alert("🎉 Registration Successful!");
}

function login(){

    let loginUser = document.getElementById("loginUser").value;
    let loginPass = document.getElementById("loginPass").value;

    if(loginUser === storedUsername && loginPass === storedPassword){

        document.getElementById("secured").style.display = "block";
        alert("✅ Login Successful!");

    }else{
        alert("❌ Invalid Username or Password");
    }
}

function logout(){

    document.getElementById("secured").style.display = "none";
    alert("Logged out successfully!");
}