<script setup lang="ts">
import { computed, ref } from 'vue';
import { CLIENTS, type ClientPlatform } from '../../../data/clients';

const props = withDefaults(defineProps<{
  defaultPlatform?: string;
  limit?: number;
  showHeading?: boolean;
}>(), {
  defaultPlatform: '全部',
  limit: 12,
  showHeading: true,
});

const platform = ref(props.defaultPlatform);
const platforms = ['全部', 'Windows', 'macOS', 'Android', 'iOS', 'Linux', 'Router'];

const items = computed(() => {
  const list = platform.value === '全部'
    ? CLIENTS
    : CLIENTS.filter(c => c.platforms.includes(platform.value as ClientPlatform));
  return list.slice(0, props.limit);
});
</script>

<template>
  <section class="og-section">
    <div v-if="showHeading" class="og-section-head">
      <div>
        <div class="og-eyebrow">CLIENT HUB</div>
        <h2 class="og-section-title">客户端中心</h2>
        <p class="og-section-desc">收录 12 款主流开源与商店正版代理客户端，下载入口均指向官方发布页或官方商店。</p>
      </div>
      <a href="/clients/" class="og-btn og-btn-sm og-btn-glass">全部客户端 →</a>
    </div>

    <div class="og-tabs">
      <button v-for="p in platforms" :key="p" type="button" class="og-tab" :class="{ 'is-active': platform === p }" @click="platform = p">{{ p }}</button>
    </div>

    <div class="og-grid-3">
      <article v-for="c in items" :key="c.id" class="og-card" style="display: flex; flex-direction: column; gap: 12px;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <img v-if="c.logo" :src="c.logo" :alt="`${c.name} Logo`" class="og-tool-logo" width="46" height="46" loading="lazy" />
          <div v-else class="og-tool-logo-placeholder">Logo<br/>待补充</div>
          <div>
            <h3 style="margin: 0; font-size: 16px; font-weight: 800; color: var(--og-obsidian);">{{ c.name }}</h3>
            <div style="font-size: 12px; color: var(--og-muted);">内核：{{ c.core }}</div>
          </div>
        </div>
        <p style="margin: 0; font-size: 13.5px; color: var(--og-slate); flex: 1;">{{ c.summary }}</p>
        <div class="og-tag-row">
          <span v-for="p in c.platforms" :key="p" class="og-chip">{{ p }}</span>
        </div>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <a :href="c.officialUrl" target="_blank" rel="noopener noreferrer" class="og-btn og-btn-sm og-btn-dark">官方下载 ↗</a>
          <a :href="c.tutorialSlug" class="og-btn og-btn-sm og-btn-glass">导入教程</a>
        </div>
      </article>
    </div>
  </section>
</template>
