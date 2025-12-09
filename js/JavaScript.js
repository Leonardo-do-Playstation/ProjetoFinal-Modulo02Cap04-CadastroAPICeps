var ceps = [];

let inputNumber = document.getElementById('inputNumber');

$("#inputCep").blur(function() {

    clearCepFields();

    $("#cepError").text("");

    let cep = $(this).val().replace("-", "");

    if (cep.length === 8 && /^\d{8}$/.test(cep)) {
        let url = `https://viacep.com.br/ws/${cep}/json/`;

        $.getJSON(url, function(response) {
             if (response.erro) {
                showErrorNotFindCep();
            }else{
                showCep(response); 
                inputNumber.removeAttribute('readonly');  
                inputNumber.setAttribute('required', true);
            }
        }).fail(function() {
            showErrorNotFindCep();
        });
    } else {
        showErrorInvalidCep();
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

function saveUser() {
    var client = {
        id: ceps.length,
        cep: document.getElementById("inputCep").value,
        address: document.getElementById("viewAdress").value,
        quarter: document.getElementById("viewQuarter").value,
        city: document.getElementById("viewCity").value,
        state: document.getElementById("viewState").value,
        number: document.getElementById("inputNumber").value
    }

       if (!formCep.checkValidity()) {
        return false; 
       }
    
    
    ceps.push(client);

    clearCepFields();
    inputName.getElementById('inputCep').focus();
    $("#inputName").val("");
    $("#inputLastName").val("");
    $("#inputCep").val("");
}



