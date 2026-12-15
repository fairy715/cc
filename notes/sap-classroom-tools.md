# SAP 上課用的電腦教室管理工具

記錄日期：2026-12-15
用途：之後 SAP 上課需要廣播老師畫面、鎖定學員螢幕、監看全班時參考。

## 決定

**用 Veyon。** 理由：GPLv2 授權，公司內訓可以免費用；能接 LDAP／AD；能遠端接手學員電腦。

## Veyon（主選）

- 原始碼：https://github.com/veyon/veyon
- 官網：https://veyon.io/en/
- 官方手冊：
  - 安裝與設定：https://docs.veyon.io/en/latest/admin/index.html
  - 使用：https://docs.veyon.io/en/latest/user/index.html
- 開發者：Tobias Junghans / Veyon Solutions，2004 年至今（出處：`README.md` 的 License 段）
- 授權：GPLv2。`COPYING` 第 74 行寫明「執行程式不受限制」（running the Program is not restricted），公司內部使用沒問題。
- 版本：
  - 穩定版：`v4.11.7`
  - 最新 tag：`v4.99.0`
  - 最後一次 commit：2026-12-10
  - 以上用 `git ls-remote --tags` 和 `git log` 查到，查詢日期 2026-12-15
- 作業系統：Windows、Linux（`plugins/platform/` 底下只有 `windows`、`linux`）
- README 列出的功能：
  - 監看全班
  - 遠端檢視或操作學員電腦
  - 廣播老師畫面（全螢幕或視窗）
  - 鎖定螢幕
  - 傳文字訊息
  - 一次登入或登出全班
  - 截圖
  - 遠端開啟程式和網址
  - 派送檔案
  - 遠端開機、關機、重開機
- 外掛模組（`plugins/`）：
  - 連線與遠端：`remoteaccess`、`vncserver`
  - 廣播與鎖定：`demo`、`screenlock`
  - 帳號與驗證：`ldap`、`authkeys`、`systemusergroups`、`usersessioncontrol`
  - 其他功能：`filetransfer`、`powercontrol`、`screenshot`、`textmessage`、`desktopservices`
  - 對外介面：`webapi`
- **還沒查（官方手冊沒讀，`veyon.io` 在雲端環境連不上）**：
  - 收作業（學員交檔案）
  - 倒數計時
  - 限制上網
  - 停用 USB
  - 廣播聲音和麥克風
  - 繁體中文介面的完成度
  - 要開哪些通訊埠

## iTALC：Veyon 的前身，已停止維護

- 原始碼：https://github.com/iTALC/iTALC
- 全名 Intelligent Teaching and Learning with Computers，作者同樣是 Tobias Junghans。
- `README.md` 第一行寫：「Please migrate to the successor project Veyon ... Do not download or use iTALC as it is neither supported nor maintained any longer.」
- 最後一個 tag `v3.0.3`，最後一次 commit 2017-11-03。

## kent-classroom-broadcast（備選，授權有疑慮）

- 原始碼：https://github.com/kentxchang-goedutw/kent-classroom-broadcast
- 作者：阿剛老師（https://kentxchang.blogspot.tw）
- 版本：tag `V1.0`，2026-12-11
- 系統：Windows 10／11，C# / .NET 10，介面是繁體中文
- Veyon README 沒列、這套有的功能：
  - 收作業
  - 倒數計時
  - 跑馬燈
  - 限制上網（白名單）
  - 禁止指定程式
  - 停用 USB
  - 廣播聲音和麥克風
- 通訊埠：
  - TCP 47800：控制通道
  - TCP 47801：HTTPS
  - UDP 47802：探索廣播
- **授權風險**：
  - 這套用的是 PolyForm Noncommercial 1.0.0。
  - 作者的中文說明排除營利公司的營業用途（`src/Teacher.App/License.cs` 第 16 行）。
  - 公司內訓要用的話，先問作者或法務。
- 部署要注意：
  - 安裝檔沒有數位簽章。
  - 預設不用配對金鑰，在公司網路使用時要產生金鑰。
