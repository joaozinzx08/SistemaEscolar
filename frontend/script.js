// GRÁFICO PIZZA
const pizza = document.getElementById("pizza");

new Chart(pizza, {
  type: "doughnut",
  data: {
    labels: ["Meninos", "Meninas"],
    datasets: [{
      data: [650, 598],
      backgroundColor: ["#bfe8ff", "#ffe27a"],
      borderWidth: 0
    }]
  },
  options: {
    plugins: {
      legend: {
        position: "bottom"
      }
    }
  }
});

// GRÁFICO BARRA
const barra = document.getElementById("barra");

new Chart(barra, {
  type: "bar",
  data: {
    labels: ["Seg", "Ter", "Qua", "Qui", "Sex"],
    datasets: [{
      label: "Frequência",
      data: [90, 82, 95, 88, 91],
      backgroundColor: "#c9c2ff",
      borderRadius: 10
    }]
  },
  options: {
    scales: {
      y: {
        beginAtZero: true,
        max: 100
      }
    }
  }
});

// CRUD ALUNOS
const API = "http://localhost:3000/alunos";

const formAluno = document.getElementById("formAluno");
const listaAlunos = document.getElementById("listaAlunos");

const alunoId = document.getElementById("alunoId");
const nome = document.getElementById("nome");
const turma = document.getElementById("turma");
const nota1 = document.getElementById("nota1");
const nota2 = document.getElementById("nota2");

async function carregarAlunos() {
  const resposta = await fetch(API);
  const alunos = await resposta.json();

  listaAlunos.innerHTML = "";

  alunos.forEach(aluno => {
    const media = (aluno.nota1 + aluno.nota2) / 2;
    const status = media >= 6 ? "Aprovado" : "Reprovado";

    listaAlunos.innerHTML += `
      <tr>
        <td>${aluno.nome}</td>
        <td>${aluno.turma}</td>
        <td>${media.toFixed(1)}</td>
        <td class="${status === "Aprovado" ? "aprovado" : "reprovado"}">${status}</td>
        <td>
          <button class="btn-editar" onclick="editarAluno(${aluno.id}, '${aluno.nome}', '${aluno.turma}', ${aluno.nota1}, ${aluno.nota2})">Editar</button>
          <button class="btn-excluir" onclick="excluirAluno(${aluno.id})">Excluir</button>
        </td>
      </tr>
    `;
  });
}

formAluno.addEventListener("submit", async (e) => {
  e.preventDefault();

  const aluno = {
    nome: nome.value,
    turma: turma.value,
    nota1: nota1.value,
    nota2: nota2.value
  };

  if (alunoId.value) {
    await fetch(`${API}/${alunoId.value}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(aluno)
    });
  } else {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(aluno)
    });
  }

  formAluno.reset();
  alunoId.value = "";
  carregarAlunos();
});

function editarAluno(id, nomeAluno, turmaAluno, n1, n2) {
  alunoId.value = id;
  nome.value = nomeAluno;
  turma.value = turmaAluno;
  nota1.value = n1;
  nota2.value = n2;
}

async function excluirAluno(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  carregarAlunos();
}

carregarAlunos();