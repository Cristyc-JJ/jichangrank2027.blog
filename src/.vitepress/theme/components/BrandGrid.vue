<script setup lang="ts">
import { computed, ref } from 'vue';
import { AIRPORTS } from '../../../data/airports';

const query = ref('');
const initial = ref('ALL');
const status = ref('ALL');

const initials = computed(() => ['ALL', ...Array.from(new Set(AIRPORTS.map(a => a.initial))).sort()]);

const items = computed(() =>
  AIRPORTS.filter((a) => {
    const q = query.value.trim().toLowerCase();
    if (q && !`${a.name} ${a.nameEn} ${a.tagline}`.toLowerCase().includes(q)) return false;
    if (initial.value !== 'ALL' && a.initial !== initial.value) return false;
    if (status.value !== 'ALL' && a.verificationStatus !== status.value) return false;
    return true;
  })
);
</script>

<template>
  <section class="og-section">
    <div class="og-section-head">
      <div>
        <div class="og-eyebrow">BRAND DIRECTORY</div>
        <h2 class="og-section-title">机场品牌数据库（12 家）</h2>
        <p class="og-section-desc">每家品牌均建有独立资料档案，支持按名称、首字母与资料核验状态快速筛选。</p>
      </div>
      <a href="/airports/compare/" class="og-btn og-btn-sm og-btn-glass">进入品牌对比 →</a>
    </div>

    <div class="og-filter-panel">
      <div class="og-filter-top">
        <input v-model="query" type="search" class="og-input" placeholder="检索品牌名称..." />
        <select v-model="status" class="og-select" style="width: auto; min-width: 160px;" aria-label="资料状态">
          <option value="ALL">资料状态：全部</option>
          <option value="部分核验">部分核验</option>
          <option value="待核验">待核验</option>
        </select>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 6px;">
        <button
          v-for="ch in initials"
          :key="ch"
          type="button"
          class="og-btn og-btn-sm"
          :class="initial === ch ? 'og-btn-dark' : 'og-btn-glass'"
          style="height: 30px; padding: 0 12px; font-size: 12px;"
          @click="initial = ch"
        >{{ ch === 'ALL' ? '全部' : ch }}</button>
      </div>
    </div>

    <div class="og-grid-4">
      <a v-for="a in items" :key="a.id" :href="`/airports/${a.slug}/`" class="og-card" style="display: flex; flex-direction: column; gap: 12px; color: inherit;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <div class="og-logo-box" style="width: 44px; height: 44px; border-radius: 14px;">
            <img :src="a.logo" :alt="`${a.name} Logo`" width="34" height="34" loading="lazy" />
          </div>
          <div style="min-width: 0;">
            <div style="font-weight: 800; color: var(--og-obsidian); font-size: 15px;">{{ a.name }}</div>
            <div style="font-size: 12px; color: var(--og-muted);">{{ a.nameEn }}</div>
          </div>
        </div>
        <div style="font-size: 12.5px; color: var(--og-slate); flex: 1;">{{ a.lineType }}</div>
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px;">
          <span class="og-badge" :class="a.verificationStatus === '部分核验' ? 'og-badge-dark' : 'og-badge-mist'">
            {{ a.verificationStatus }}
          </span>
          <span style="font-size: 13.5px; font-weight: 800; color: var(--og-obsidian);">
            {{ a.monthlyRefPrice ? `¥${a.monthlyRefPrice}/月起` : '待核验' }}
          </span>
        </div>
      </a>
    </div>
  </section>
</template>
