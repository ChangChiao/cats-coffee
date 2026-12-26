/* 房間的座標系：原點在左上，horizon 是牆和地板的交界 */
import { theme } from './theme.js';
import { clamp } from './util.js';

export let roomW = 1440;
export let roomH = 760;
export let scale = 1;
export let horizon = 320;

/* 視窗大小或店面等級變了就重算 */
export function resizeRoom(rect, extent) {
  scale = clamp(Math.sqrt((rect.width * rect.height) / (1440 * 760)), 0.4, 1.5) / extent;
  roomW = rect.width / scale;
  roomH = rect.height / scale;
  horizon = roomH * (roomW < 1000 ? 0.4 : 0.43);
  theme.u = Math.max(2, Math.round(3 * scale)) / scale;
}

/* 場上的貓和家具一律用這個倍率畫 */
export const ACTOR_SCALE = 1.06;
export const HELD_SCALE = 1.05;
export const floorTop = () => horizon + 58;
export const floorBottom = () => roomH - 22;
