# herdr-agent-inbox

Herdr 的 mod：等你回覆、或在你離開時做完的 agent 留在收件匣，直到你從收件匣看過；可以稍後提醒、標回未讀。要公開給別人用。說明見 `README.md`，完整規格見 `RECIPE.md`。

- 實際在跑的檔案在 Herdr home（`~/.config/herdr-app/mods/agent-inbox`）：先在那裡改（存檔會自動重新載入），用 `herdr-app check mods/agent-inbox` 檢查、`herdr-app shot` 截圖確認，再跑 `node scripts/sync.js` 複製進這個 repo。不要只改 repo 裡的副本。
- `inbox.js` 也有一份完全相同的副本在 `herdr-glass-cmd` 的 `mods/glass-cmd/inbox.js`（mod 不能跨資料夾匯入）：改了 `inbox.js` 要複製過去，兩邊都同步、各自提交。
- 介面文字一律英文；文件和回報用繁體中文。
- 不能放進 repo 的：個人路徑、專案名稱、帳號、email。sync 之後搜尋一次 `C:/Users`、`D:/` 和中文字；預覽圖用示範模式（props `demo: true`）拍，裁掉側邊欄（那裡有真的空間名稱）。
- `RECIPE.md` 要和實際檔案一致：改了外觀或行為就一起改。
- 寫 Herdr mod 的規則在 Herdr home 的 `AGENTS.md`。
- 驗收時另外量 CPU：Herdr 的程序 `herdr-app`，開關各量 60 秒比較（2026-12-31：開 15～18%、關 15～16%，在誤差內）。
- git 遠端是公開的 GitHub repo `natkyn/herdr-agent-inbox`（分支 `main`，topic `herdr-mod`，會被 herdr.dev/mods 收錄）。推送就等於公開發布：推之前確認沒有個人資料，並問使用者。
