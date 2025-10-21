// Mensagem ao enviar formulário
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Obrigado pelo seu contato! Em breve retornaremos.");
  this.reset();
});