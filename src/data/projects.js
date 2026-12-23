export const categories = [
  { id: 'all', label: '全部作品' },
  { id: 'game', label: 'C# 與遊戲' },
  { id: 'web', label: '前端與全端' },
  { id: 'iot', label: 'IoT 與硬體' },
  { id: 'ai', label: 'AI 與其他' },
]

export const projects = [
  {
    id: 'unity-dungeon1',
    title: 'Unity 地下城打寶遊戲',
    tagline: 'C# 完整遊戲系統：城市 NPC、背包裝備、技能交易、BOSS 狀態機',
    description:
      'Unity 2022.3 開發的 2D 地下城打寶遊戲，C# 共 96 支腳本。含城市場景與 NPC 對話、背包與裝備拖曳、技能背包與交易、玩家素質計算、存檔、BGM 管理、敵人 AI 與機器人 BOSS 狀態機，以 ScriptableObject 管理物品、裝備與技能資料。',
    tech: ['C#', 'Unity 2022.3', 'ScriptableObject', '狀態機'],
    category: 'game',
    featured: true,
    source: 'https://github.com/psplover16/Unity_Dungeon1',
    demo: 'https://psplover16.github.io/Unity_Dungeon1/',
    demoNote: '首次載入約 80 MB，需稍候',
  },
  {
    id: 'yugioh-stock',
    title: '遊戲王卡片庫存管理系統',
    tagline: 'React + TypeScript CRUD 系統，Tauri 桌面版',
    description:
      '以 SDD（Spectra）流程開發的卡片庫存管理系統。React 19 + TypeScript + Redux Toolkit + React Router + Tailwind CSS，Tauri 打包桌面版，Express 本地資料伺服器提供 API，支援庫存表格 inline 編輯與選項管理。',
    tech: ['React 19', 'TypeScript', 'Redux Toolkit', 'Tauri', 'Express'],
    category: 'web',
    featured: true,
    source: 'https://github.com/psplover16/Spectra-React-YUGIOH-Stock',
  },
  {
    id: 'japanese',
    pwa: true,
    title: '日文學習網站',
    tagline: 'Vue 3 + TypeScript，SDD 開發、CI/CD 自動部署',
    description:
      '以 Spectra 配合 AI、以 SDD 規格驅動開發的日語練習網站。Vue 3 + TypeScript + Vite + PWA，導入 Vitest 單元測試、Playwright E2E、GitHub Actions CI 與 GitHub Pages staging / production 自動部署。PWA 可安裝至主畫面、離線練習。',
    tech: ['Vue 3', 'TypeScript', 'PWA', 'Vitest', 'Playwright', 'GitHub Actions'],
    category: 'web',
    featured: true,
    source: 'https://github.com/psplover16/Spectra-Learning-Japanese',
    demo: 'https://psplover16.github.io/Spectra-Learning-Japanese/staging/practice',
  },
  {
    id: 'slowy',
    pwa: true,
    title: 'Slowly 英文自學',
    tagline: '行動優先英語學習 PWA，SDD 開發',
    description:
      '行動優先（mobile-first）的英語學習 PWA，以 SDD 流程開發。Vue 3 Composition API + TypeScript strict + Vite 6 + Tailwind CSS，Vitest + Playwright 測試與 ESLint 規範。PWA 可安裝至主畫面、離線使用。',
    tech: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'PWA', 'Vitest'],
    category: 'web',
    featured: true,
    source: 'https://github.com/psplover16/Slowy_Learning_Eng/tree/dev',
    demo: 'https://psplover16.github.io/Slowy_Learning_Eng/staging/',
  },
  {
    id: 'iot-max7219',
    pwa: true,
    title: 'IoT LED 點陣顯示系統',
    tagline: 'ESP32 + Vue + MQTT 軟硬整合',
    description:
      'ESP32 驅動 16 模組 MAX7219 LED 點陣，透過 WiFi / MQTT 接收訊息即時顯示，整合 DHT11 溫濕度感測；前端以 Vue 3 + Pinia + MQTT.js + PWA 製作網頁控制介面，組成完整的 IoT 系統，控制介面為 PWA，可安裝至手機主畫面隨開隨控。',
    tech: ['ESP32', 'Arduino C++', 'MQTT', 'Vue 3', 'Pinia'],
    category: 'iot',
    featured: true,
    source: 'https://github.com/psplover16/IOT_MAX7219_WebCtrl',
    extraSource: { label: '硬體韌體', url: 'https://github.com/psplover16/IOT_Max7219' },
  },
  {
    id: 'debate',
    title: 'AI 雙人辯論觀賞網頁',
    tagline: '兩個 AI CLI 即時串流辯論',
    description:
      '輸入辯題並指定兩個本地 AI CLI 分別擔任正方與反方，瀏覽器內即時串流觀看逐字辯論（預設 8 回合含結辯）。純 ES module 前端 + Node.js bridge 串接 CLI，含回合狀態機、prompt 組裝與 localStorage 狀態保存，附 Vitest 測試。',
    tech: ['JavaScript', 'Node.js', '串流處理', '狀態機', 'Vitest'],
    category: 'ai',
    featured: true,
    source: 'https://github.com/psplover16/Spectra_Debate',
  },
  {
    id: 'children-downstairs',
    title: 'Unity 小朋友下樓梯',
    tagline: 'C# 經典下樓梯遊戲，WebGL 網頁版',
    description:
      'Unity 2020.3 開發的經典下樓梯遊戲：玩家移動、地板生成管理、2D 碰撞判定、受傷 / 死亡音效、長按效果與手機觸控控制，已發布 WebGL 網頁版。',
    tech: ['C#', 'Unity 2020.3', 'WebGL'],
    category: 'game',
    featured: true,
    source: 'https://github.com/psplover16/Unity_ChildrenDownStairs',
    demo: 'https://psplover16.github.io/Unity_ChildrenDownStairs/',
  },
  {
    id: 'linlaw',
    title: '刑事教室 LinLaw（PHP + MySQL）',
    tagline: '職訓結訓專題：刑法條文查詢與管理後台，結合法律背景',
    description:
      '前後端未分離的 PHP + MySQL 全端網站：刑法條文依條號與內容搜尋（402 項）、最新消息輪播、訪客留言、管理員登入與後台（輪播上傳、帳號管理、留言管理），Bootstrap + jQuery 前端。原主機與資料庫已失效，2026 年以原始碼反推資料表結構、用刑法 JSON 重建資料後重新部署上線。',
    tech: ['PHP', 'MySQL', 'PDO', 'Bootstrap', 'jQuery'],
    category: 'web',
    featured: true,
    source: 'https://github.com/psplover16/LinLaw',
    demo: 'https://linlaw.kesug.com/',
  },
  {
    id: 'nanjin',
    pwa: true,
    title: '南京之旅離線手冊 PWA',
    tagline: '離線快取行程手冊，大字體模式',
    description:
      '7 天行程離線手冊，Service Worker 離線快取、日期分頁切換、長輩大字體模式，純 HTML / CSS / JavaScript 實作，PWA 可安裝至主畫面，旅途中無網路也能查行程。',
    tech: ['JavaScript', 'PWA', 'Service Worker'],
    category: 'web',
    featured: false,
    source: 'https://github.com/psplover16/nanjin_data',
    demo: 'https://psplover16.github.io/nanjin_data/',
  },
  {
    id: 'winding-box',
    title: '機械錶自動上鍊盒',
    tagline: 'Arduino 馬達控制，雙模式切換',
    description:
      'Arduino 控制馬達進行自動上鍊，每日約 1086 圈，實體開關切換正常 / 高速模式，含驅動電路與電源共地設計。',
    tech: ['Arduino', 'C++', '馬達控制'],
    category: 'iot',
    featured: false,
    source: 'https://github.com/psplover16/Arduino_AutomaticWindingBox/tree/feature/new_wifi_ctrl',
  },
  {
    id: 'skill-show',
    title: 'AI 2D 遊戲素材展示',
    tagline: 'AI 生成怪物圖集與逐招動畫展示頁',
    description:
      'AI 生成怪物素材的展示網站：多家族怪物圖集、每隻怪物逐招動畫瀏覽、家族延遲載入，發布於 GitHub Pages，供遊戲開發協作挑選與驗收。',
    tech: ['JavaScript', 'AI 美術管線', 'GitHub Pages'],
    category: 'ai',
    featured: false,
    source: 'https://github.com/psplover16/skill_show',
  },
  {
    id: 'canvas',
    title: 'Canvas 球體碰撞與融合效果',
    tagline: 'HTML5 Canvas 圖形程式練習',
    description: 'Canvas 球體碰撞物理與 metaballs 融合效果動畫，純 HTML / JavaScript 實作。',
    tech: ['Canvas', 'JavaScript'],
    category: 'ai',
    featured: false,
    source: 'https://github.com/psplover16/Canvas_Metaballs',
  },
  {
    id: 'novel',
    title: '深空食場（AI 協作小說）',
    tagline: 'AI 協作長篇小說與文件工程',
    description:
      '與 AI 協作撰寫的長篇小說，多冊合訂本與統一檢查報告，以文件工程方式管理設定、章節與一致性檢查。',
    tech: ['AI 協作', 'Markdown'],
    category: 'ai',
    featured: false,
    source: 'https://github.com/psplover16/deep-space-food-field/tree/setup/project-structure',
  },
]

export const skills = [
  { area: '前端框架', tech: 'Vue 2 / Vue 3、Vuex、Pinia、Vue Router、React、Redux Toolkit', level: '商業專案主力，6 年' },
  { area: '語言', tech: 'JavaScript、TypeScript、HTML、CSS / Sass', level: '商業專案主力' },
  { area: '資料視覺化 / 即時通訊', tech: 'ECharts、WebSocket、MQTT', level: '商業與個人專案實作' },
  { area: 'C# / 遊戲', tech: 'C#、Unity（2020.3 / 2022.3）、ScriptableObject、狀態機', level: '自學，個人專案實作' },
  { area: '後端 / 資料庫', tech: 'Node.js（Express）、MySQL、Java', level: '個人專案與課程基礎' },
  { area: 'PWA / 離線應用', tech: 'Service Worker、離線快取、可安裝至主畫面（日文學習、英文自學、南京手冊、IoT 控制）', level: '個人專案實作' },
  { area: '工程流程', tech: 'Git、GitHub Actions CI/CD、Vitest、Playwright、ESLint、SDD 規格驅動開發', level: '個人專案完整導入' },
  { area: '硬體 / IoT', tech: 'ESP32、Arduino、MAX7219 LED 點陣、DHT11 感測器', level: '個人專案實作' },
  { area: '證照', tech: '丙級網頁設計技術士（2019）', level: '' },
]

export const experience = [
  {
    company: '全曜財經資訊股份有限公司',
    role: '軟體工程師',
    period: '2024/06 – 2026/07',
    summary:
      'Vue 2 + Vuex + Vue Router 建構 SPA，B2B / B2C 財經產品前端開發與系統維運；舊系統漸進式重構、App WebView 與行銷活動頁、API 串接、追蹤埋點、線上 Log 分析與緊急修補。',
  },
  {
    company: '久益立數位科技有限公司',
    role: '研發主任工程師（管理 4 人以下）',
    period: '2021/11 – 2023/09',
    summary:
      '規劃專案架構、拆解組件分配協作、與 PM 控管時程、與後端確認 API 規格；AngularJS / jQuery 舊系統維護並轉型 Vue 3；Element Plus 企業管理後台、ECharts 營運報表、WebSocket 即時雙向同步。',
  },
  {
    company: '天坦科技股份有限公司',
    role: '前端工程師',
    period: '2020/04 – 2021/10',
    summary: 'Vue 2 形象網頁與內部系統、ECharts 數據圖表、後端 API 串接與 AJAX 資料處理。',
  },
  {
    company: '宇禾數位股份有限公司',
    role: '前端工程師',
    period: '2019/09 – 2020/03',
    summary:
      '牙科診所數位化平台：多身分註冊登入與權限管理（醫師 / 技工 / 技工所配對）、牙周檢查數據數位化與圖像導出、ECharts 院長營運圖表。',
  },
]
