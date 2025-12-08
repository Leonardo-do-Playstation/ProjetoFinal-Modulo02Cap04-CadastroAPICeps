
function search(){
    var cep = document.getElementById("inputCep").value;

     var url = `https://viacep.com.br/ws/${cep}/json/`;
}


document.getElementById("inputCep").onblur = function() {
    let cep = this.value;
    alert("O CEP digitado foi: " + cep);  //Teste
};



