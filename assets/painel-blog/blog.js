/* Blog da Oficina DAN Classic: botão "Copiar link" e menu do celular. */
document.addEventListener("click", (evento) => {
  const botao = evento.target.closest("[data-copiar]");
  if (botao && navigator.clipboard) {
    navigator.clipboard.writeText(botao.dataset.copiar).then(() => {
      const texto = botao.textContent;
      botao.textContent = "Link copiado";
      setTimeout(() => (botao.textContent = texto), 2000);
    });
  }
  const menu = document.querySelector(".menu[open]");
  if (menu && !menu.contains(evento.target)) menu.open = false;
});
document.addEventListener("keydown", (evento) => {
  const menu = document.querySelector(".menu[open]");
  if (evento.key === "Escape" && menu) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
