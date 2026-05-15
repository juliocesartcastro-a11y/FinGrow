/* =========================================================
   FINGROW | LÓGICA GERAL DO SITE
   - Simulador da landing page
   - Login
   - Setup inicial
   - Dashboard personalizado
========================================================= */

/* =========================
   FUNÇÕES UTILITÁRIAS
========================= */

// Formata qualquer número como moeda brasileira
function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }
  
  // Lê os dados do localStorage de forma segura
  function lerDadosUsuario() {
    const dados = localStorage.getItem("fingrowUserData");
  
    if (!dados) {
      return null;
    }
  
    try {
      return JSON.parse(dados);
    } catch (erro) {
      return null;
    }
  }
  
  /*
    Calcula o patrimônio com juros compostos e aportes mensais.
    Fórmula:
    FV = PV * (1 + r)^n + PMT * [((1 + r)^n - 1) / r]
    onde:
    PV = valor inicial
    PMT = aporte mensal
    r = taxa mensal
    n = número de meses
  */
  function calcularPatrimonio(aporteMensal, anos, valorInicial = 0, taxaAnual = 0.10) {
    const meses = Number(anos) * 12;
    const aporte = Number(aporteMensal);
    const inicial = Number(valorInicial);
    const taxaMensal = taxaAnual / 12;
  
    if (meses <= 0) {
      return inicial;
    }
  
    // Caso a taxa seja zero, evita divisão por zero
    if (taxaMensal === 0) {
      return inicial + (aporte * meses);
    }
  
    const fatorCrescimento = Math.pow(1 + taxaMensal, meses);
    const futuroInicial = inicial * fatorCrescimento;
    const futuroAportes = aporte * ((fatorCrescimento - 1) / taxaMensal);
  
    return futuroInicial + futuroAportes;
  }
  
  // Calcula renda passiva estimada com base no patrimônio
  function calcularRendaPassiva(patrimonio) {
    const rendaAnual = Number(patrimonio) * 0.04;
    const rendaMensal = rendaAnual / 12;
  
    return {
      anual: rendaAnual,
      mensal: rendaMensal,
    };
  }
  
  /* =========================
     LANDING PAGE
  ========================= */
  
  function configurarSimuladorLanding() {
    const form = document.getElementById("simulatorForm");
  
    if (!form) return;
  
    form.addEventListener("submit", (event) => {
      event.preventDefault();
  
      const aporte = parseFloat(document.getElementById("aporte").value) || 0;
      const anos = parseInt(document.getElementById("anos").value, 10) || 0;
  
      const patrimonio = calcularPatrimonio(aporte, anos, 0, 0.10);
      const renda = calcularRendaPassiva(patrimonio);
  
      document.getElementById("patrimonio").textContent = formatarMoeda(patrimonio);
      document.getElementById("rendaAnual").textContent = formatarMoeda(renda.anual);
      document.getElementById("rendaMensal").textContent = formatarMoeda(renda.mensal);
    });
  }
  
  /* =========================
     LOGIN
  ========================= */
  
  function configurarLogin() {
    const loginForm = document.getElementById("loginForm");
    const createAccount = document.getElementById("createAccount");
  
    if (loginForm) {
      loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
  
        // Em um projeto real, aqui entrariam validações e autenticação.
        // Neste MVP, o usuário segue para o setup inicial.
        window.location.href = "setup.html";
      });
    }
  
    if (createAccount) {
      createAccount.addEventListener("click", () => {
        window.location.href = "setup.html";
      });
    }
  }
  
  /* =========================
     SETUP INICIAL
  ========================= */
  
  function atualizarResumoSetup() {
    const salario = parseFloat(document.getElementById("salario")?.value) || 0;
    const rendaExtra = parseFloat(document.getElementById("rendaExtra")?.value) || 0;
    const gastos = parseFloat(document.getElementById("gastos")?.value) || 0;
  
    const totalRenda = salario + rendaExtra;
    const saldoDisponivel = totalRenda - gastos;
    const economiaPossivel = Math.max(saldoDisponivel, 0);
  
    const totalRendaEl = document.getElementById("totalRenda");
    const saldoDisponivelEl = document.getElementById("saldoDisponivel");
    const economiaPossivelEl = document.getElementById("economiaPossivel");
  
    if (totalRendaEl) totalRendaEl.textContent = formatarMoeda(totalRenda);
    if (saldoDisponivelEl) saldoDisponivelEl.textContent = formatarMoeda(saldoDisponivel);
    if (economiaPossivelEl) economiaPossivelEl.textContent = formatarMoeda(economiaPossivel);
  
    const campos = [
      "nome",
      "salario",
      "rendaExtra",
      "gastos",
      "investido",
      "meta",
      "perfil",
    ];
  
    const preenchidos = campos.filter((id) => {
      const campo = document.getElementById(id);
      if (!campo) return false;
      return String(campo.value).trim() !== "";
    }).length;
  
    const progresso = Math.round((preenchidos / campos.length) * 100);
  
    const barra = document.getElementById("setupProgressBar");
    const texto = document.getElementById("progressText");
  
    if (barra) barra.style.width = `${progresso}%`;
    if (texto) texto.textContent = `${progresso}%`;
  }
  
  function salvarSetup(event) {
    event.preventDefault();
  
    const dados = {
      nome: document.getElementById("nome").value.trim(),
      salario: parseFloat(document.getElementById("salario").value) || 0,
      rendaExtra: parseFloat(document.getElementById("rendaExtra").value) || 0,
      gastos: parseFloat(document.getElementById("gastos").value) || 0,
      investido: parseFloat(document.getElementById("investido").value) || 0,
      meta: parseFloat(document.getElementById("meta").value) || 0,
      perfil: document.getElementById("perfil").value,
    };
  
    localStorage.setItem("fingrowUserData", JSON.stringify(dados));
  
    // Pequena transição para a mudança de tela ficar mais suave
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 250);
  }
  
  function limparSetup() {
    const form = document.getElementById("setupForm");
  
    if (form) {
      form.reset();
      atualizarResumoSetup();
    }
  }
  
  function configurarSetup() {
    const setupForm = document.getElementById("setupForm");
  
    if (!setupForm) return;
  
    const campos = [
      "nome",
      "salario",
      "rendaExtra",
      "gastos",
      "investido",
      "meta",
      "perfil",
    ];
  
    campos.forEach((id) => {
      const campo = document.getElementById(id);
  
      if (campo) {
        campo.addEventListener("input", atualizarResumoSetup);
        campo.addEventListener("change", atualizarResumoSetup);
      }
    });
  
    setupForm.addEventListener("submit", salvarSetup);
  
    const botaoLimpar = document.getElementById("limparDados");
    if (botaoLimpar) {
      botaoLimpar.addEventListener("click", limparSetup);
    }
  
    atualizarResumoSetup();
  }
  
  /* =========================
     DASHBOARD
  ========================= */
  
  function obterMensagemPerfil(perfil) {
    if (perfil === "conservador") {
      return "Seu foco é estabilidade. Crescer com segurança é um ótimo caminho.";
    }
  
    if (perfil === "moderado") {
      return "Você equilibra segurança e crescimento. Constância vai te levar longe.";
    }
  
    if (perfil === "agressivo") {
      return "Você busca aceleração. Disciplina e visão de longo prazo serão suas aliadas.";
    }
  
    return "Configure seu perfil para receber mensagens personalizadas.";
  }
  
  function preencherDashboard() {
    const dados = lerDadosUsuario();
  
    // Se não houver dados salvos, mostramos valores neutros e incentivamos o setup.
    if (!dados) {
      document.getElementById("welcomeTitle").textContent = "Bem-vindo ao seu dashboard";
      document.getElementById("welcomeSubtitle").textContent = "Antes de usar tudo, configure seus dados financeiros.";
      document.getElementById("nomeUsuario").textContent = "Usuário";
      document.getElementById("perfilUsuario").textContent = "Perfil não configurado.";
      document.getElementById("resumoUsuario").textContent = "Clique em 'Editar dados' para personalizar sua experiência.";
  
      document.getElementById("saldoCard").textContent = formatarMoeda(0);
      document.getElementById("gastosCard").textContent = formatarMoeda(0);
      document.getElementById("economiaCard").textContent = formatarMoeda(0);
      document.getElementById("investimentosCard").textContent = formatarMoeda(0);
      document.getElementById("metaCard").textContent = formatarMoeda(0);
      document.getElementById("progressoMeta").textContent = "0%";
      document.getElementById("motivationMessage").textContent = "Configure seus dados para ver sua motivação personalizada.";
      document.getElementById("goalProgress").style.width = "0%";
  
      return;
    }
  
    const nome = dados.nome || "Usuário";
    const salario = Number(dados.salario) || 0;
    const rendaExtra = Number(dados.rendaExtra) || 0;
    const gastos = Number(dados.gastos) || 0;
    const investido = Number(dados.investido) || 0;
    const meta = Number(dados.meta) || 0;
    const perfil = dados.perfil || "";
  
    const rendaTotal = salario + rendaExtra;
    const saldo = rendaTotal - gastos;
    const economia = Math.max(saldo, 0);
  
    const progressoMeta = meta > 0 ? Math.min((investido / meta) * 100, 100) : 0;
  
    document.getElementById("welcomeTitle").textContent = `Bem-vindo, ${nome}`;
    document.getElementById("welcomeSubtitle").textContent = "Seu painel está pronto para acompanhar sua jornada.";
    document.getElementById("nomeUsuario").textContent = nome;
    document.getElementById("perfilUsuario").textContent = `Perfil ${perfil || "não definido"}`;
    document.getElementById("resumoUsuario").textContent = obterMensagemPerfil(perfil);
  
    document.getElementById("saldoCard").textContent = formatarMoeda(saldo);
    document.getElementById("saldoCardInfo").textContent = `Renda total: ${formatarMoeda(rendaTotal)}`;
  
    document.getElementById("gastosCard").textContent = formatarMoeda(gastos);
    document.getElementById("economiaCard").textContent = formatarMoeda(economia);
    document.getElementById("investimentosCard").textContent = formatarMoeda(investido);
    document.getElementById("metaCard").textContent = formatarMoeda(meta);
    document.getElementById("progressoMeta").textContent = `${Math.round(progressoMeta)}%`;
    document.getElementById("goalProgress").style.width = `${progressoMeta}%`;
  
    const mensagem = document.getElementById("motivationMessage");
    if (mensagem) {
      if (saldo > 0) {
        mensagem.textContent = "Você tem margem para investir. Constância agora vira liberdade depois.";
      } else {
        mensagem.textContent = "Seu saldo está apertado. Pequenos ajustes podem abrir espaço para investir.";
      }
    }
  
    const aporteSugerido = document.getElementById("aporteDash");
    if (aporteSugerido) {
      aporteSugerido.value = economia > 0 ? economia.toFixed(2) : "0";
    }
  }
  
  function configurarSimuladorDashboard() {
    const form = document.getElementById("simulatorFormDashboard");
  
    if (!form) return;
  
    form.addEventListener("submit", (event) => {
      event.preventDefault();
  
      const dados = lerDadosUsuario() || {};
      const aporte = parseFloat(document.getElementById("aporteDash").value) || 0;
      const anos = parseInt(document.getElementById("anosDash").value, 10) || 0;
      const valorInicial = parseFloat(dados.investido) || 0;
  
      const patrimonio = calcularPatrimonio(aporte, anos, valorInicial, 0.10);
      const renda = calcularRendaPassiva(patrimonio);
  
      document.getElementById("patrimonioDash").textContent = formatarMoeda(patrimonio);
      document.getElementById("rendaAnualDash").textContent = formatarMoeda(renda.anual);
      document.getElementById("rendaMensalDash").textContent = formatarMoeda(renda.mensal);
    });
  }
  
  function configurarSidebarMobile() {
    const sidebar = document.getElementById("sidebar");
    const toggle = document.getElementById("sidebarToggle");
  
    if (!sidebar || !toggle) return;
  
    toggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  
    // Fecha o menu lateral ao clicar em qualquer link, útil no mobile
    sidebar.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        sidebar.classList.remove("open");
      });
    });
  }
  
  /* =========================
     INICIALIZAÇÃO GERAL
  ========================= */
  
  document.addEventListener("DOMContentLoaded", () => {
    configurarSimuladorLanding();
    configurarLogin();
    configurarSetup();
    preencherDashboard();
    configurarSimuladorDashboard();
    configurarSidebarMobile();
  });