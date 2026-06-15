const API =
"http://localhost:5000/api";

async function register(){

    const username =
    document.getElementById(
    "username").value;

    const email =
    document.getElementById(
    "email").value;

    const password =
    document.getElementById(
    "password").value;

    const response =
    await fetch(
    `${API}/auth/register`,
    {
        method:"POST",
        headers:{
            "Content-Type":
            "application/json"
        },
        body:JSON.stringify({
            username,
            email,
            password
        })
    });

    if(response.ok){
        alert("Registered");
        location.href="login.html";
    }
}

async function login(){

    const email =
    document.getElementById(
    "email").value;

    const password =
    document.getElementById(
    "password").value;

    const response =
    await fetch(
    `${API}/auth/login`,
    {
        method:"POST",
        headers:{
            "Content-Type":
            "application/json"
        },
        body:JSON.stringify({
            email,
            password
        })
    });

    const data =
    await response.json();

    localStorage.setItem(
    "token",
    data.token
    );

    window.location.href=
    "dashboard.html";
}