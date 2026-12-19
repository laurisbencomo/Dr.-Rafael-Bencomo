import { initNav } from './modules/nav.js';
import { initSchedule } from './modules/schedule.js';
import { initCarousel } from './modules/carousel.js';
import { initTabs } from './modules/tabs.js';
import { initStages } from './modules/stages.js';
import { initLocation } from './modules/location.js';
import { initWaAssistant } from './modules/wa-assistant.js';
import { initMobileBar } from './modules/mobile-bar.js';

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initSchedule();
  initCarousel();
  initTabs();
  initStages();
  initLocation();
  initWaAssistant();
  initMobileBar();
});
