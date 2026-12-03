/* Autor: Kaio Cesar Pereira | Projeto: EducaIF | 02/12/2026 */

document.addEventListener("DOMContentLoaded", () => {
  iniciarMenuMobile();
  atualizarIdentificacaoRodape();

  if (document.getElementById("lista-cursos-catalogo")) {
    renderizarCatalogo();
  }

  if (document.getElementById("detalhe-curso-container")) {
    renderizarDetalheCurso();
  }

  if (document.getElementById("home-cursos-destaque")) {
    renderizarDestaquesHome();
  }
});

// 1. Menu Mobile
function iniciarMenuMobile() {
  const btn = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (btn && nav) {
    btn.addEventListener("click", () => nav.classList.toggle("open"));
  }
}

// 2. Identificação obrigatória com Nome Completo + Data e Hora nos prints
function atualizarIdentificacaoRodape() {
  const el = document.getElementById("identificacao-aluno");
  if (!el) return;
  const atualizar = () => {
    const agora = new Date();
    const dataHora = agora.toLocaleString("pt-BR");
    el.textContent = `Desenvolvido por Kaio Cesar Pereira | Acesso em: ${dataHora}`;
  };
  atualizar();
  setInterval(atualizar, 1000);
}

// 3. Destaques na Home
function renderizarDestaquesHome() {
  const container = document.getElementById("home-cursos-destaque");
  const destaques = CURSOS_EDUCAIF.slice(0, 3);
  container.innerHTML = destaques.map(curso => criarCardCursoHTML(curso)).join("");
}

// 4. Catálogo de Cursos (Busca + Filtros)
function renderizarCatalogo() {
  const container = document.getElementById("lista-cursos-catalogo");
  const inputBusca = document.getElementById("busca-curso");
  const radiosArea = document.querySelectorAll('input[name="area"]');
  const radiosNivel = document.querySelectorAll('input[name="nivel"]');
  const radiosPreco = document.querySelectorAll('input[name="preco"]');

  function filtrar() {
    const termo = (inputBusca?.value || "").toLowerCase();
    const areaSel = document.querySelector('input[name="area"]:checked')?.value || "Todas";
    const nivelSel = document.querySelector('input[name="nivel"]:checked')?.value || "Todos";
    const precoSel = document.querySelector('input[name="preco"]:checked')?.value || "Todos";

    const filtrados = CURSOS_EDUCAIF.filter(c => {
      const bateTexto = c.titulo.toLowerCase().includes(termo) || c.resumo.toLowerCase().includes(termo);
      const bateArea = areaSel === "Todas" || c.area === areaSel;
      const bateNivel = nivelSel === "Todos" || c.nivel === nivelSel;
      let batePreco = true;
      if (precoSel === "ate200") batePreco = c.preco <= 200;
      if (precoSel === "acima200") batePreco = c.preco > 200;
      return bateTexto && bateArea && bateNivel && batePreco;
    });

    if (filtrados.length === 0) {
      container.innerHTML = `<p>Nenhum curso encontrado com os filtros selecionados.</p>`;
      return;
    }

    container.innerHTML = filtrados.map(curso => criarCardCursoHTML(curso)).join("");
  }

  inputBusca?.addEventListener("input", filtrar);
  [...radiosArea, ...radiosNivel, ...radiosPreco].forEach(r => r.addEventListener("change", filtrar));
  filtrar();
}

function criarCardCursoHTML(curso) {
  return `
    <article class="card">
      <div class="card-thumb">${curso.area}</div>
      <div class="card-body">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <span class="badge badge-primary">${curso.nivel}</span>
          <span class="badge badge-secondary">${curso.cargaHoraria}</span>
        </div>
        <h4>${curso.titulo}</h4>
        <p style="font-size:14px; flex:1;">${curso.resumo}</p>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
          <strong>R$ ${curso.preco}</strong>
          <a href="curso-detalhe.html?id=${curso.id}" class="btn btn-primary" style="padding:8px 16px; font-size:14px;">Ver curso</a>
        </div>
      </div>
    </article>
  `;
}

// 5. Página Individual do Curso
function renderizarDetalheCurso() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;
  const curso = CURSOS_EDUCAIF.find(c => c.id === id) || CURSOS_EDUCAIF[0];

  document.getElementById("curso-area").textContent = `EducaIF / ${curso.area}`;
  document.getElementById("curso-titulo").textContent = curso.titulo;
  document.getElementById("curso-resumo").textContent = curso.resumo;
  document.getElementById("curso-meta").textContent = `${curso.nivel} • ${curso.cargaHoraria} • ${curso.modulos.length} módulos • Certificado`;
  document.getElementById("curso-preco").textContent = `R$ ${curso.preco}`;
  document.getElementById("curso-instrutor").textContent = curso.instrutor;
  document.getElementById("curso-bio").textContent = curso.bioInstrutor;

  const listaModulos = document.getElementById("curso-modulos");
  listaModulos.innerHTML = curso.modulos.map((m, idx) => `
    <div class="module-item">
      <div class="module-header" onclick="this.nextElementSibling.hidden = !this.nextElementSibling.hidden">
        <span>${m.titulo}</span>
        <span>+</span>
      </div>
      <div class="module-content" ${idx > 0 ? "hidden" : ""}>
        ${m.aulas}
      </div>
    </div>
  `).join("");
}

function matricularCurso() {
  const box = document.getElementById("msg-matricula");
  if (box) {
    box.style.display = "block";
    box.textContent = "Matrícula iniciada com sucesso! Redirecionando para o acesso do aluno...";
  }
}

// 6. Simulação funcional de Cadastro e Login
function salvarCadastro(event, tipo) {
  event.preventDefault();
  const form = event.target;
  const nome = form.nome.value;
  const email = form.email.value;

  const usuarios = JSON.parse(localStorage.getItem("educaif_users") || "[]");
  usuarios.push({ nome, email, tipo });
  localStorage.setItem("educaif_users", JSON.stringify(usuarios));

  const alerta = document.getElementById("alerta-form");
  alerta.style.display = "block";
  alerta.textContent = `Cadastro de ${tipo} realizado com sucesso para ${nome}! Você já pode fazer login.`;
  form.reset();
}

function realizarLogin(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value;
  const perfil = document.getElementById("perfil-selecionado").value;
  const alerta = document.getElementById("alerta-login");
  alerta.style.display = "block";
  alerta.textContent = `Login efetuado como ${perfil} (${email}). Bem-vindo ao EducaIF!`;
}

function selecionarPerfilLogin(perfil) {
  document.getElementById("perfil-selecionado").value = perfil;
  document.getElementById("tab-aluno").className = perfil === "Aluno" ? "btn btn-secondary" : "btn btn-outline";
  document.getElementById("tab-instrutor").className = perfil === "Instrutor" ? "btn btn-secondary" : "btn btn-outline";
}
