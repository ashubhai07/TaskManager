const mode= document.querySelector(".mode")
toggleBtn=mode.querySelector("button")
body=document.querySelector("body")

toggleBtn.addEventListener("click",(e)=>{
    console.log("button clicked"+ e.target);
    mode.classList.toggle("darkMode");
    body.classList.toggle("dark");
})
console.log("connected")