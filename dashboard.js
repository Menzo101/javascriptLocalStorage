const userName = localStorage.getItem("userName");
 if(!userName){
    window.location.href = "login.html";
 }
 const dashboardName = document.querySelector(".userPage");
 dashboardName.innerHTML = `welcome ${userName}`;

 const logOutBtn = document.querySelector("#logOut");
 logOutBtn.addEventListener("click", ()=>{
    localStorage.removeItem("userName");
    window.location.href = "login.html";
 })
