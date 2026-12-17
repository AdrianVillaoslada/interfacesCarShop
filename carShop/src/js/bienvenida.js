const catalogLink = document.getElementById("explorar-catalogo");

if (catalogLink) {
  catalogLink.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();

    const catalogUrl = new URL(catalogLink.href);
    catalogUrl.searchParams.set("bienvenida", "1");
    window.location.assign(catalogUrl.href);
  });
}

if (new URLSearchParams(window.location.search).get("bienvenida") === "1") {
  const currentUrl = new URL(window.location.href);
  currentUrl.searchParams.delete("bienvenida");
  window.history.replaceState(null, "", currentUrl);

  const bienvenidaAudio = document.getElementById("audio-bienvenida");
  bienvenidaAudio.volume = 0.07;
  bienvenidaAudio.play().catch((error) => {
    console.error("No se pudo reproducir el audio de bienvenida:", error);
  });
}
