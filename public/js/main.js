/* 啟動順序與主迴圈 */
import { connect, initCloud } from './cloud.js';
import { initSound, stepPurr } from './core/audio.js';
import { $ } from './core/dom.js';
import { SVG_DEFS } from './data/cat-shapes.js';
import { renderCoins } from './game.js';
import { initAccount } from './ui/account.js';
import { album, initAlbum } from './ui/album.js';
import { initDecorate } from './ui/decorate.js';
import { initDialogs } from './ui/dialogs.js';
import { initModeButtons } from './ui/mode.js';
import { initRoster } from './ui/roster.js';
import { initShop } from './ui/shop.js';
import { initToolbar } from './ui/toolbar.js';
import { initTransfer } from './ui/transfer.js';
import { drawCat } from './world/cat-draw.js';
import { cats, createCats, seatCats, stepCat } from './world/cats.js';
import { initDaylight } from './world/daylight.js';
import { stepCup } from './world/drinks.js';
import { stepParticles, tick } from './world/effects.js';
import { initGuests, stepGuests } from './world/guests.js';
import { stepItems } from './world/items.js';
import { initPointer, stepWand } from './world/pointer.js';
import { stepSocial } from './world/relations.js';
import { applyDecor, buildScene, built, sortLayers } from './world/scene.js';
import { stepStray } from './world/strays.js';
import { stepWeather } from './world/weather.js';

$('D').innerHTML = SVG_DEFS;
initDaylight();
createCats();
initDialogs();
initPointer();
initToolbar();
initRoster();
initSound();
initDecorate();
initShop();
initAlbum();
initCloud();
initAccount();
initTransfer();
initGuests();
initModeButtons();
let lastFrame = performance.now();

function loop(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!built) {
    requestAnimationFrame(loop);
    return;
  }
  tick(dt);
  stepWand(dt);
  for (const c of [...cats]) {
    stepCat(c, dt);
    if (cats.includes(c)) drawCat(c, dt);
  }
  stepGuests(dt);
  stepSocial(dt);
  stepStray(dt);
  stepWeather(dt);
  stepPurr(dt);
  stepItems(dt);
  stepCup(dt);
  stepParticles(dt);
  sortLayers();
  requestAnimationFrame(loop);
}

applyDecor();
renderCoins();
$('albN').textContent = album.length;
buildScene();
new ResizeObserver(() => buildScene()).observe($('scene'));
seatCats();
requestAnimationFrame(loop);
connect();
