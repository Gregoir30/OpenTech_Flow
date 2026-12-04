import { clean, isEmail, openWhatsApp, track, EMAIL } from './utils';

export function initContact() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;
  const status = form.querySelector<HTMLElement>('[data-contact-status]')!;
  const msg = form.querySelector<HTMLTextAreaElement>('#c-message')!;
  const counter = form.querySelector<HTMLElement>('[data-count]');

  msg.addEventListener('input', () => { if (counter) counter.textContent = `${msg.value.length} / 1000`; });

  // Les boutons « Demander un devis » d'un service présélectionnent le type de demande
  document.querySelectorAll<HTMLAnchorElement>('a[data-service]').forEach((a) =>
    a.addEventListener('click', () => {
      const r = form.querySelector<HTMLInputElement>(`input[name="service"][value="${a.dataset.service}"]`);
      if (r) r.checked = true;
    }),
  );

  const setError = (id: string, text: string) => {
    const input = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#${id}`)!;
    const err = form.querySelector<HTMLElement>(`#${id}-err`)!;
    err.textContent = text;
    input.setAttribute('aria-invalid', text ? 'true' : 'false');
    return !text;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const channel = (e.submitter as HTMLButtonElement | null)?.value === 'email' ? 'email' : 'whatsapp';
    const data = new FormData(form);
    const name = clean(String(data.get('name') ?? ''), 80);
    const email = clean(String(data.get('email') ?? ''), 120);
    const phone = clean(String(data.get('phone') ?? ''), 25).replace(/[^\d+ ().-]/g, '');
    const message = clean(String(data.get('message') ?? ''), 1000);
    const serviceInput = form.querySelector<HTMLInputElement>('input[name="service"]:checked');
    const service = serviceInput?.dataset.label ?? 'Autre demande';

    const ok = [
      setError('c-name', name.length >= 2 ? '' : 'Indiquez votre nom ou celui de votre organisation.'),
      setError('c-email', isEmail(email) ? '' : 'Indiquez une adresse email valide, par exemple nom@domaine.tg.'),
      setError('c-message', message.length >= 20 ? '' : 'Décrivez votre projet en au moins 20 caractères.'),
    ].every(Boolean);

    if (!ok) {
      status.textContent = 'Certains champs sont à corriger.';
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }

    const lines = [`Nom : ${name}`, `Email : ${email}`, phone ? `Téléphone : ${phone}` : '', `Demande : ${service}`, '', message].filter((l, i) => l || i === 4);

    if (channel === 'whatsapp') {
      openWhatsApp(['Bonjour Grégoir, voici ma demande :', '', ...lines].join('\n'));
      status.textContent = 'WhatsApp s’ouvre avec votre message prérempli : il ne vous reste qu’à l’envoyer.';
    } else {
      const subject = encodeURIComponent(`Demande de devis : ${service}`);
      const body = encodeURIComponent(lines.join('\n'));
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      status.textContent = 'Votre messagerie s’ouvre avec le message prérempli. Si rien ne se passe, écrivez directement à ' + EMAIL + '.';
    }
    track('generate_lead', { method: `form_${channel}`, service: serviceInput?.value });
  });
}
