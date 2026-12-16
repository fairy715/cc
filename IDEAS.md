# 未來可作 ｜ Ideas backlog

小龍記下、之後可能做的東西。還沒開工，只是備忘。

## KoboForma-dashboard：把 Kobo Forma 電子書變成桌上常亮看板

- 來源：https://github.com/itrs821/KoboForma-dashboard （main，記錄時最新 commit `194a4c0`，2026-12-10）
- 授權：MIT（可改、可拿來用，fbink 與 NickelMenu 不在 repo 內，屬原作者）
- 記錄日期：2026-12-16

**它在做什麼**（讀過 repo 的 README.md 與檔案清單）

- 一台常開的機器（NAS、迷你電腦、樹莓派）跑 Python 伺服器（`server/app.py`，FastAPI＋Playwright Chromium），把天氣（Open-Meteo，免 API key）和 Home Assistant 裝置狀態畫成 HTML，截成 1920×1440、16 階灰、旋轉 90° 的 PNG。
- Kobo 每分鐘用 `wget` 抓圖，用 fbink 畫到電子紙上；從 NickelMenu 開關，不影響平常看書。
- 簡易版：Kobo 內建瀏覽器開 `http://<server-ip>:8000/kobo`，不用接 USB。
- 支援 Docker（`docker-compose.yml`，可用 Synology Container Manager）與 Windows 背景執行腳本。

**可能的延伸方向**（推測，未驗證可行性）

- 把右半邊的 Home Assistant 磚換成自己的資料：例如籌碼表／隔日路徑的重點數字、各廠區系統巡檢紅綠燈。
- 伺服器跑在 NAS 上（repo 說明支援 Synology Container Manager）。

**開工前要先確認**（沒查）

- 手邊是否有 Kobo Forma（或其他 Kobo 型號能否沿用）。
- 要放的資料來源能不能從 NAS／伺服器所在網路抓到。
