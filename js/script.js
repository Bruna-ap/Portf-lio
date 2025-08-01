const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const assunto = document.querySelector("#assunto");
const mensagem = document.querySelector("#mensagem");
const bt = document.querySelector("#bt");

// Validação simples no evento focusout para o nome
nome.addEventListener('focusout', function(){
    let tam = nome.value.length;
    const avisonome = document.querySelector("#avisonome");

    if (tam == 0){
        avisonome.innerHTML = "<b>Favor preencher o campo nome</b>";
        nome.focus();
    } else{
        avisonome.innerHTML = "";
    }
});

// Validação simples no evento focusout para o e-mail
email.addEventListener('focusout', function(){
    let tam = email.value.length;
    const avisoemail = document.querySelector("#avisoemail");

    if (tam == 0){
        avisoemail.innerHTML = "<b>Favor preencher o campo e-mail</b>";
        email.focus();
    } else{
        avisoemail.innerHTML = "";
    }
});

// Validação simples no evento focusout para o assunto
assunto.addEventListener('focusout', function(){
    let tam = assunto.value.length;
    const avisoassunto = document.querySelector("#avisoassunto");

    if (tam == 0){
        avisoassunto.innerHTML = "<b>Favor preencher o campo assunto</b>";
        assunto.focus();
    } else{
        avisoassunto.innerHTML = "";
    }
});

// Validação simples no evento focusout para a mensagem
mensagem.addEventListener('focusout', function(){
    let tam = mensagem.value.length;
    const avisomensagem = document.querySelector("#avisomensagem");

    if (tam == 0){
        avisomensagem.innerHTML = "<b>Favor preencher o campo mensagem</b>";
        mensagem.focus();
    } else{
        avisomensagem.innerHTML = "";
    }
});

// Evento click no botão enviar
bt.addEventListener("click", function(e){
    // Verifica se algum campo está vazio
    if (nome.value.length == 0){
        e.preventDefault();
        nome.focus();
        return;
    }
    if (email.value.length == 0){
        e.preventDefault();
        email.focus();
        return;
    }
    if (assunto.value.length == 0){
        e.preventDefault();
        assunto.focus();
        return;
    }
    if (mensagem.value.length == 0){
        e.preventDefault();
        mensagem.focus();
        return;
    }

    // Se chegou aqui, todos os campos foram preenchidos
    alert("Formulario enviado com sucesso!");

    // Limpa os campos
    nome.value = "";
    email.value = "";
    assunto.value = "";
    mensagem.value = "";
});
