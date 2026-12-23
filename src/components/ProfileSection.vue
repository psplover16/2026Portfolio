<script setup>
import { skills, experience } from '../data/projects.js'
</script>

<template>
  <section class="profile">
    <h2>關於我</h2>
    <p class="intro">
      銘傳大學法律學系、企管系雙主修，職訓轉職投入軟體開發，至今逾 6 年實務經驗。
      歷經數位醫療、Web 平台與財經資訊產品開發，曾任研發主任工程師，負責架構規劃與 4 人以下小組分工。
      近年自學 C#（Unity 遊戲專案）與 SDD 規格驅動開發流程，期望將前端與系統維運經驗延伸至 .NET 後端開發。
    </p>
    <p class="honest">
      誠實說明：目前尚無 ASP.NET / .NET 商業專案經驗；C# 能力來自 Unity 個人專案，
      長期與後端團隊協作 API 規格，熟悉前後端串接與除錯流程。
    </p>

    <h3>技能</h3>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>領域</th><th>技術</th><th>程度</th></tr>
        </thead>
        <tbody>
          <tr v-for="s in skills" :key="s.area">
            <td class="area">{{ s.area }}</td>
            <td>{{ s.tech }}</td>
            <td class="level">{{ s.level }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3>工作經歷</h3>
    <div v-for="e in experience" :key="e.company" class="job">
      <div class="job-head">
        <strong>{{ e.company }} — {{ e.role }}</strong>
        <span class="period">{{ e.period }}</span>
      </div>
      <p>{{ e.summary }}</p>
    </div>

    <h3>開發方式</h3>
    <ul class="ways">
      <li><strong>SDD 規格驅動開發</strong>：先寫規格與驗收標準，再以 AI 工具協作實作，搭配單元測試與 E2E 驗證。本站即以此方式開發，規格見 repo 的 spec/SPEC.md。</li>
      <li><strong>舊系統維運與重構</strong>：多次負責 AngularJS / jQuery 舊系統維護與漸進式轉型至 Vue，重視穩定度與可維護性。</li>
      <li><strong>跨部門協作</strong>：長期與 PM、UI/UX、後端、行銷、美術協作，熟悉 API 規格確認與時程控管。</li>
    </ul>
  </section>
</template>

<style scoped>
.profile {
  margin-top: 56px;
  border-top: 1px solid var(--border);
  padding-top: 36px;
}
h2 {
  font-size: 1.5rem;
  margin: 0 0 14px;
}
h3 {
  font-size: 1.12rem;
  margin: 30px 0 12px;
}
.intro,
.honest {
  color: var(--muted);
  line-height: 1.75;
  margin: 0 0 10px;
}
.honest {
  font-size: 0.92rem;
  border-left: 3px solid var(--accent);
  padding-left: 12px;
}
.table-wrap {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.92rem;
}
th,
td {
  text-align: left;
  padding: 9px 10px;
  border-bottom: 1px solid var(--border);
  vertical-align: top;
}
th {
  color: var(--muted);
  font-weight: 600;
}
td.area {
  white-space: nowrap;
  font-weight: 600;
}
td.level {
  color: var(--muted);
  white-space: nowrap;
}
.job {
  margin-bottom: 16px;
}
.job-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px;
}
.period {
  color: var(--muted);
  font-size: 0.9rem;
}
.job p {
  margin: 6px 0 0;
  color: var(--muted);
  line-height: 1.7;
  font-size: 0.94rem;
}
.ways {
  margin: 0;
  padding-left: 20px;
  color: var(--muted);
  line-height: 1.75;
  font-size: 0.94rem;
}
</style>
