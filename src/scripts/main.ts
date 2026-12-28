import { initTheme } from './theme';
import { initNav } from './nav';
import { initProgress } from './progress';
import { initFooter } from './footer';
import { initSettle } from './settle';
import { initReveal } from './reveal';
import { initFilters } from './filters';
import { initEstimator } from './estimator';
import { initContact } from './contact';
import { initContactMap } from './contactMap';
import { initConsole } from './console';
import { initFolds } from './folds';
import { initToolDial } from './toolDial';
import { initClientMap } from './clientMap';
import { initGlobe } from './globe';
import { initCareerFlow } from './careerFlow';
import { initProjectStack } from './projectStack';
import { initLetterRoll } from './letterRoll';
import { initContactPrompt } from './contactPrompt';
import { initAnalytics } from './analytics';
import { track } from './utils';

const settling = initSettle();

// Visible dès l'arrivée, ou nécessaire à un lien direct
initTheme();
initNav();
initReveal();
initLetterRoll();
initProjectStack();
initFolds();

// Le reste s'initialise par tâches courtes, pour laisser la page répondre entre deux
const later = [...settling, initProgress, initFooter, initFilters, initEstimator, initContact, initContactMap, initConsole, initCareerFlow, initToolDial, initClientMap, initGlobe, initContactPrompt, initAnalytics];
const next = () => {
  later.shift()?.();
  if (later.length) setTimeout(next);
};
setTimeout(next);

// Suivi générique des clics sur les éléments marqués data-track
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-track]');
  if (el && !el.matches('button[type="submit"]')) track(el.dataset.track!);
});
