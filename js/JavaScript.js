var ceps = [];

let inputNumber = document.getElementById('inputNumber');

$("#inputCep").blur(function() {

    clearCepFields();

    $("#cepError").text("");
    cepValido = false;

    let cep = $(this).val().replace("-", "");

    if (cep.length === 8 && /^\d{8}$/.test(cep)) {
        let url = `https://viacep.com.br/ws/${cep}/json/`;

        $.getJSON(url, function(response) {
             if (response.erro) {
                showErrorNotFindCep();
                  cepValido = false;
            }else{
                showCep(response); 
                cepValido = true;
                inputNumber.removeAttribute('readonly');  
                inputNumber.setAttribute('required', true);
            }
        }).fail(function() {
            showErrorNotFindCep();
              cepValido = false;
        });
    } else {
        showErrorInvalidCep();
          cepValido = false;
    }
});


function showErrorNotFindCep() {
    $("#cepError").text("Não encontrado!");
}

function showErrorInvalidCep() {
    $("#cepError").text("CEP inválido!");
}

function showCep(cep) {
    $("#viewAdress").val(cep.logradouro || "");
    $("#viewQuarter").val(cep.bairro || "");
    $("#viewCity").val(cep.localidade || "");
    $("#viewState").val(cep.uf || "");
}

function clearCepFields() {
    $("#viewAdress").val("");
    $("#viewQuarter").val("");
    $("#viewCity").val("");
    $("#viewState").val("");
    $("#inputNumber").val("");
    inputNumber.setAttribute('readonly', true);
    inputNumber.removeAttribute('required');
}

function addNewRow(client) {
    var table = document.getElementById("tableClients");
    var newRow = table.insertRow();

    var idNode = document.createTextNode(client.id);
    newRow.insertCell().appendChild(idNode);

    var nameNode = document.createTextNode(client.name + " " + client.lastName);
    newRow.insertCell().appendChild(nameNode);

    var addressNode = document.createTextNode(client.address + ", " + client.number);
    newRow.insertCell().appendChild(addressNode);

    var cepNode = document.createTextNode(client.cep);
    newRow.insertCell().appendChild(cepNode);

    var quarterNode = document.createTextNode(client.quarter);
    newRow.insertCell().appendChild(quarterNode);

    var cityNode = document.createTextNode(client.city);
    newRow.insertCell().appendChild(cityNode);

    var stateNode = document.createTextNode(client.state);
    newRow.insertCell().appendChild(stateNode);
}


function saveUser() {
      if(!cepValido){
        return false;
      }
    
      if (!formCep.checkValidity()) {
        return false; 
       }
    
    var client = {
        id: ceps.length + 1,
        name: document.getElementById("inputName").value,
        lastName: document.getElementById("inputLastName").value,
        cep: document.getElementById("inputCep").value,
        address: document.getElementById("viewAdress").value,
        quarter: document.getElementById("viewQuarter").value,
        city: document.getElementById("viewCity").value,
        state: document.getElementById("viewState").value,
        number: document.getElementById("inputNumber").value
    }

    addNewRow(client);

    ceps.push(client);

    clearCepFields();
    document.getElementById("inputCep").value = "";
    document.getElementById("inputName").value = "";
    document.getElementById("inputLastName").value = "";
    document.getElementById("inputCep").focus();

}




