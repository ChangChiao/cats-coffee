/* 壁紙與地板：v 是顏色變數，f 畫圖案 */
import { box, pixelBox } from '../core/svg.js';

const brickWall = (W, H, hz, u) => {
  let s = box(0, 0, W, hz, 'var(--wall)');
  const h = u * 8,
    w = u * 18;
  for (let j = 0, y = 0; y < hz; y += h, j++) {
    s += box(0, y, W, u, 'var(--wall2)');
    for (let x = ((j % 2) * w) / 2; x < W; x += w) s += box(x, y, u, h, 'var(--wall2)');
  }
  return s;
};

const woodFloor = (W, H, hz, u) => {
  let s = box(0, hz, W, H - hz, 'var(--f2)');
  const h = u * 9,
    w = u * 40;
  for (let j = 0, y = hz; y < H; y += h, j++) {
    s += box(0, y, W, u, 'var(--f3)');
    for (let x = ((j * 17) % 40) * u - w; x < W; x += w)
      s += box(x, y, u, h, 'var(--f3)') + (j % 3 == 0 ? box(x + u * 3, y + u * 3, w * 0.5, u * 2, 'var(--f1)') : '');
  }
  return s;
};

export const WALLS = {
  brick: {
    n: '青磚牆',
    p: 0,
    v: { wall: '#3e8f9c', wall2: '#357f8e', wain: '#274b69', wain2: '#1d3a57' },
    f: brickWall,
  },
  stripe: {
    n: '草莓條紋',
    p: 60,
    v: { wall: '#f3a6b4', wall2: '#ee93a5', wain: '#a8476a', wain2: '#8f3558' },
    f: (W, H, hz, u) => {
      let s = pixelBox(0, 0, W, hz, 'var(--wall)');
      for (let x = 0; x < W; x += u * 20)
        s += pixelBox(x, 0, u * 9, hz, 'var(--wall2)') + pixelBox(x + u * 14, 0, u, hz, '#ffd3d9');
      return s;
    },
  },
  star: {
    n: '星空夜藍',
    p: 80,
    v: { wall: '#34386e', wall2: '#2b2e5e', wain: '#6b4a86', wain2: '#573a72' },
    f: (W, H, hz, u) => {
      let s = pixelBox(0, 0, W, hz, 'var(--wall)');
      for (let j = 0, y = u * 8; y < hz; y += u * 17, j++)
        for (let i = 0, x = (j % 2) * u * 14 + u * 6; x < W; x += u * 28, i++)
          s +=
            (i * 5 + j * 3) % 4 == 0
              ? pixelBox(x - u * 2, y, u * 5, u, '#f2c14e') + pixelBox(x, y - u * 2, u, u * 5, '#f2c14e')
              : pixelBox(x, y, u, u, '#b8b4e8');
      return s;
    },
  },
  plank: {
    n: '山屋木牆',
    p: 80,
    v: { wall: '#b9824f', wall2: '#a06d3f', wain: '#5f7a4a', wain2: '#4b6339' },
    f: (W, H, hz, u) => {
      let s = pixelBox(0, 0, W, hz, 'var(--wall)');
      for (let x = 0, i = 0; x < W; x += u * 14, i++) {
        s += pixelBox(x, 0, u, hz, 'var(--wall2)');
        for (let k = 0; k < 3; k++)
          s += pixelBox(
            x + u * (4 + ((i * 3 + k * 5) % 7)),
            hz * ((i * 0.37 + k * 0.31) % 1),
            u,
            u * (6 + (i % 5)),
            'var(--wall2)',
          );
      }
      return s;
    },
  },
  sakura: {
    n: '櫻花和紙',
    p: 100,
    v: { wall: '#f8e9d6', wall2: '#f3dcc4', wain: '#7d9c7a', wain2: '#678664' },
    f: (W, H, hz, u) => {
      let s = pixelBox(0, 0, W, hz, 'var(--wall)');
      for (let j = 0, y = u * 9; y < hz; y += u * 18, j++)
        for (let i = 0, x = (j % 2) * u * 15 + u * 8; x < W; x += u * 30, i++)
          s +=
            (i + j) % 3 == 2
              ? pixelBox(x, y, u * 2, u, '#f6b3bf')
              : [
                  [0, -2],
                  [2, 0],
                  [-2, 0],
                  [1, 2],
                  [-1, 2],
                ]
                  .map((a) => pixelBox(x + a[0] * u, y + a[1] * u, u * 2, u * 2, '#f29db0'))
                  .join('') + pixelBox(x, y, u * 2, u * 2, '#f2c14e');
      return s;
    },
  },
};

export const FLOORS = {
  wood: { n: '木地板', p: 0, v: { f1: '#d99a5b', f2: '#e8b574', f3: '#c4834a', shadow: '#7a4a2c' }, f: woodFloor },
  check: {
    n: '紅白棋盤',
    p: 60,
    v: { f1: '#e58a7a', f2: '#fbe9d8', f3: '#d9786a', shadow: '#8a4a48' },
    f: (W, H, hz, u) => {
      let s = pixelBox(0, hz, W, H - hz, 'var(--f2)');
      const w = u * 26,
        h = u * 15;
      for (let j = 0, y = hz; y < H; y += h, j++)
        for (let x = (j % 2) * w; x < W; x += w * 2) s += pixelBox(x, y, w, h, 'var(--f1)');
      return s;
    },
  },
  tatami: {
    n: '榻榻米',
    p: 80,
    v: { f1: '#c2c47c', f2: '#cfd08a', f3: '#4f6b45', shadow: '#6b6a3c' },
    f: (W, H, hz, u) => {
      let s = pixelBox(0, hz, W, H - hz, 'var(--f2)');
      const w = u * 84,
        h = u * 34;
      for (let j = 0, y = hz; y < H; y += h, j++) {
        for (let k = u * 3; k < h; k += u * 3) s += pixelBox(0, y + k, W, u, 'var(--f1)');
        s += pixelBox(0, y, W, u * 2, 'var(--f3)');
        for (let x = ((j % 2) * w) / 2; x < W; x += w) s += pixelBox(x, y, u * 2, h, 'var(--f3)');
      }
      return s;
    },
  },
  stone: {
    n: '石板路',
    p: 70,
    v: { f1: '#a9a7b5', f2: '#bdbbc7', f3: '#8f8c9e', shadow: '#5f5c70' },
    f: (W, H, hz, u) => {
      let s = pixelBox(0, hz, W, H - hz, 'var(--f3)');
      const h = u * 14;
      for (let j = 0, y = hz; y < H; y += h, j++) {
        let x = -((j * 13) % 20) * u,
          i = 0;
        while (x < W) {
          const w = u * (18 + ((i * 7 + j * 11) % 5) * 5);
          s += pixelBox(x + u, y + u, w - u, h - u, (i + j) % 3 ? 'var(--f2)' : 'var(--f1)');
          x += w;
          i++;
        }
      }
      return s;
    },
  },
};
