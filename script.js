const reiniciar = document.getElementById("reiniciar");
const stringtest = document.getElementById("stringtest");


// _ready
document.addEventListener("DOMContentLoaded", () => {
  coiso();
});


let booll = true
function coiso(){
    if (booll == true) {
        stringtest.textContent = "Maneiro"
        booll = false
    }
    else{
        stringtest.textContent = "Nada maneiro"
        booll = true
    }
}

reiniciar.addEventListener("click",coiso)