<script setup lang="ts">
const guides = [
  { title: '新手第一次购买机场需要注意什么？', desc: '从月付试错、核验套餐口径到下载官方客户端的完整避坑流程。', href: '/guides/beginner-checklist/', tag: '新手必读' },
  { title: '机场月付和年付有什么区别？', desc: '如何正确区分直接月付价格与年付总价折算价，评估预付风险。', href: '/guides/monthly-vs-annual/', tag: '价格透明' },
  { title: '机场套餐流量应该如何选择？', desc: '根据网页浏览、AI 对话与影音需求估算 45GB / 100GB / 250GB 档位。', href: '/guides/traffic-guide/', tag: '选购指南' },
  { title: '机场客户端安装与订阅导入教程', desc: '覆盖 Clash Verge Rev、Shadowrocket、Stash、v2rayN、v2rayNG 等主流工具。', href: '/guides/tutorials/', tag: '实操教程' },
  { title: '如何判断机场退款政策与设备限制？', desc: '付款前核实并发设备数、流量重置规则及退款免责条款。', href: '/guides/refund-guide/', tag: '消费保护' },
  { title: '如何识别不合理的机场宣传？', desc: '警惕虚假测速截图、夸张节点数承诺与混淆折算价的营销话术。', href: '/guides/avoid-hype/', tag: '信息核验' },
];
</script>

<template>
  <section class="og-section">
    <div class="og-section-head">
      <div>
        <div class="og-eyebrow">BUYING GUIDES</div>
        <h2 class="og-section-title">机场选购指南</h2>
        <p class="og-section-desc">围绕真实选购问题建立知识库，作为排行榜的数据补充与决策辅助。</p>
      </div>
      <a href="/guides/" class="og-btn og-btn-sm og-btn-glass">进入知识中心 →</a>
    </div>
    <div class="og-grid-3">
      <a v-for="g in guides" :key="g.href" :href="g.href" class="og-card" style="display: flex; flex-direction: column; gap: 10px; color: inherit;">
        <span class="og-badge og-badge-soft" style="width: fit-content;">{{ g.tag }}</span>
        <h3 style="margin: 0; font-size: 16.5px; font-weight: 800; color: var(--og-obsidian); line-height: 1.4;">{{ g.title }}</h3>
        <p style="margin: 0; font-size: 13.5px; color: var(--og-slate); flex: 1;">{{ g.desc }}</p>
        <span style="font-size: 13px; font-weight: 700; color: var(--og-obsidian);">阅读指南 →</span>
      </a>
    </div>
  </section>
</template>
