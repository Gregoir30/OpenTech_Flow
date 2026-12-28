/** Un lien direct vers un bloc replié (#service-web ou #console, par exemple) l'ouvre. */
export function initFolds() {
  const open = () => {
    const id = location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    const details = target instanceof HTMLDetailsElement ? target : target?.querySelector<HTMLDetailsElement>(':scope > details');
    if (details) details.open = true;
  };
  open();
  window.addEventListener('hashchange', open);
}
