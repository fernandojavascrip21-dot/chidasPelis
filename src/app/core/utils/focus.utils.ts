/**
 * Limpia el foco actual para evitar problemas de accesibilidad
 * (ej: aria-hidden en PrimeNG Carousel o Dialogs)
 */
export function clearFocus(event?: Event): void {
  // Blur del elemento que disparó el evento
  const target = event?.currentTarget as HTMLElement | null;
  target?.blur();

  // Fallback global (muy importante)
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
}
