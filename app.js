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
})();