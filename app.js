(() => {
  const button = document.getElementById("langBtn");
  let language = "bn";
  button.addEventListener("click", () => {
    language = language === "bn" ? "en" : "bn";
    document.documentElement.lang = language;
    document.querySelectorAll("[data-bn][data-en]").forEach(node => {
      node.textContent = node.dataset[language];
    });
    button.textContent = language === "bn" ? "EN" : "বাংলা";
  });

  const installButton = document.getElementById("installBtn");
  let installPrompt;
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    installButton.hidden = false;
  });
  installButton.addEventListener("click", async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    installButton.hidden = true;
  });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
  }
})();