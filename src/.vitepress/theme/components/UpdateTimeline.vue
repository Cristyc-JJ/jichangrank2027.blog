<script setup lang="ts">
import { UPDATE_LOGS } from '../../../data/updates';
</script>

<template>
  <section class="og-section">
    <div class="og-section-head">
      <div>
        <div class="og-eyebrow">CHANGELOG & VERIFICATION</div>
        <h2 class="og-section-title">最新资料更新记录</h2>
        <p class="og-section-desc">真实记录品牌档案录入、套餐口径区分、Logo 核验及待补充字段状态变更。</p>
      </div>
      <a href="/airports/updates/" class="og-btn og-btn-sm og-btn-glass">查看全部记录 →</a>
    </div>

    <div class="og-timeline">
      <div v-for="log in UPDATE_LOGS" :key="log.id" class="og-timeline-item">
        <div class="og-timeline-date">{{ log.date }}</div>
        <div>
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 4px;">
            <span class="og-chip">{{ log.type }}</span>
            <strong style="font-size: 14px; color: var(--og-obsidian);">
              <a v-if="log.airportSlug" :href="`/airports/${log.airportSlug}/`" style="color: inherit;">{{ log.airportName }}</a>
              <span v-else>{{ log.airportName }}</span>
            </strong>
            <span style="font-size: 12.5px; color: var(--og-muted);">· {{ log.field }}</span>
          </div>
          <div style="font-size: 13px; color: var(--og-slate);">
            变更前：{{ log.before }} → 变更后：{{ log.after }}
          </div>
        </div>
        <span class="og-badge" :class="log.status === '已核验' ? 'og-badge-dark' : 'og-badge-mist'">{{ log.status }}</span>
      </div>
    </div>
  </section>
</template>
