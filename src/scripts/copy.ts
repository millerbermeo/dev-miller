/**
 * Botones de copiar. Uso en el marcado:
 *   <button data-copy="texto" data-copy-done="Correo copiado">
 *     <span data-copy-label>Copiar correo</span>
 *   </button>
 * El resultado se muestra en la etiqueta y se anuncia a lectores de pantalla
 * en la región viva de la página (`#live`, en el layout).
 */
const live = document.getElementById("live");

document.querySelectorAll<HTMLButtonElement>("button[data-copy]").forEach((button) => {
  const label = button.querySelector<HTMLElement>("[data-copy-label]");
  const initial = label?.textContent ?? "";
  let timer: number | undefined;

  button.addEventListener("click", async () => {
    let message = button.dataset.copyDone ?? "Copiado";
    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? "");
    } catch {
      message = "No se pudo copiar";
    }
    if (label) label.textContent = message;
    if (live) live.textContent = message;

    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (label) label.textContent = initial;
      if (live) live.textContent = "";
    }, 2400);
  });
});

// Módulo aislado: evita colisiones de nombres con otros scripts globales.
export {};
