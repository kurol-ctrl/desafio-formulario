const form = document.getElementById("formulario");
const nome = document.getElementById("nome");
const nascimento = document.getElementById("nascimento");
const cpf = document.getElementById("cpf");
const sexo = document.getElementById("sexo");
const email = document.getElementById("email");
const telefone = document.getElementById("telefone");


//CHAMANDO EVENTOS
form.addEventListener("submit", (event) => {
    event.preventDefault();

    checkInputUsename();
    checkInputNascimento();
    checkInputCPF();
    checkInputSexo();
    checkInputEmail();
    checkInputTelefone();
})

//VALIDAÇÃO DO NOME
function checkInputUsename() {
    const nomeValue = nome.value;
    if(nomeValue === "") {
        errorInput(nome, "Insira um nome válido")
    }

    else{
        const formItem = nome.parentElement;
        formItem.className = "campo" 
    }

}


//VALIDAÇÃO DA DATA DE NASCIMENTO
function checkInputNascimento() {
    const nascimentoValue = nascimento.value;
    if(nascimentoValue === "") {
        errorInput(nascimento, "Selecione uma data válida")
    }

    else{
        const formItem = nascimento.parentElement;
        formItem.className = "campo" 
    }
}


//VALIDAÇÃO DO CPF
function checkInputCPF(){
    const cpfValue = cpf.value;

    if(cpfValue === "") {
        errorInput(cpf, "Insira um CPF válido")
    }

    else if (cpfValue.length < 11) {
        errorInput(cpf, "O CPF deve ter obrigatoriamente 11 números")    
    }

    else{
        const formItem = cpf.parentElement;
        formItem.className = "campo" 
    }

}


//VALIDAÇÃO DO SEXO
function checkInputSexo() {
    const sexoValue = sexo.value;
    if(sexoValue === "") {
        errorInput(sexo, "Selecione um sexo válido")
    }

    else{
        const formItem = sexo.parentElement;
        formItem.className = "campo" 
    }    
}


//VALIDAÇÃO DO EMAIL
function checkInputEmail(){
    const emailValue = email.value;

    if(emailValue === "") {
        errorInput(email, "Insira um email válido")
    }

    else{
        const formItem = email.parentElement;
        formItem.className = "campo" 
    }
}


//VALIDAÇÃO DO NÚMERO DE TELEFONE
function checkInputTelefone() {
    const telefoneValue = telefone.value.replace(/[\s()-]/g, "");

    if(telefoneValue === "") {
        errorInput(telefone, "Insira um número de telefone válido")
    }

    else if (!/^\d{10,11}$/.test(telefoneValue)) {
        errorInput(telefone, "O número de telefone deve ter obrigatoriamente 11 números")    
    }

    else{
        const formItem = telefone.parentElement;
        formItem.className = "campo" 
    }    
}


//MENSAGEM DE ERRO
function errorInput(input, message) {
    const formItem = input.parentElement;
    const textMessage = formItem.querySelector("a");

    textMessage.innerText = message

    formItem.className = "campo error"

}