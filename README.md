# 林俊孝 — 軟體工程師作品集

銘傳大學法律學系、企管系雙主修，職訓轉職投入軟體開發，至今逾 6 年實務經驗。
歷經數位醫療、Web 平台與財經資訊產品開發，曾任研發主任工程師，負責架構規劃與 4 人以下小組分工。
近年自學 C#（Unity 遊戲專案）與 SDD 規格驅動開發流程，期望將前端與系統維運經驗延伸至 .NET 後端開發。

## 技能

| 領域 | 技術 | 程度 |
|---|---|---|
| 前端框架 | Vue 2 / Vue 3、Vuex、Pinia、Vue Router、React、Redux Toolkit | 商業專案主力，6 年 |
| 語言 | JavaScript、TypeScript、HTML、CSS / Sass | 商業專案主力 |
| 資料視覺化 / 即時通訊 | ECharts、WebSocket、MQTT | 商業與個人專案實作 |
| C# / 遊戲 | C#、Unity（2020.3 / 2022.3）、ScriptableObject、狀態機 | 自學，個人專案實作 |
| 後端 / 資料庫 | Node.js（Express）、MySQL、Java | 個人專案與課程基礎 |
| PWA / 離線應用 | Service Worker、離線快取、可安裝至主畫面 | 個人專案實作 |
| 工程流程 | Git、GitHub Actions CI/CD、Vitest、Playwright、ESLint、SDD（規格驅動開發） | 個人專案完整導入 |
| 硬體 / IoT | ESP32、Arduino、MAX7219 LED 點陣、DHT11 感測器 | 個人專案實作 |
| 證照 | 丙級網頁設計技術士（2019） | |

> 誠實說明：目前尚無 ASP.NET / .NET 商業專案經驗；C# 能力來自 Unity 個人專案，長期與後端團隊協作 API 規格，熟悉前後端串接與除錯流程。

## 工作經歷摘要

- **全曜財經資訊股份有限公司 — 軟體工程師（2024/06–2026/07）**
  Vue 2 + Vuex + Vue Router 建構 SPA，B2B / B2C 財經產品前端開發與系統維運；舊系統漸進式重構、App WebView 與行銷活動頁、API 串接、追蹤埋點、線上 Log 分析與緊急修補。
- **久益立數位科技有限公司 — 研發主任工程師（2021/11–2023/09，管理 4 人以下）**
  規劃專案架構、拆解組件分配協作、與 PM 控管時程、與後端確認 API 規格；AngularJS / jQuery 舊系統維護並轉型 Vue 3；Element Plus 企業管理後台、ECharts 營運報表、WebSocket 即時雙向同步。
- **天坦科技股份有限公司 — 前端工程師（2020/04–2021/10）**
  Vue 2 形象網頁與內部系統、ECharts 數據圖表、後端 API 串接與 AJAX 資料處理。
- **宇禾數位股份有限公司 — 前端工程師（2019/09–2020/03）**
  牙科診所數位化平台：多身分註冊登入與權限管理（醫師 / 技工 / 技工所配對）、牙周檢查數據數位化與圖像導出、ECharts 院長營運圖表。

## 精選作品

### 1. Unity 地下城打寶遊戲（C#）
Unity 2022.3 開發的 2D 地下城打寶遊戲，C# 共 96 支腳本。
城市場景與 NPC（鐵匠 / 商人 / 師傅、巡邏、對話選項）、背包與裝備拖曳、技能背包與技能交易、玩家素質計算、存檔系統、BGM 管理、寶箱、傳送與場景轉換、敵人 AI 與機器人 BOSS 狀態機；以 ScriptableObject 管理物品、裝備、技能與素質資料。

- 原始碼：https://github.com/psplover16/Unity_Dungeon1
- 網頁版（首次載入約 80 MB，需稍候）：https://psplover16.github.io/Unity_Dungeon1/

### 2. 遊戲王卡片庫存管理系統（React + TypeScript + Tauri）
以 SDD（Spectra）流程開發的卡片庫存 CRUD 系統。React 19 + TypeScript + Redux Toolkit + React Router + Tailwind CSS，Tauri 打包桌面版，Express 本地資料伺服器提供 API，支援庫存表格 inline 編輯、選項管理與新增卡片。

- 原始碼：https://github.com/psplover16/Spectra-React-YUGIOH-Stock

### 3. 日文學習網站（Vue 3 + TypeScript + SDD）
以 Spectra 配合 AI、以 SDD 規格驅動開發的日語練習網站。Vue 3 + TypeScript + Vite + PWA，導入 Vitest 單元測試、Playwright E2E、GitHub Actions CI 與 GitHub Pages staging / production 自動部署。

- 原始碼：https://github.com/psplover16/Spectra-Learning-Japanese
- Demo：https://psplover16.github.io/Spectra-Learning-Japanese/staging/practice

### 4. Slowly 英文自學（Vue 3 + TypeScript + SDD）
行動優先的英語學習 PWA，同樣以 SDD 流程開發。Vue 3（Composition API）+ TypeScript strict + Vite 6 + Tailwind CSS，Vitest + Playwright 測試、ESLint 規範。

- 原始碼：https://github.com/psplover16/Slowy_Learning_Eng/tree/dev
- Demo：https://psplover16.github.io/Slowy_Learning_Eng/staging/

### 5. IoT LED 點陣顯示系統（ESP32 + Vue + MQTT）
軟硬整合的完整 IoT 系統：ESP32 驅動 16 模組 MAX7219 LED 點陣，透過 WiFi / MQTT 接收訊息即時顯示，並整合 DHT11 溫濕度感測；前端以 Vue 3 + Pinia + MQTT.js + PWA 製作網頁控制介面。

- 硬體韌體（Arduino C++）：https://github.com/psplover16/IOT_Max7219
- 網頁控制端：https://github.com/psplover16/IOT_MAX7219_WebCtrl

### 6. AI 雙人辯論觀賞網頁（JavaScript + Node.js）
輸入辯題並指定兩個本地 AI CLI 分別擔任正方與反方，瀏覽器內即時串流觀看逐字辯論（預設 8 回合含結辯）。純 ES module 前端 + Node.js bridge 串接 CLI，含回合狀態機、prompt 組裝與 localStorage 狀態保存，附 Vitest 測試。

- 原始碼：https://github.com/psplover16/Spectra_Debate

### 7. Unity 小朋友下樓梯（C#）
Unity 2020.3 開發的經典下樓梯遊戲：玩家移動、地板生成管理、2D 碰撞判定、受傷 / 死亡音效、長按效果與手機觸控控制，已發布 WebGL 網頁版。

- 原始碼：https://github.com/psplover16/Unity_ChildrenDownStairs
- 網頁版：https://psplover16.github.io/Unity_ChildrenDownStairs/

### 8. 刑事教室 LinLaw（PHP + MySQL）
職訓結訓專題，前後端未分離的 PHP + MySQL 全端網站，結合法律系背景：刑法條文依條號與內容搜尋、最新消息輪播、訪客留言、管理員登入與後台（輪播上傳、帳號管理、留言管理），Bootstrap + jQuery 前端。原主機與資料庫失效後，以原始碼反推資料表結構、用刑法 JSON 重建資料並重新部署。

- 原始碼：https://github.com/psplover16/LinLaw
- Demo：https://linlaw.kesug.com/

## 其他作品

- **南京之旅離線手冊 PWA** — 7 天行程離線手冊，Service Worker 離線快取、日期分頁、大字體模式，純 HTML / CSS / JavaScript。
  原始碼：https://github.com/psplover16/nanjin_data ｜ Demo：https://psplover16.github.io/nanjin_data/
- **機械錶自動上鍊盒** — Arduino 控制馬達，每日約 1086 圈上鍊動作，實體開關切換正常 / 高速模式。
  原始碼：https://github.com/psplover16/Arduino_AutomaticWindingBox/tree/feature/new_wifi_ctrl
- **AI 2D 遊戲素材展示** — AI 生成怪物圖集與逐招動畫展示頁，多家族素材管理與延遲載入，發布於 GitHub Pages。
  原始碼：https://github.com/psplover16/skill_show
- **Canvas 球體碰撞與融合效果** — HTML5 Canvas 練習，球體碰撞與 metaballs 融合動畫。
  原始碼：https://github.com/psplover16/Canvas_Metaballs
- **深空食場（AI 協作小說）** — 與 AI 協作撰寫的長篇小說，多冊合訂與統一檢查報告，文件工程管理。
  原始碼：https://github.com/psplover16/deep-space-food-field/tree/setup/project-structure

## 開發方式

- **SDD 規格驅動開發**：先寫規格與驗收標準，再以 AI 工具（Spectra / Claude / Codex）協作實作，搭配單元測試與 E2E 驗證。
- **舊系統維運與重構**：多次負責 AngularJS / jQuery 舊系統維護與漸進式轉型至 Vue，重視穩定度與可維護性。
- **跨部門協作**：長期與 PM、UI/UX、後端、行銷、美術協作，熟悉 API 規格確認與時程控管。

## 聯絡方式

- GitHub：https://github.com/psplover16
