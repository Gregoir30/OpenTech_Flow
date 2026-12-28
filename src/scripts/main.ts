import { initTheme } from './theme';
import { initNav } from './nav';
import { initProgress } from './progress';
import { initFooter } from './footer';
import { initReveal } from './reveal';
import { initFilters } from './filters';
import { initEstimator } from './estimator';
import { initContact } from './contact';
import { initConsole } from './console';
import { initServices } from './services';
import { initCareerFlow } from './careerFlow';
import { initProjectStack } from './projectStack';
import { initLetterRoll } from './letterRoll';
import { initContactPrompt } from './contactPrompt';
import { track } from './utils';

initTheme();
initNav();
initProgress();
initFooter();
initReveal();
initFilters();
initEstimator();
initContact();
initConsole();
initLetterRoll();
initProjectStack();
initServices();
initCareerFlow();
initContactPrompt();

// Suivi générique des clics sur les éléments marqués data-track
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-track]');
  if (el && !el.matches('button[type="submit"]')) track(el.dataset.track!);
});
