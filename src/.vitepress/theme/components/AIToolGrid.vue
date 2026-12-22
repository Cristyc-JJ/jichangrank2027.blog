<script setup lang="ts">
import { computed, ref } from 'vue';
import { AI_TOOLS } from '../../../data/ai-tools';

const props = withDefaults(defineProps<{
  limit?: number;
  showHeading?: boolean;
}>(), {
  limit: 20,
  showHeading: true,
});

const category = ref('全部');
const categories = ['全部', '通用对话', 'AI 编程', '图像与视频', '效率与搜索', '音频与音乐'];

const items = computed(() => {
  const list = category.value === '全部' ? AI_TOOLS : AI_TOOLS.filter(t => t.category === category.value);
  return list.slice(0, props.limit);
});
</script>

<template>
  <section class="og-section">
    <div v-if="showHeading" class="og-section-head">
      <div>
        <div class="og-eyebrow">AI TOOLS DIRECTORY</div>
        <h2 class="og-section-title">AI 工具中心</h2>
        <p class="og-section-desc">整理主流 AI 产品官方 Logo、所属公司、核心用途与访问提示。</p>
      </div>
      <a href="/ai/" class="og-btn og-btn-sm og-btn-glass">浏览全部 AI 工具 →</a>
    </div>

    <div class="og-tabs">
      <button v-for="c in categories" :key="c" type="button" class="og-tab" :class="{ 'is-active': category === c }" @click="category = c">{{ c }}</button>
    </div>

    <div class="og-grid-4">
      <article v-for="t in items" :key="t.id" class="og-card" style="display: flex; flex-direction: column; gap: 10px;">
        <div style="display: flex; align-items: center; gap: 11px;">
          <img :src="t.logo" :alt="`${t.name} Logo`" class="og-tool-logo" width="46" height="46" loading="lazy" />
          <div style="min-width: 0;">
            <h3 style="margin: 0; font-size: 15.5px; font-weight: 800; color: var(--og-obsidian);">{{ t.name }}</h3>
            <div style="font-size: 12px; color: var(--og-muted);">{{ t.company }}</div>
          </div>
        </div>
        <span class="og-badge og-badge-soft" style="width: fit-content;">{{ t.category }}</span>
        <p style="margin: 0; font-size: 13px; color: var(--og-slate); flex: 1;">{{ t.summary }}</p>
        <div style="font-size: 11.5px; color: var(--og-muted);">平台：{{ t.platforms }}</div>
        <a :href="t.officialUrl" target="_blank" rel="noopener noreferrer" class="og-btn og-btn-sm og-btn-glass">官方网站 ↗</a>
      </article>
    </div>
  </section>
</template>
