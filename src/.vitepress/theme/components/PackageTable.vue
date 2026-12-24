<script setup lang="ts">
import { computed, ref } from 'vue';
import { applyRandomRegisterUrl } from '../../../data/airports';
import { PACKAGES } from '../../../data/packages';

const props = withDefaults(defineProps<{
  defaultCategory?: string;
  showHeading?: boolean;
}>(), {
  defaultCategory: '全部',
  showHeading: true,
});

const category = ref(props.defaultCategory);
const categories = ['全部', '月付', '年付', '一次性', '大流量'];

const filtered = computed(() => {
  if (category.value === '全部') return PACKAGES;
  if (category.value === '大流量') return PACKAGES.filter(p => p.category === '大流量');
  return PACKAGES.filter(p => p.cycle === category.value || p.category === category.value);
});
</script>

<template>
  <section class="og-section">
    <div v-if="showHeading" class="og-section-head">
      <div>
        <div class="og-eyebrow">PACKAGE DATABASE</div>
        <h2 class="og-section-title">套餐价格数据库</h2>
        <p class="og-section-desc">严格区分「直接月付价格」与「年付用券折算价格」，不同价格仅通过字号与字重建立层次。</p>
      </div>
      <a href="/packages/" class="og-btn og-btn-sm og-btn-glass">完整套餐页 →</a>
    </div>

    <div class="og-tabs">
      <button v-for="c in categories" :key="c" type="button" class="og-tab" :class="{ 'is-active': category === c }" @click="category = c">{{ c }}</button>
    </div>

    <div class="og-table-wrap">
      <table class="og-table">
        <thead>
          <tr>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>周期</th>
            <th>价格口径</th>
            <th>流量 / 有效期</th>
            <th>优惠码 / 规则</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="pkg in filtered" :key="pkg.id">
            <td>
              <a :href="`/airports/${pkg.airportSlug}/`" style="font-weight: 800; color: var(--og-obsidian);">
                {{ pkg.airportName }}
              </a>
            </td>
            <td style="font-weight: 500;">{{ pkg.packageName }}</td>
            <td>{{ pkg.cycle }}</td>
            <td>
              <div style="font-weight: 800; font-size: 14.5px; color: var(--og-obsidian);">{{ pkg.priceDisplay }}</div>
              <div v-if="pkg.isAnnualEquivalent" style="font-size: 11.5px; color: var(--og-slate);">年付总价折算，非直接月付</div>
            </td>
            <td>
              <div style="font-weight: 600;">{{ pkg.traffic }}</div>
              <div style="font-size: 12px; color: var(--og-muted);">{{ pkg.validity }}</div>
            </td>
            <td>
              <code v-if="pkg.couponCode" style="background: var(--og-white); padding: 2px 8px; border-radius: 999px; font-size: 12px;">{{ pkg.couponCode }}</code>
              <span v-else>—</span>
              <div style="font-size: 11.5px; color: var(--og-muted); max-width: 220px; margin-top: 3px;">{{ pkg.discountRule }}</div>
            </td>
            <td>
              <span class="og-badge" :class="pkg.verificationStatus === '部分核验' ? 'og-badge-dark' : 'og-badge-mist'">
                {{ pkg.verificationStatus }}
              </span>
            </td>
            <td>
              <a
                :href="pkg.registerUrl"
                target="_blank"
                rel="sponsored noopener noreferrer"
                class="og-btn og-btn-sm og-btn-glass"
                @click="applyRandomRegisterUrl($event, pkg.registerUrl, pkg.registerUrls)"
                @auxclick="applyRandomRegisterUrl($event, pkg.registerUrl, pkg.registerUrls)"
              >
                官方入口 ↗
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
