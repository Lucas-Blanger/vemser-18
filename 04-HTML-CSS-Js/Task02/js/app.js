"use strict";

// 1. CONFIGURAÇÕES E ESTADO DA APLICAÇÃO
const WHATSAPP_NUMERO = "5548999999999";
// Novo endpoint oficial público do NASA APOD (science.nasa.gov — sem necessidade de api_key)
const NASA_APOD_BASE_URL = "https://science.nasa.gov/wp-json/wp/v2/apod-basic";
let paginaNasa = 1;

const PRECOS_SIMULADOS = [129.9, 139.9, 149.9, 159.9, 169.9, 134.9];

// Acervo curatorial para exibição imediata e fallback caso a DEMO_KEY da NASA atinja limite
const ACERVO_FALLBACK = [
  {
    id: "fallback-1",
    title: "Cosmic Cliffs in the Carina Nebula",
    date: "2022-07-12",
    url: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=65&fm=webp",
    preco: 129.9,
  },
  {
    id: "fallback-2",
    title: "Pillars of Creation (Eagle Nebula)",
    date: "2022-10-19",
    url: "https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=600&q=65&fm=webp",
    preco: 149.9,
  },
  {
    id: "fallback-3",
    title: "Andromeda Galaxy (M31)",
    date: "2023-09-14",
    url: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=600&q=65&fm=webp",
    preco: 139.9,
  },
  {
    id: "fallback-4",
    title: "The Great Orion Nebula (M42)",
    date: "2024-02-05",
    url: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=600&q=65&fm=webp",
    preco: 129.9,
  },
  {
    id: "fallback-5",
    title: "Deep Space Starfield & Milky Way",
    date: "2023-11-22",
    url: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=600&q=65&fm=webp",
    preco: 159.9,
  },
  {
    id: "fallback-6",
    title: "Spiral Galaxy & Cosmic Dust",
    date: "2024-05-18",
    url: "https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=600&q=65&fm=webp",
    preco: 169.9,
  },
];

let quadrosAtuais = [...ACERVO_FALLBACK];
let filtroAtual = "todos";
let escalaFonte = 100;

// SELETORES DO DOM
const htmlEl = document.documentElement;
const statusAcessibilidadeEl = document.getElementById("status-acessibilidade");
const btnFontDecrease = document.getElementById("btn-font-decrease");
const btnFontIncrease = document.getElementById("btn-font-increase");
const btnContraste = document.getElementById("btn-contraste");

const btnMenu = document.getElementById("btn-menu");
const menuLista = document.getElementById("menu-lista");

const gridEl = document.getElementById("quadros-grid");
const nasaStatusEl = document.getElementById("nasa-status-text");
const statusVitrineEl = document.getElementById("status-vitrine");
const botoesFiltro = document.querySelectorAll(".btn-filtro");
const btnCarregarNasa = document.getElementById("btn-carregar-nasa");

const formEncomenda = document.getElementById("form-encomenda");
const selectQuadroEl = document.getElementById("quadro-escolhido");
const inputCep = document.getElementById("cep");
const btnBuscarCep = document.getElementById("btn-buscar-cep");
const statusCep = document.getElementById("status-cep");
const inputTelefone = document.getElementById("telefone");
const freteResultadoEl = document.getElementById("frete-resultado");
const feedbackFormulario = document.getElementById("feedback-formulario");

// UTILITÁRIOS DE FORMATAÇÃO E WHATSAPP
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function formatarDataBr(dataIso) {
  if (!dataIso || !/^\d{4}-\d{2}-\d{2}$/.test(dataIso)) return dataIso || "N/D";
  const [ano, mes, dia] = dataIso.split("-");
  return `${dia}/${mes}/${ano}`;
}

function escaparHtml(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

function criarLinkWhatsAppQuadro(titulo, data) {
  const mensagem = `Olá! Quero encomendar o quadro da foto ${titulo} (Data: ${data}).`;
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

// RENDERIZAÇÃO DA VITRINE E SELECT
function filtrarQuadros() {
  if (filtroAtual === "essencial") {
    return quadrosAtuais.filter((q) => q.preco <= 140);
  }
  if (filtroAtual === "premium") {
    return quadrosAtuais.filter((q) => q.preco > 140);
  }
  return quadrosAtuais;
}

function renderizarVitrine() {
  const filtrados = filtrarQuadros();
  gridEl.innerHTML = "";

  if (filtrados.length === 0) {
    gridEl.innerHTML =
      "<p>Nenhum quadro encontrado para este filtro. Tente outro filtro ou carregue novas fotos da NASA.</p>";
    statusVitrineEl.textContent = "Nenhum quadro exibido neste filtro.";
    return;
  }

  filtrados.forEach((quadro, indice) => {
    const tituloSeguro = escaparHtml(quadro.title);
    const dataFormatada = formatarDataBr(quadro.date);
    const precoFormatado = formatarPreco(quadro.preco);
    const tagColecao =
      quadro.preco > 140 ? "Edição Premium" : "Coleção Essencial";
    const whatsappUrl = criarLinkWhatsAppQuadro(quadro.title, dataFormatada);

    const altSeguro = quadro.alt
      ? escaparHtml(quadro.alt)
      : `Fotografia astronômica da NASA: ${tituloSeguro}`;

    const article = document.createElement("article");
    article.className = "card-quadro";

    article.innerHTML = `
      <div class="card-imagem-wrap">
        <img
          src="${quadro.url}"
          alt="${altSeguro}"
          width="600"
          height="450"
          loading="lazy"
          decoding="async"
          fetchpriority="low"
        />
        <span class="card-tag-colecao">${tagColecao}</span>
      </div>
      <div class="card-corpo">
        <span class="card-data">Captura NASA: ${dataFormatada}</span>
        <h3>${tituloSeguro}</h3>
        <div class="card-preco-linha">
          <span class="card-preco">${precoFormatado}</span>
          <span class="card-detalhe">Fine Art • Moldura inclusa</span>
        </div>
        <div class="card-acoes">
          <a
            href="${whatsappUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-whatsapp"
            aria-label="Encomendar no WhatsApp o quadro ${tituloSeguro} (abre em nova aba)"
          >
            Encomendar no WhatsApp
          </a>
          <button
            type="button"
            class="btn-selecionar-quadro"
            data-id="${quadro.id}"
          >
            Calcular frete com este quadro
          </button>
        </div>
      </div>
    `;

    // Fallback de imagem caso alguma URL externa da NASA falhe ao carregar
    const imgEl = article.querySelector("img");
    imgEl.addEventListener(
      "error",
      () => {
        imgEl.src = ACERVO_FALLBACK[indice % ACERVO_FALLBACK.length].url;
      },
      { once: true }
    );

    gridEl.appendChild(article);
  });

  statusVitrineEl.textContent = `Exibindo ${filtrados.length} quadros astronômicos na vitrine.`;
  atualizarSelectQuadros();
}

function atualizarSelectQuadros() {
  const valorSelecionado = selectQuadroEl.value;
  selectQuadroEl.innerHTML =
    '<option value="">Selecione um quadro da galeria...</option>';

  quadrosAtuais.forEach((quadro) => {
    const option = document.createElement("option");
    option.value = quadro.id;
    option.textContent = `${quadro.title} (${formatarDataBr(quadro.date)}) — ${formatarPreco(quadro.preco)}`;
    selectQuadroEl.appendChild(option);
  });

  if (
    valorSelecionado &&
    quadrosAtuais.some((q) => q.id === valorSelecionado)
  ) {
    selectQuadroEl.value = valorSelecionado;
  }
}

// CONSUMO DE APIS PÚBLICAS (ASSÍNCRONO)

// API 1: NASA APOD (Novo endpoint oficial REST em science.nasa.gov)
async function carregarFotosNasaApod(avancarPagina = false) {
  if (avancarPagina) {
    paginaNasa = paginaNasa >= 10 ? 1 : paginaNasa + 1;
  }

  btnCarregarNasa.disabled = true;
  btnCarregarNasa.textContent = "Buscando na NASA...";
  nasaStatusEl.textContent =
    "Consultando fotografias astronômicas oficiais na API NASA APOD...";

  try {
    const url = `${NASA_APOD_BASE_URL}?per_page=9&page=${paginaNasa}`;
    const resposta = await fetch(url);
    if (!resposta.ok) {
      throw new Error(`HTTP ${resposta.status}`);
    }

    const dados = await resposta.json();
    const ehUrlImagem = (u) =>
      typeof u === "string" && /\.(jpe?g|png|webp|gif)(\?|$)/i.test(u);

    const imagens = Array.isArray(dados)
      ? dados
          .map((item) => ({
            ...item,
            imagemReal: item.hdurl || (ehUrlImagem(item.url) ? item.url : ""),
          }))
          .filter((item) => item.media_type === "image" && item.imagemReal)
          .slice(0, 6)
      : [];

    if (imagens.length === 0) {
      throw new Error("Nenhuma imagem retornada pela API NASA APOD.");
    }

    quadrosAtuais = imagens.map((item, indice) => ({
      id: `nasa-${item.post_id || item.date}-${indice}`,
      title: item.title || "Captura Astronômica NASA",
      date: item.date || "",
      url: item.imagemReal,
      alt: item.alt || "",
      preco: PRECOS_SIMULADOS[indice % PRECOS_SIMULADOS.length],
    }));

    renderizarVitrine();
    nasaStatusEl.textContent = `Exibindo ${quadrosAtuais.length} fotografias reais carregadas ao vivo da API NASA APOD (página ${paginaNasa}).`;
  } catch (erro) {
    console.warn("Fallback NASA APOD ativado:", erro.message);
    quadrosAtuais = [...ACERVO_FALLBACK];
    renderizarVitrine();
    nasaStatusEl.textContent =
      "Exibindo seleção curatorial em alta resolução (modo offline ou indisponibilidade temporária da API NASA APOD).";
  } finally {
    btnCarregarNasa.disabled = false;
    btnCarregarNasa.textContent = "↻ Novas Fotos NASA (API)";
  }
}

// API 2: ViaCEP para autocompletar endereço e simular frete a partir de Florianópolis
function calcularEstimativaFrete(uf, cidade) {
  const ufUpper = (uf || "").toUpperCase();
  const ehFloripa =
    ufUpper === "SC" &&
    (cidade || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .includes("florianopolis");

  if (ehFloripa) {
    return "Frete local Florianópolis: R$ 14,90 • Prazo: 1 a 2 dias úteis (ou retirada grátis no ateliê).";
  }
  if (["SC", "PR", "RS"].includes(ufUpper)) {
    return "Frete Região Sul: R$ 22,90 • Prazo estimado: 3 a 5 dias úteis.";
  }
  if (["SP", "RJ", "MG", "ES"].includes(ufUpper)) {
    return "Frete Região Sudeste: R$ 26,90 • Prazo estimado: 4 a 6 dias úteis.";
  }
  return "Frete Nacional: R$ 34,90 • Prazo estimado: 6 a 9 dias úteis.";
}

async function consultarCep(cepLimpo) {
  if (cepLimpo.length !== 8) {
    definirErroCampo(inputCep, "Digite um CEP válido com 8 números.");
    freteResultadoEl.hidden = true;
    return;
  }

  statusCep.textContent = "Buscando endereço no ViaCEP...";
  limparErroCampo(inputCep);

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
    if (!resposta.ok) throw new Error("Erro de rede ao consultar ViaCEP.");

    const dados = await resposta.json();

    if (dados.erro) {
      definirErroCampo(inputCep, "CEP não encontrado. Verifique os números.");
      freteResultadoEl.hidden = true;
      return;
    }

    const inputLogradouro = document.getElementById("logradouro");
    const inputBairro = document.getElementById("bairro");
    const inputCidade = document.getElementById("cidade");
    const inputNumero = document.getElementById("numero");

    inputLogradouro.value = dados.logradouro || "";
    inputBairro.value = dados.bairro || "";
    inputCidade.value = `${dados.localidade}/${dados.uf}`;

    [inputLogradouro, inputBairro, inputCidade].forEach((el) =>
      limparErroCampo(el),
    );

    freteResultadoEl.textContent = calcularEstimativaFrete(
      dados.uf,
      dados.localidade,
    );
    freteResultadoEl.hidden = false;

    statusCep.textContent = `Endereço localizado: ${dados.localidade} - ${dados.uf}.`;
    inputNumero.focus();
  } catch (erro) {
    console.error("Erro ViaCEP:", erro);
    definirErroCampo(
      inputCep,
      "Não foi possível consultar o ViaCEP agora. Você pode preencher manualmente.",
    );
    statusCep.textContent = "";
  }
}

// MÁSCARAS E VALIDAÇÃO ACESSÍVEL
function aplicarMascaraCep(valor) {
  return valor
    .replace(/\D/g, "")
    .replace(/^(\d{5})(\d)/, "$1-$2")
    .slice(0, 9);
}

function aplicarMascaraTelefone(valor) {
  return valor
    .replace(/\D/g, "")
    .replace(/^(\d{2})(\d)/g, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2")
    .slice(0, 15);
}

function definirErroCampo(elemento, mensagem) {
  elemento.setAttribute("aria-invalid", "true");
  const spanErro = document.getElementById(`erro-${elemento.id}`);
  if (spanErro) spanErro.textContent = mensagem;
}

function limparErroCampo(elemento) {
  elemento.removeAttribute("aria-invalid");
  const spanErro = document.getElementById(`erro-${elemento.id}`);
  if (spanErro) spanErro.textContent = "";
}

function validarFormulario() {
  let valido = true;
  let primeiroCampoInvalido = null;

  const campos = [
    { id: "nome", msg: "Informe seu nome completo (mínimo 3 caracteres)." },
    { id: "telefone", msg: "Informe seu WhatsApp com DDD." },
    { id: "quadro-escolhido", msg: "Selecione o quadro desejado." },
    { id: "moldura", msg: "Selecione o acabamento da moldura." },
    { id: "cep", msg: "Informe um CEP válido com 8 dígitos." },
    { id: "logradouro", msg: "Informe a rua ou avenida." },
    { id: "numero", msg: "Informe o número do endereço." },
    { id: "bairro", msg: "Informe o bairro." },
    { id: "cidade", msg: "Informe a cidade e UF." },
  ];

  campos.forEach(({ id, msg }) => {
    const campo = document.getElementById(id);
    const valorLimpo = campo.value.trim();

    let campoValido = campo.checkValidity() && valorLimpo.length > 0;
    if (id === "cep" && valorLimpo.replace(/\D/g, "").length !== 8) {
      campoValido = false;
    }
    if (id === "telefone" && valorLimpo.replace(/\D/g, "").length < 10) {
      campoValido = false;
    }

    if (!campoValido) {
      definirErroCampo(campo, msg);
      valido = false;
      if (!primeiroCampoInvalido) primeiroCampoInvalido = campo;
    } else {
      limparErroCampo(campo);
    }
  });

  if (primeiroCampoInvalido) {
    primeiroCampoInvalido.focus();
  }

  return valido;
}

// ACESSIBILIDADE: ZOOM A+/A-, ALTO CONTRASTE E LIBRAS
function aplicarEscalaFonte(novaEscala, anunciar = true) {
  escalaFonte = Math.min(130, Math.max(85, novaEscala));
  htmlEl.style.fontSize = `${escalaFonte}%`;

  try {
    localStorage.setItem("astroquadros_fonte", String(escalaFonte));
  } catch (e) {
    // Ignora caso localStorage esteja indisponível
  }

  if (anunciar) {
    statusAcessibilidadeEl.textContent = `Tamanho da fonte ajustado para ${escalaFonte}%.`;
  }
}

function aplicarAltoContraste(ativo, anunciar = true) {
  htmlEl.classList.toggle("alto-contraste", ativo);
  btnContraste.setAttribute("aria-pressed", String(ativo));

  try {
    localStorage.setItem("astroquadros_contraste", ativo ? "1" : "0");
  } catch (e) {
    // Ignora caso localStorage esteja indisponível
  }

  if (anunciar) {
    statusAcessibilidadeEl.textContent = ativo
      ? "Modo alto contraste ativado."
      : "Modo alto contraste desativado.";
  }
}

function restaurarPreferenciasAcessibilidade() {
  try {
    const fonteSalva = Number(localStorage.getItem("astroquadros_fonte"));
    if (fonteSalva >= 85 && fonteSalva <= 130) {
      aplicarEscalaFonte(fonteSalva, false);
    }

    if (localStorage.getItem("astroquadros_contraste") === "1") {
      aplicarAltoContraste(true, false);
    }
  } catch (e) {
    // Ignora caso localStorage esteja indisponível
  }
}

// EVENT LISTENERS
btnFontDecrease.addEventListener("click", () =>
  aplicarEscalaFonte(escalaFonte - 10),
);
btnFontIncrease.addEventListener("click", () =>
  aplicarEscalaFonte(escalaFonte + 10),
);

btnContraste.addEventListener("click", () => {
  const proximoEstado = !htmlEl.classList.contains("alto-contraste");
  aplicarAltoContraste(proximoEstado);
});

// Menu mobile acessível
btnMenu.addEventListener("click", () => {
  const estaAberto = menuLista.classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", String(estaAberto));
  btnMenu.setAttribute(
    "aria-label",
    estaAberto ? "Fechar menu de navegação" : "Abrir menu de navegação",
  );
});

menuLista.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (menuLista.classList.contains("aberto")) {
      menuLista.classList.remove("aberto");
      btnMenu.setAttribute("aria-expanded", "false");
    }
  });
});

// Filtros da vitrine
botoesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    botoesFiltro.forEach((b) => {
      b.classList.remove("ativo");
      b.setAttribute("aria-pressed", "false");
    });

    btn.classList.add("ativo");
    btn.setAttribute("aria-pressed", "true");
    filtroAtual = btn.dataset.filtro;
    renderizarVitrine();
  });
});

// Carregar novas fotos da API NASA APOD (avançando paginação)
btnCarregarNasa.addEventListener("click", () => carregarFotosNasaApod(true));

// Delegação de clique para selecionar quadro no formulário de frete
gridEl.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".btn-selecionar-quadro");
  if (!botao) return;

  selectQuadroEl.value = botao.dataset.id;
  limparErroCampo(selectQuadroEl);

  document.getElementById("entrega").scrollIntoView({ behavior: "smooth" });
  inputCep.focus({ preventScroll: true });
});

// Máscara e disparo do ViaCEP
inputCep.addEventListener("input", (evento) => {
  evento.target.value = aplicarMascaraCep(evento.target.value);
  const cepLimpo = evento.target.value.replace(/\D/g, "");
  if (cepLimpo.length === 8) {
    consultarCep(cepLimpo);
  }
});

btnBuscarCep.addEventListener("click", () => {
  const cepLimpo = inputCep.value.replace(/\D/g, "");
  consultarCep(cepLimpo);
});

// Máscara de telefone
inputTelefone.addEventListener("input", (evento) => {
  evento.target.value = aplicarMascaraTelefone(evento.target.value);
});

// Envio do formulário de encomenda
formEncomenda.addEventListener("submit", (evento) => {
  evento.preventDefault();
  feedbackFormulario.hidden = true;

  if (!validarFormulario()) return;

  const dados = new FormData(formEncomenda);
  const quadroObj = quadrosAtuais.find((q) => q.id === dados.get("quadro"));
  const tituloQuadro = quadroObj ? quadroObj.title : "Quadro Astronômico";
  const dataQuadro = quadroObj ? formatarDataBr(quadroObj.date) : "";

  const mensagemCompleta = `Olá! Quero encomendar o quadro da foto ${tituloQuadro} (Data: ${dataQuadro}). Moldura: ${dados.get("moldura")}. Nome: ${dados.get("nome")}. Endereço de entrega: ${dados.get("logradouro")}, ${dados.get("numero")} - ${dados.get("bairro")}, ${dados.get("cidade")} (CEP ${dados.get("cep")}).`;
  const urlWhatsapp = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagemCompleta)}`;

  feedbackFormulario.innerHTML = `
    <p>Resumo pronto, ${escaparHtml(String(dados.get("nome")))}! Seu pedido do quadro <strong>${escaparHtml(tituloQuadro)}</strong> (${escaparHtml(String(dados.get("moldura")))}) para ${escaparHtml(String(dados.get("cidade")))} foi montado.</p>
    <a href="${urlWhatsapp}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp">
      Finalizar Encomenda no WhatsApp
    </a>
  `;
  feedbackFormulario.hidden = false;
  feedbackFormulario.focus();
});

// INICIALIZAÇÃO
document.getElementById("ano-atual").textContent = new Date().getFullYear();
restaurarPreferenciasAcessibilidade();
renderizarVitrine();

// Widget VLibras (API de Libras) carregado sob demanda na primeira interação
let vlibrasCarregado = false;
function carregarVLibras() {
  if (vlibrasCarregado) return;
  vlibrasCarregado = true;

  const script = document.createElement("script");
  script.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
  script.async = true;
  script.onload = () => {
    try {
      new window.VLibras.Widget("https://vlibras.gov.br/app");
      if (typeof window.onload === "function") window.onload();
    } catch (e) {
      console.warn("VLibras indisponível:", e);
    }
  };
  document.body.appendChild(script);
}

// Carrega a API NASA APOD e o VLibras na primeira interação do usuário
// (evita travar a thread principal com imagens de 7MB+ da NASA durante o carregamento inicial)
let recursosExtrasIniciados = false;
function iniciarRecursosExtras() {
  if (recursosExtrasIniciados) return;
  recursosExtrasIniciados = true;

  ["scroll", "pointerdown", "keydown", "touchstart"].forEach((ev) => {
    window.removeEventListener(ev, iniciarRecursosExtras);
  });

  carregarFotosNasaApod();
  carregarVLibras();
}

["scroll", "pointerdown", "keydown", "touchstart"].forEach((ev) => {
  window.addEventListener(ev, iniciarRecursosExtras, { passive: true });
});
