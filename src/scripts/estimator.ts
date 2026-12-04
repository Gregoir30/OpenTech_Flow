import { formatFCFA, openWhatsApp, track } from './utils';
import { computeEstimate } from './estimate';

export function initEstimator() {
  const form = document.querySelector<HTMLFormElement>('[data-estimator]');
  if (!form) return;
  const outPrice = form.querySelector<HTMLOutputElement>('[data-out-price]')!;
  const outDays = form.querySelector<HTMLOutputElement>('[data-out-days]')!;

  const read = () => {
    const type = form.querySelector<HTMLInputElement>('input[name="type"]:checked')!;
    const addons = [...form.querySelectorAll<HTMLInputElement>('input[name="addons"]:checked')];
    const urg = form.querySelector<HTMLInputElement>('input[name="urgence"]:checked')!;
    const est = computeEstimate(
      Number(type.dataset.price), Number(type.dataset.days),
      addons.map((a) => ({ price: Number(a.dataset.price), days: Number(a.dataset.days) })),
      Number(urg.dataset.mult),
    );
    return { type, addons, urg, est };
  };

  /** N'affiche que les options pertinentes pour le type de prestation choisi */
  const filterAddons = () => {
    const type = form.querySelector<HTMLInputElement>('input[name="type"]:checked')!.value;
    let visible = 0;
    form.querySelectorAll<HTMLElement>('[data-addon-for]').forEach((label) => {
      const applies = (label.dataset.addonFor ?? '').split(' ').includes(type);
      label.hidden = !applies;
      if (applies) visible++;
      else label.querySelector<HTMLInputElement>('input')!.checked = false;
    });
    const none = form.querySelector<HTMLElement>('[data-no-addons]');
    if (none) none.hidden = visible > 0;
  };

  const render = () => {
    filterAddons();
    const { est } = read();
    outPrice.value = formatFCFA(est.price);
    outDays.value = `${est.days} à ${est.daysMax} jours ouvrés`;
  };

  const summary = () => {
    const { type, addons, urg, est } = read();
    return [
      `Projet : ${type.dataset.label}`,
      `Options : ${addons.length ? addons.map((a) => a.dataset.label).join(', ') : 'aucune'}`,
      `Délai : ${urg.value === 'express' ? 'express' : 'standard'}`,
      `Estimation : à partir de ${formatFCFA(est.price)}, ${est.days} à ${est.daysMax} jours ouvrés`,
    ];
  };

  form.addEventListener('change', render);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    openWhatsApp(['Bonjour Grégoir, je souhaite un devis à partir de cette estimation :', '', ...summary()].join('\n'));
    track('generate_lead', { method: 'estimator_whatsapp', service: read().type.value });
  });

  // Pré-remplit le formulaire de contact avec l'estimation
  form.querySelector('[data-estimator-to-form]')?.addEventListener('click', () => {
    const { type } = read();
    const msg = document.querySelector<HTMLTextAreaElement>('#c-message');
    const radio = document.querySelector<HTMLInputElement>(`[data-contact-form] input[name="service"][value="${type.value}"]`);
    if (radio) radio.checked = true;
    if (msg && !msg.value.trim()) {
      msg.value = `${summary().join('\n')}\n\nMon besoin : `;
      msg.dispatchEvent(new Event('input'));
    }
    window.setTimeout(() => msg?.focus({ preventScroll: true }), 400);
  });
  render();
}
