function accessLevel(){
    let user = (document.getElementById("user").value.trim());
    let isPaid = (document.getElementById("isPaid").value);
    let typePlan = (document.getElementById("plan").value.toLowerCase().trim());
    let plan;
    
try{
    if(user === ""){
        throw new Error("sin usuario")
    }
    if (!/^[a-zA-Z]+$/.test(typePlan)){
        throw new Error("solo letras");

    }
    if(typePlan !== "basic" && typePlan  != "premium"){
        throw new Error("no válido")
    }
    

    if(typePlan === "basic"){
        plan = "limited access";
    }else if(typePlan=== "premium" && isPaid === "true")
    {
        plan = "full "
    }else{
        plan= "blocked";
    }
    document.getElementById("access").textContent = plan;

}catch(error){
        document.getElementById("access").textContent = "Error:" + error.message;

}
} 