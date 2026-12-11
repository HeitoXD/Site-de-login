function ler(event) {
    event.preventDefault()
    let nome = localStorage.getItem("nome")
    let senha = localStorage.getItem("senha")
    let usuario = document.getElementById("usuario").value
    let senhal = document.getElementById("senhalogin").value
    if (usuario != nome) {
        document.getElementById("puser").style.color = "red"
    } else if (senhal != senha) {
        document.getElementById("psenha").style.color = "red"
        document.getElementById("puser").style.color = "white"
    } else {
        document.getElementById("psenha").style.color = "white"
        alert("Login concluído com sucesso.")
    }
}