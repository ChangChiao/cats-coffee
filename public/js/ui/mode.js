/* 玩耍、佈置、拍照三種模式 */
import { $, stage } from '../core/dom.js';
import { renderFrame } from './album.js';
import { selectFurniture } from './decorate.js';
import { say } from './toast.js';
import { closeBrew } from '../world/guests.js';

export let mode = 'play';

export function setMode(m) {
  mode = m;
  $('tools').hidden = m != 'play';
  $('deco').hidden = m != 'deco';
  $('shoot').hidden = m != 'photo';
  $('orders').hidden = m != 'play';
  closeBrew();
  selectFurniture(null);
  renderFrame();
  stage.classList.toggle('deco', m != 'play');
  if (m == 'deco') say('拖曳家具到想放的位置');
  if (m == 'photo') say('拖曳取景框，對準貓再按拍照');
}

export function initModeButtons() {
  $('bCam').onclick = () => setMode(mode == 'photo' ? 'play' : 'photo');
}
