document.addEventListener("DOMContentLoaded", function() {

  let form = document.querySelector("form");
  let mensagem = document.getElementById("mensagem");

  form.addEventListener("submit", function(evento) {
    evento.preventDefault();
    
    let nome = form.nome.value;
    let email = form.email.value;
    let cpf = form.cpf.value;
    let data = form.querySelector('input[type="date"]').value;
    let interesse = document.getElementById("interesse").value;

    localStorage.setItem("nome", nome);
    localStorage.setItem("email", email);
    localStorage.setItem("cpf", cpf);
    localStorage.setItem("dataNascimento", data);
    localStorage.setItem("interesse", interesse);

    mensagem.innerHTML = "<p style='color:green;'>Cadastro feito com sucesso!</p>";

    form.reset();
  });
});