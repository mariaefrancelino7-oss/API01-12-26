let nome = document.getElementById("nome")
let email = document.getElementById("email")
let senha = document.getElementById("senha")

async function create(data) {
    const RESPONSE = await fetch("http://localhost:3000/usuarios",
        {
            method: "POST",

            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(data)

        });
    return RESPONSE
}

function validacao(){
    const nomev = nome.value.trim()
    const emailv = email.value.trim()
    const senhav = senha.value.trim()

    if(!emailv.includes("@gmail.com") && !emailv.includes("@hotmal.com")){
        console.log("email invalido")
         return false;
    }
    else if(senhav.length > 8){
        console.log("a senha é muito longa")
         return false;
    }
    else if(senhav.length < 1 || nomev.length < 1 || emailv.length < 1){
            console.log("ha um campo vazio")
            return false;
    }
    return true;
}


let form = document.querySelector("form")

form.addEventListener("submit", async (e) => {
    e.preventDefault();

       if (!validacao()) {
        return
    }

    let dados = new FormData(form);
    let senData = {
        id: crypto.randomUUID(),
        nome: dados.get("nome"),
        email: dados.get("email"),
        senha: dados.get("senha"),
    }
    if (await create(senData)){
        console.log("Dados enviados com sucesso")
    }
})
