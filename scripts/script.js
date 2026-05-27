const input = document.getElementById("input-tarefa")
const botaoAdicionar = document.getElementById("botao-adicionar")
const lista = document.getElementById("lista")

botaoAdicionar.addEventListener("click", function () {

  const tarefa = input.value

  if (tarefa === "") {
    alert("Digite uma tarefa")
    return
  }

  const item = document.createElement("li")

  item.textContent = tarefa

  item.addEventListener("click", function () {
    item.remove()
  })

  lista.appendChild(item)

  input.value = ""
})