//js validation
//request data gathering logic
function validate()
 {
   let uname = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let confirmpass = document.getElementById("confirmpassword").value;
    //form validation logic
    if(uname == "")
        {
        alert("pleas enter username");
        return false;
        }
    if (pass == "")
         {
      alert("please enter password");
      return false;
    }
    if(password.length<8 || password.length>12)
    {
        alert("password should be minimum 8 characters,maximun 12");
        return false;
    }
    if(!RegExp.test(password))
    {
        alert("password combination of small,caps letters");
        return false;
    }
    if(confirmpassword=""){
        alert("please enter the confirm password");
        return false;
    }
    
    if(confirmpassword != password)
    {
        alert("password should match ! !");
        return false;
    }
    return true;
}
