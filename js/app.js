// ===== Tema claro/escuro =====
const btnTema = document.getElementById("btn-tema");
function aplicarTema(tema) {
  document.documentElement.dataset.theme = tema;
  btnTema.textContent = tema === "dark" ? "☀️" : "🌙";
  localStorage.setItem("site-tema", tema);
}
aplicarTema(localStorage.getItem("site-tema") || "dark");
btnTema.addEventListener("click", () => {
  aplicarTema(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

// ===== Ano atual no rodapé =====
document.getElementById("ano").textContent = new Date().getFullYear();

// ===== Animação suave ao rolar =====
const observador = new IntersectionObserver(entradas => {
  for (const entrada of entradas) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    }
  }
}, { threshold: 0.12 });
document.querySelectorAll(".revelar").forEach(el => observador.observe(el));

// ===== Terminal digitando no início =====
(function terminal() {
  const alvo = document.getElementById("terminal-digitando");
  const saida = document.getElementById("terminal-saida");
  if (!alvo || !saida) return;
  const comando = "./apresentacao.sh";
  const linhas = [
    "Desenvolvedor web de Abreu e Lima/PE",
    "IFPE · DAGAI · Linux · Neovim",
    "24 projetos · 178 contribuições no ano",
    "status: aberto a oportunidades ✓",
  ];
  const semAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function mostrarLinhas() {
    linhas.forEach((texto, i) => {
      const div = document.createElement("div");
      div.textContent = texto;
      saida.appendChild(div);
      setTimeout(() => div.classList.add("mostrar"), semAnimacao ? 0 : 260 * (i + 1));
    });
  }
  if (semAnimacao) { alvo.textContent = comando; mostrarLinhas(); return; }
  let i = 0;
  const digitar = setInterval(() => {
    alvo.textContent = comando.slice(0, ++i);
    if (i >= comando.length) { clearInterval(digitar); setTimeout(mostrarLinhas, 350); }
  }, 75);
})();

// ===== Números contando =====
(function contarNumeros() {
  const numeros = document.querySelectorAll("[data-contar]");
  const semAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const obs = new IntersectionObserver(entradas => {
    for (const entrada of entradas) {
      if (!entrada.isIntersecting) continue;
      obs.unobserve(entrada.target);
      const fim = Number(entrada.target.dataset.contar);
      if (semAnimacao) { entrada.target.textContent = fim; continue; }
      const inicio = performance.now(), duracao = 1300;
      (function passo(agora) {
        const p = Math.min((agora - inicio) / duracao, 1);
        entrada.target.textContent = Math.round(fim * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(passo);
      })(inicio);
    }
  }, { threshold: 0.5 });
  numeros.forEach(n => obs.observe(n));
})();
