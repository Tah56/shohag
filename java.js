let from = document.querySelector("#from");
let to = document.querySelector("#to");
let button = document.querySelector(".butn")
button.addEventListener("click",()=>{
    if(from.value ==="" || to.value===""){

        to.value="can't be empty";
        console.log("mor")
        
    }
})