function cambiarTema() {
  TemaActivo = document.documentElement.classList.contains("tema-oscuro");

  if (TemaActivo) {
    document.documentElement.classList.remove("tema-oscuro");
    document.getElementById("btn-tema").textContent = "Modo oscuro";
  } else {
    document.documentElement.classList.add("tema-oscuro");
    document.getElementById("btn-tema").textContent = "Modo claro";
  }
}