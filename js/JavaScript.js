$("#inputCep").blur(function() {
 
    let inputNumber = document.getElementById('inputNumber');

    $("#cepError").text("");

    let cep = $(this).val().replace("-", "");

    if (cep.length === 8 && /^\d{8}$/.test(cep)) {
        let url = `https://viacep.com.br/ws/${cep}/json/`;

        $.getJSON(url, function(response) {
             if (response.erro) {
                showErrorNotFindCep();
                clearCepFields();
            }else{
            showCep(response); 
                inputNumber.removeAttribute('readonly');  
            }
        }).fail(function() {
            showErrorNotFindCep();
            clearCepFields();

        });
    } else {
        showErrorInvalidCep();
        clearCepFields();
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
    inputNumber.setAttribute('readonly', true);
}



