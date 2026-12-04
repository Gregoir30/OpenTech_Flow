/**
 * Console de démonstration. Sécurité : la saisie n'est jamais interprétée comme du HTML
 * (création de nœuds et textContent uniquement), longueur limitée, réponses statiques.
 */
const RESPONSES: Record<string, string[]> = {
  help: ['Commandes disponibles :', '  whoami    présentation', '  services  offres d’OpenTech Flow', '  stack     technologies', '  projets   réalisations en ligne', '  contact   coordonnées', '  clear     effacer la console'],
  whoami: ['Grégoir SABA, fondateur d’OpenTech Flow', 'Développeur web et mobile, sécurité informatique', 'Lomé, Togo (UTC+0)'],
  services: ['1. Développement web et applications métier', '2. Développement mobile (Flutter)', '3. Cybersécurité et audit applicatif', '4. Réseaux et infrastructures', '5. Administration système et serveurs'],
  stack: ['Web     : Laravel, PHP, React, Next.js, MySQL', 'Mobile  : Flutter, Dart, Firebase', 'Système : Linux, Nginx, Docker', 'Sécurité: méthode OWASP, Burp Suite, Nmap, Wireshark'],
  projets: ['INNOVE CORP      https://innove-corp.com', 'ETTIAM           https://ettiam.net', 'Business Connect https://business-connect.pro', 'TopClean         https://topclean-service.com', 'Ahoeflix         location de films, paiement Mobile Money'],
  contact: ['Téléphone : +228 90 41 61 17', 'Email     : contact@gregoirservices.tg', 'WhatsApp  : https://wa.me/22890416117'],
};
const ALIASES: Record<string, string> = { projects: 'projets', skills: 'stack', aide: 'help', '?': 'help' };

export function initConsole() {
  const out = document.querySelector<HTMLElement>('[data-console-out]');
  const form = document.querySelector<HTMLFormElement>('[data-console-form]');
  const input = document.querySelector<HTMLInputElement>('#console-input');
  if (!out || !form || !input) return;

  const line = (text: string, cls?: string) => {
    const p = document.createElement('p');
    if (cls) p.className = cls;
    p.textContent = text;
    out.append(p);
  };

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase().slice(0, 40);
    if (!cmd) return;
    line(`$ ${cmd}`, 'cmd');
    const key = ALIASES[cmd] ?? cmd;
    if (key === 'clear') { out.replaceChildren(); return; }
    const res = RESPONSES[key];
    if (res) res.forEach((t) => line(t));
    else line(`Commande inconnue : ${cmd}. Tapez help.`, 'err');
    out.scrollTop = out.scrollHeight;
  };

  form.addEventListener('submit', (e) => { e.preventDefault(); run(input.value); input.value = ''; });
  document.querySelectorAll<HTMLButtonElement>('[data-cmd]').forEach((b) => b.addEventListener('click', () => run(b.dataset.cmd!)));
}
