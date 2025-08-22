
const pessoas  = [] /*Array ou Lista, de pessoas*/

const form = document.getElementById("formCadastro")
const lista = document.getElementById("listaPessoas")

function cadastrar(event){

    event.preventDefault() 
    const nome = document.getElementById("nome").value;
    const idade = document.getElementById("idade").value;
    const email = document.getElementById("email").value;
    const cidade = document.getElementById("cidade").value;
    
    const pessoa = {
        nome: nome,
        idade: idade,
        cidade: cidade,
        email: email
    }

    pessoas.push(pessoa)
    let html = ""
    pessoas.forEach((p) => {
        html += `<li>nome: ${p.nome} </li>`
        html += `<li>idade: ${p.idade} </li>`
        html += `<li>email: ${p.email} </li>`
        html += `<li>cidade: ${p.cidade} </li>`
    })
    
    lista.innerHTML = html
}
