export function scrollToToday(container: HTMLElement | null, position: number) {
  if (!container) {
    return;
  }

  container.scrollTo({
    left: Math.max(position - 300, 0),
    behavior: "smooth",
  });
}
