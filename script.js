function enviar() {
    let usuario = document.getElementById("username").value
    let email = document.getElementById("email").value
    let senha = document.getElementById("senha").value
    localStorage.setItem("nome", usuario)
    localStorage.setItem("email", email)
    localStorage.setItem("senha", senha)
    alert("Conta criada com sucesso.")
}