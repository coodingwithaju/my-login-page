let UserName = document.getElementById("UserName")
let password = document.getElementById("password")

function Sing_In(){
     let uValue = UserName.value
     let pValue = password.value

     if(uValue === "" && pValue ===""){
        alert("ENTER THE USERNAME AND PASSWORD ")
     }
     else if(uValue === ""){
        alert("ENTER THE USERNAME")
     }
     else if(pValueValue === ""){
        alert("ENTER THE PASSWORD")
     }
    else if(uValue === uValue && pValue === pValue){
        alert("WELCOME TO MOYO")
   } 
   else{
        alert("err")
   }
}
