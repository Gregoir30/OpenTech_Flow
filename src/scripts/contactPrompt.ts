const STORAGE_KEY = 'contactPromptSeen';
const OPEN_DELAY = 1200;
const DOWNLOAD_DELAY = 300;

function isPhone(): boolean {
  if (typeof window.matchMedia === 'function') {
    return window.matchMedia('(pointer: coarse) and (max-width: 820px)').matches;
  }
  return /Android|iPhone|iPod|Mobile/i.test(navigator.userAgent);
}

function hasSeen(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markSeen(): void {
  try {
    localStorage.setItem(STORAGE_KEY, '1');
  } catch {
    /* navigation privée : on ignore */
  }
}

/** Propose, une seule fois et sur téléphone uniquement, d'enregistrer la fiche contact (vCard). */
export function initContactPrompt(): void {
  const dialog = document.getElementById('contact-prompt') as HTMLDialogElement | null;
  if (!dialog || typeof dialog.showModal !== 'function') return;
  if (!isPhone() || hasSeen()) return;

  const close = () => {
    markSeen();
    if (dialog.open) dialog.close();
  };

  dialog.querySelector('[data-contact-close]')?.addEventListener('click', close);

  dialog.querySelector('[data-contact-add]')?.addEventListener('click', () => {
    markSeen();
    window.setTimeout(close, DOWNLOAD_DELAY);
  });

  // Toucher en dehors de la fenêtre (sur le fond)
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });

  dialog.addEventListener('cancel', markSeen);

  const open = () => window.setTimeout(() => {
    if (!dialog.open && !hasSeen()) dialog.showModal();
  }, OPEN_DELAY);

  if (document.readyState === 'complete') open();
  else window.addEventListener('load', open, { once: true });
}
