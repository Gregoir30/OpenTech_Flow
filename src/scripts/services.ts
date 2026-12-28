/** Un lien direct vers un service (#service-web, par exemple) ouvre sa ligne. */
export function initServices() {
  const list = document.querySelector('[data-services]');
  if (!list) return;
  const open = () => {
    const id = location.hash.slice(1);
    const details = id.startsWith('service-') ? list.querySelector<HTMLDetailsElement>(`#${CSS.escape(id)} > details`) : null;
    if (details) details.open = true;
  };
  open();
  window.addEventListener('hashchange', open);
}
