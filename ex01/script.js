const pessoas = [
{
    "id": 1,
    "nome": "João Silva",
    "idade": 32,
    "cidade": "São Paulo",
    "email": "joao.silva@email.com",
    "profissao": "Engenheiro de Software"
},
{
    "id": 2,
    "nome": "Maria Oliveira",
    "idade": 28,
    "cidade": "Rio de Janeiro",
    "email": "maria.oliveira@email.com"
},
{
    "id": 3,
    "nome": "Pedro Santos",
    "idade": 45,
    "cidade": "Belo Horizonte",
    "email": "pedro.santos@email.com",
    "profissao": "Gerente de Projetos"
},
{
    "id": 4,
    "nome": "Ana Costa",
    "idade": 24,
    "cidade": "Curitiba",
    "email": "ana.costa@email.com",
    "profissao": "Estudante"
},
{
    "id": 5,
    "nome": "Carlos Pereira",
    "idade": 39,
    "cidade": "Porto Alegre",
    "email": "carlos.pereira@email.com"
}
]

function mostrarEmail(ind) {
    alert(`Email de ${pessoas[ind].nome}: ${pessoas[ind].email}`)
}

function editar(){
    alert("Editando pessoa...")
}

function remover(){
    alert("Removendo pessoa...")
}

const divCards = document.getElementById('cards')
let html = ""
for(let i = 0; i < pessoas.length; i++) {
    html += '<div class="card">'
    html += `<h3>${pessoas[i].nome}</h3>`
    html += `<p>Idade: ${pessoas[i].idade}</p>`
    html += `<p>Cidade: ${pessoas[i].cidade}</p>`
    if (pessoas[i].profissao == null){
        html += `<p>Profissao: Desempregado</p>`
    } else{
        html += `<p>Profissao: ${pessoas[i].profissao}</p>`
    }
    html += `<button onclick="mostrarEmail(${i})">Contato</button>`
    html += `</div>`
}
divCards.innerHTML = html

const tbody = document.getElementById('tbody')
html = ""
pessoas.forEach((pessoa) => {
    html += '<tr>'
    html += `<td>${pessoa.nome}</td>`
    html += `<td>${pessoa.idade}</td>`
    html += `<td>${pessoa.cidade}</td>`
    html += `<td>${pessoa.email}</td>`
    if (pessoa.profissao == null){
        html += `<td>Desempregado</td>`
    } else{
        html += `<td>${pessoa.profissao}</td>`
    }
    html += `<td> <button onclick= "editar()"> Editar</button> </td>`
    html += `<td> <button onclick= "remover()"> Remover</button> </td>`
    html += '</tr>'

   
})

tbody.innerHTML = html
