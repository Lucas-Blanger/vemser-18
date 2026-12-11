const raiz = document.documentElement;

// Tamanho da fonte (A+ / A-), em porcentagem do tamanho padrão
let tamanhoFonte = 100;

document.getElementById("btn-aumentar-fonte")?.addEventListener("click", () => {
  if (tamanhoFonte < 140) tamanhoFonte += 10;
  raiz.style.fontSize = `${tamanhoFonte}%`;
});

document.getElementById("btn-diminuir-fonte")?.addEventListener("click", () => {
  if (tamanhoFonte > 80) tamanhoFonte -= 10;
  raiz.style.fontSize = `${tamanhoFonte}%`;
});

// Alto contraste
const btnAltoContraste = document.getElementById("btn-alto-contraste");

btnAltoContraste?.addEventListener("click", () => {
  const ativo = raiz.classList.toggle("alto-contraste");
  btnAltoContraste.setAttribute("aria-pressed", String(ativo));
});

// Filtro da imagem do banner (página inicial)
const btnFiltro = document.getElementById("btn-filtro-imagem");
const imagemBanner = document.getElementById("imagem-banner");
const textoFiltro = document.getElementById("filtro-atual");

btnFiltro?.addEventListener("click", () => {
  const ativo = btnFiltro.getAttribute("aria-pressed") !== "true";
  if (imagemBanner) imagemBanner.style.filter = ativo ? "grayscale(100%)" : "none";
  btnFiltro.setAttribute("aria-pressed", String(ativo));
  if (textoFiltro)
    textoFiltro.textContent = `Filtro atual: ${ativo ? "preto e branco" : "original"}`;
});

// Ano atual no rodapé
const anoAtual = document.getElementById("ano-atual");
if (anoAtual) anoAtual.textContent = new Date().getFullYear();

// Formulário de contato (a validação é feita pelo HTML5:
// required, type, pattern, minlength)
const formContato = document.getElementById("form-contato");
const areaFormulario = document.getElementById("area-formulario");
const blocoSucesso = document.getElementById("sucesso");

formContato?.addEventListener("submit", (ev) => {
  ev.preventDefault(); // simulação: nenhum dado é enviado
  formContato.reset();
  if (areaFormulario) areaFormulario.hidden = true;
  if (blocoSucesso) {
    blocoSucesso.hidden = false;
    blocoSucesso.focus();
  }
});
