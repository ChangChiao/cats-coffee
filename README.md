# 喵日咖啡

像素風格的貓咪咖啡廳。`public/` 是網頁，`api/` 是 Vercel Functions，帳號、進度和照片都存在 Postgres 資料庫。

## 部署

需要 Vercel 帳號，電腦上要有 Node.js 24。

1. **上傳專案。** 解壓縮後，在 `meow-cafe` 資料夾裡執行：

   ```
   npx vercel
   ```

   照畫面登入並建立新專案，問到設定時都用預設值。
   也可以把資料夾推到 GitHub，再到 Vercel 選 Add New → Project 匯入。

2. **建立資料庫。** 在 Vercel 的專案頁面打開 Storage，選 Neon（Postgres）建立一個資料庫，並連接到這個專案，Production 要勾選。
   - Connection Name（變數名稱的前綴）留空。這樣 Vercel 會自動加上 `DATABASE_URL`，不用自己貼。
   - 地區選離 Function 近的。Vercel 新專案的 Function 預設在美國華盛頓（iad1）。想讓台灣連線快一點，可以把資料庫建在新加坡，再到 Settings → Functions 把地區也改成新加坡（sin1）。

3. **決定誰可以註冊（選填）。** 預設是任何知道網址的人都能開帳號。只想給自己和朋友用的話，到 Settings → Environment Variables 新增 `SIGNUP_CODE`，值填一組你自己想的邀請碼。

4. **重新部署。** 環境變數只對之後的部署有效，所以連接資料庫後要再部署一次：

   ```
   npx vercel --prod
   ```

5. 打開網址，按右上角的「登入」→「開新帳號」。資料表會在第一次使用時自動建立。

### 沒有成功的時候

打開 `https://你的網址/api/me`：

| 看到什麼 | 怎麼處理 |
| --- | --- |
| `{"user":null,"code":false}` | 後端和資料庫都正常 |
| 「還沒有設定資料庫」 | 資料庫沒有連到這個專案，或連接之後還沒重新部署 |
| 「伺服器出了問題」 | 到 Vercel 專案的 Logs 看錯誤訊息，通常是資料庫連不上 |

## 把原本的進度搬過來

1. 在原本的網頁打開 商店 → 店務 → 搬家，按「匯出進度」。
2. 在新網站登入，到同一個地方按「匯入進度」，選剛才的檔案。

店面、貓、金幣和照片都會一起過來。

## 登入方式

- 帳號加密碼，沒有寄信功能，所以不用設定郵件服務。密碼以 scrypt 雜湊後才存進資料庫。
- 沒登入也能玩，進度只存在那個瀏覽器。登入時，如果兩邊的進度不一樣，會問要用哪一份。
- 忘記密碼：在專案資料夾執行下面的指令，會產生一組新密碼。要先準備好 `.env`（見下一節）。

  ```
  npm install
  npm run reset-password -- 帳號
  ```

登入相關的程式都在 `lib/auth.js` 和 `api/auth.js`，之後想換成 Google 登入，改這兩個檔案和 `public/cafe.js` 裡的「帳號視窗」即可。

## 在自己電腦上執行

把 `.env.example` 複製成 `.env`，填入 Postgres 連線字串（Neon 後台按 Connect 可以複製），然後：

```
npm install
npm run dev
```

打開 http://localhost:3000 。`.env` 裡有資料庫密碼，不要上傳或分享，`.gitignore` 已經排除它。

## 資料表

| 資料表 | 內容 |
| --- | --- |
| `mc_users` | 帳號 |
| `mc_sessions` | 登入狀態，90 天到期 |
| `mc_saves` | 每個帳號一份進度：`shop` 是店，`cats` 是貓 |
| `mc_photos` | 相簿，每個帳號最多 24 張 |
| `mc_limits` | 限制登入嘗試次數 |

刪除一個帳號和它的所有資料：`delete from mc_users where name = '帳號';`
