let from = document.querySelector("#from");
let to = document.querySelector("#to");
let button = document.querySelector(".butn")
button.addEventListener("click",(e)=>{
    if(from.value ==="" || to.value===""){

        to.value="can't be empty";
        console.log("mor")
        
    }else if( from.value === to.value){
        alert("from and to can't be same")
    }
    e.preventDefault()
})