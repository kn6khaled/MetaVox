
function verify(){
    let username=document.getElementById('username').value;
    let password=document.getElementById('password').value;
    if(username.length<6){
        document.getElementById("errorName").innerHTML="Username is invalid";
        return false;
    }
    else{
        document.getElementById("errorName").innerHTML="";
    }

    if(password.length<8){
        document.getElementById("errorpassword").innerHTML="Password is invalid";
        return false;
    }
    else{
        document.getElementById("errorpassword").innerHTML="";
    }
    var users=JSON.parse(localStorage.getItem('users')) || [];

    if(users.length!=0){
        for(let i=0;i<users.length;i++){
            if(users[i].username===username && users[i].password===password){
                alert("Login successful!");
                window.location.href="index.html";
                return false;
            }
        }
    }
    alert("Invalid username or password");
    return false;
}