
function verify(){
    let username=document.getElementById('username').value;
    let email=document.getElementById('email').value;
    let password=document.getElementById('password').value;
    let confirmPassword=document.getElementById('confirmPassword').value;
    let age=document.getElementById('age').value;

    if(username.length<6){
        document.getElementById("errorName").innerHTML="Username is invalid";
        return false;
    }
    else{
        document.getElementById("errorName").innerHTML="";
    }

    if(email.length<6 || !email.includes("@") || !email.includes(".")){
        document.getElementById("errorEmail").innerHTML="Email is invalid";
        return false;
    }
    else{
        document.getElementById("errorEmail").innerHTML="";
    }

    if(password.length<8){
        document.getElementById("errorPassword").innerHTML="Password is invalid";
        return false;
    }
    else{
        document.getElementById("errorPassword").innerHTML="";
    }

    if(password!==confirmPassword){
        document.getElementById("errorConfirmPassword").innerHTML="Passwords do not match";
        return false;
    }
    else{
        document.getElementById("errorConfirmPassword").innerHTML="";
    }
    if(isNaN(age) || age<13){
        document.getElementById("errorAge").innerHTML="Age is invalid";
        return false;
    }
    else{
        document.getElementById("errorAge").innerHTML="";
    }
    const user={
        username: username,
        email: email,
        password: password,
        age: age
    };
    // Get existing users or create new array
    let users = JSON.parse(localStorage.getItem('users')) || [];
    // Add new user to array
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    alert("Account created successfully!");
    window.location.href="log-in.html";
    return true;
}