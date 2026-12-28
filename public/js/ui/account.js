/* 帳號視窗 */
import { api, clearLocalSave, loadAccount, me, needCode, online, pushing, pushSave, setUser, sync } from '../cloud.js';
import { $ } from '../core/dom.js';
import { say } from './toast.js';

let signup = false;

export const renderAccountButton = () => {
  $('bAcc').textContent = me ? '帳號' : '登入';
};

function renderAccount(msg = '') {
  $('accH').textContent = me ? me.name : signup ? '開新帳號' : '登入';
  $('accIn').hidden = !!me;
  $('accMe').hidden = !me;
  $('accMsg').textContent = msg;
  $('accCodeW').hidden = !(signup && needCode);
  $('accGo').textContent = signup ? '開新帳號' : '登入';
  $('accSw').textContent = signup ? '我已經有帳號' : '開新帳號';
  $('accHint').textContent = signup
    ? '密碼至少 8 個字。這裡沒有寄信功能，忘記密碼要請站長重設。'
    : '登入後，進度和照片會存進資料庫，換裝置也能接著玩。';
  $('accPw').autocomplete = signup ? 'new-password' : 'current-password';
}

const withBusy = async (f, fn) => {
  const bs = f.querySelectorAll('button');
  bs.forEach((b) => (b.disabled = true));
  $('accMsg').textContent = '';
  try {
    await fn();
  } catch (e) {
    $('accMsg').textContent = e.message;
  }
  bs.forEach((b) => (b.disabled = false));
};

export function initAccount() {
  $('bAcc').onclick = () => {
    signup = false;
    $('accF').reset();
    $('pwF').reset();
    renderAccount();
    $('dAcc').showModal();
  };
  $('accSw').onclick = () => {
    signup = !signup;
    renderAccount();
  };
  $('accF').addEventListener('submit', (e) => {
    e.preventDefault();
    withBusy($('accF'), async () => {
      const r = await api('POST', 'auth', {
        action: signup ? 'signup' : 'login',
        name: $('accNm').value,
        password: $('accPw').value,
        code: $('accCode').value,
      });
      setUser(r.user);
      $('accF').reset();
      $('dAcc').close();
      say(`${me.name}，歡迎光臨`);
      await loadAccount().catch((e) => {
        console.warn(e.message);
        say('登入了，但還沒讀到存檔，重新整理再試一次');
      });
    });
  });
  $('pwF').addEventListener('submit', (e) => {
    e.preventDefault();
    withBusy($('pwF'), async () => {
      await api('POST', 'auth', { action: 'password', old: $('pwOld').value, password: $('pwNew').value });
      $('pwF').reset();
      $('accMsg').textContent = '密碼改好了，其他裝置需要重新登入。';
    });
  });
  $('accOut').onclick = () =>
    withBusy($('accMe'), async () => {
      if (online) {
        while (pushing) await new Promise((r) => setTimeout(r, 100));
        if (sync.dirty && !(await pushSave())) throw new Error('最新的進度還沒存好，請稍後再登出');
      }
      await api('POST', 'auth', { action: 'logout' });
      clearLocalSave();
      location.reload();
    });
}
