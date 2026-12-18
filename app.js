(function () {
  const estante = document.getElementById("estante");
  const modal = document.getElementById("modal");
  const fecharBtn = document.getElementById("fechar");
  const chips = document.querySelectorAll(".chip");

  function criarLombada(item) {
    const btn = document.createElement("button");
    btn.className = "lombada " + item.altura;
    btn.style.background = item.cor;
    btn.style.color = item.texto;
    btn.setAttribute("aria-label", item.titulo);

    const span = document.createElement("span");
    span.textContent = item.titulo;
    btn.appendChild(span);

    btn.addEventListener("click", () => abrirModal(item));
    return btn;
  }

  function renderizar(filtro) {
    estante.innerHTML = "";
    const prateleiras = PRATELEIRAS.filter(p => filtro === "todas" || p.id === filtro);

    prateleiras.forEach(p => {
      const itens = ESTANTE.filter(i => i.categoria === p.id);
      if (!itens.length) return;

      const secao = document.createElement("section");
      secao.className = "prateleira";

      const titulo = document.createElement("h2");
      titulo.textContent = p.nome;
      secao.appendChild(titulo);

      const linha = document.createElement("div");
      linha.className = "linha";
      itens.forEach(item => linha.appendChild(criarLombada(item)));
      secao.appendChild(linha);

      const tabua = document.createElement("div");
      tabua.className = "tabua";
      secao.appendChild(tabua);

      estante.appendChild(secao);
    });
  }

  function abrirModal(item) {
    document.getElementById("modal-tipo").textContent = item.tipo;
    document.getElementById("modal-titulo").textContent = item.titulo;
    document.getElementById("modal-nota").textContent = item.nota;
    modal.hidden = false;
    fecharBtn.focus();
  }

  function fecharModal() {
    modal.hidden = true;
  }

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("ativo"));
      chip.classList.add("ativo");
      renderizar(chip.dataset.filtro);
    });
  });

  fecharBtn.addEventListener("click", fecharModal);
  modal.addEventListener("click", e => { if (e.target === modal) fecharModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") fecharModal(); });

  renderizar("todas");
})();
