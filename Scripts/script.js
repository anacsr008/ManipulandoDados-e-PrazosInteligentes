function gerarTicket() {

    const nomeRaw = document.getElementById("input-nome").value;
    const urgencia = document.getElementById("select-urgencia").value;

    // Validação de string
    if (nomeRaw.trim().length < 3) {
        alert("Erro: O nome deve ter pelo menos 3 caracteres.");
        return;
    }

    // Formatação
    const partesNome = nomeRaw.trim().split(" ");
    let nomeLimpo;

    if (partesNome.length > 1) {
        nomeLimpo = `${partesNome[0]} ${partesNome[partesNome.length - 1]}`;
    } else {
        nomeLimpo = partesNome[0];
    }
    
    nomeLimpo = nomeLimpo.toUpperCase();

    // Instanciando a classe Date na variável dataAtual, ou seja, se tornando o objeto dataAtual
    const dataAtual = new Date();
    const dataPrazo = new Date();


    // Definição do prazo
    let diasPrazo = 0;
    if (urgencia === "Alta") {
        diasPrazo = 2;
    } else if (urgencia === "Média") {
        diasPrazo = 7;
    } else {
        diasPrazo = 10;
    }

    // Captando a data atual do sistema, somando os dias de urgência e incluindo no dataPrazo
    dataPrazo.setDate(dataAtual.getDate() + diasPrazo);

    // Inserindo o resultado dos elementos na página
    document.getElementById("out-nome").innerText = nomeLimpo;
    document.getElementById("out-data").innerText = dataAtual.toLocaleDateString('pt-BR');
    document.getElementById("out-prazo").innerText = dataPrazo.toLocaleDateString('pt-BR');

    // Exibindo o resultado
    document.getElementById("ticket-resultado").style.display = "block";
}


  
