<script setup lang="ts">
import { computed, ref } from 'vue';
import { GUIDE_GROUPS, GUIDE_INDEX } from '../../../data/guides';

const activeGroup = ref('全部');
const query = ref('');

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return GUIDE_INDEX.filter((g) => {
    if (activeGroup.value !== '全部' && g.group !== activeGroup.value) return false;
    if (q && !`${g.title} ${g.desc} ${g.group}`.toLowerCase().includes(q)) return false;
    return true;
  });
});
</script>

<template>
  <section class="og-section" style="padding-top: 12px;">
    <div class="og-filter-panel">
      <div class="og-filter-top" style="margin-bottom: 10px;">
        <input v-model="query" type="search" class="og-input" placeholder="搜索 50+ 篇机场选购、套餐、品牌评估、客户端与排障指南..." />
        <span class="og-badge og-badge-soft">共 {{ filtered.length }} 篇</span>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 6px;">
        <button
          type="button"
          class="og-btn og-btn-sm"
          :class="activeGroup === '全部' ? 'og-btn-dark' : 'og-btn-glass'"
          style="height: 32px; padding: 0 13px; font-size: 12.5px;"
          @click="activeGroup = '全部'"
        >全部专题（{{ GUIDE_INDEX.length }}）</button>
        <button
          v-for="grp in GUIDE_GROUPS"
          :key="grp"
          type="button"
          class="og-btn og-btn-sm"
          :class="activeGroup === grp ? 'og-btn-dark' : 'og-btn-glass'"
          style="height: 32px; padding: 0 13px; font-size: 12.5px;"
          @click="activeGroup = grp"
        >{{ grp }}</button>
      </div>
    </div>

    <div class="og-grid-3">
      <a v-for="g in filtered" :key="g.href" :href="g.href" class="og-card" style="display: flex; flex-direction: column; gap: 10px; color: inherit;">
        <span class="og-badge og-badge-soft" style="width: fit-content;">{{ g.group }}</span>
        <h3 style="margin: 0; font-size: 16px; font-weight: 800; color: var(--og-obsidian); line-height: 1.4;">{{ g.title }}</h3>
        <p style="margin: 0; font-size: 13px; color: var(--og-slate); flex: 1; line-height: 1.65;">{{ g.desc }}</p>
        <span style="font-size: 12.5px; font-weight: 700; color: var(--og-obsidian);">阅读深度指南 →</span>
      </a>
    </div>
  </section>
</template>
