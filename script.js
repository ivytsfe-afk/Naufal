// toggle show/hide password
function lihatPass(){
    const pwd = document.getElementById("pass");
    if(pwd.type === "password"){
      pwd.type = "text";
    } else {
      pwd.type = "password";
    }
  }
  
  function doLogin(){
      let uname = document.getElementById("user").value.trim();
      let pwd = document.getElementById("pass").value.trim();
      let err = document.getElementById("errMsg");
  
      // hapus error lama
      err.textContent = "";
  
      if(uname === "" || pwd === ""){
          err.textContent = "Username & password harus diisi!";
          return;
      }
  
      // akun dummy
      if(uname === "Admin" && pwd === "123"){
          document.getElementById("loginBox").style.display = "none";
          document.getElementById("successBox").style.display = "block";
      }else{
          err.textContent = "Username atau password salah!";
      }
  }
  
  function keluar(){
      document.getElementById("successBox").style.display = "none";
      document.getElementById("loginBox").style.display = "block";
      document.getElementById("user").value = "";
      document.getElementById("pass").value = "";
  }
  