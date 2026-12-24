<script setup lang="ts">
import { applyRandomRegisterUrl } from '../../../data/airports';
import type { AirportRecord } from '../../../data/airports';

defineProps<{
  airport: AirportRecord;
  rank: number;
  categoryLabel?: string;
}>();
</script>

<template>
  <article
    class="og-rank-card"
    :class="{ 'is-rank-one': rank === 1 && airport.isFeatured }"
    :style="{ animationDelay: `${Math.min(rank - 1, 8) * 45}ms` }"
  >
    <div class="og-rank-rail">
      <span class="og-rank-label">RANK</span>
      <span class="og-rank-num">{{ String(rank).padStart(2, '0') }}</span>
      <span class="og-rank-mini">{{ airport.verificationStatus }}</span>
    </div>

    <div class="og-rank-body">
      <div class="og-rank-head">
        <div class="og-logo-box">
          <img :src="airport.logo" :alt="`${airport.name} ${airport.nameEn} Logo`" width="42" height="42" loading="lazy" />
        </div>
        <div style="min-width: 0;">
          <h3 class="og-rank-name">
            <a :href="`/airports/${airport.slug}/`">{{ airport.name }}</a>
            <span class="og-rank-en">{{ airport.nameEn }}</span>
          </h3>
        </div>
        <span v-if="airport.isFeatured" class="og-badge" :class="rank === 1 ? 'og-badge-glass-dark' : 'og-badge-dark'">
          商业主推 · 已披露
        </span>
        <span class="og-badge" :class="rank === 1 && airport.isFeatured ? 'og-badge-glass-dark' : 'og-badge-soft'">
          {{ airport.status }}
        </span>
      </div>

      <p class="og-rank-summary">{{ airport.summary }}</p>

      <div class="og-meta-grid">
        <div class="og-meta-cell">
          <div class="og-meta-k">直接月付参考</div>
          <div class="og-meta-v">
            {{ airport.monthlyRefPrice !== null ? `¥${airport.monthlyRefPrice} / 月起` : '待核验' }}
          </div>
        </div>
        <div class="og-meta-cell">
          <div class="og-meta-k">入门流量</div>
          <div class="og-meta-v">{{ airport.entryTraffic }}</div>
        </div>
        <div class="og-meta-cell">
          <div class="og-meta-k">套餐周期</div>
          <div class="og-meta-v">{{ airport.billingCycles.join(' / ') }}</div>
        </div>
        <div class="og-meta-cell">
          <div class="og-meta-k">线路 / 节点</div>
          <div class="og-meta-v">{{ airport.lineCategory }} · {{ airport.nodeCount }}</div>
        </div>
      </div>

      <div class="og-tag-row">
        <span v-if="airport.annualEquivPrice !== null" class="og-badge" :class="rank === 1 && airport.isFeatured ? 'og-badge-glass-dark' : 'og-badge-dark'">
          年付折算约 ¥{{ airport.annualEquivPrice }}/月（非直接月付）
        </span>
        <span v-if="airport.couponCode" class="og-chip">优惠码：{{ airport.couponCode }}</span>
        <span class="og-chip">客户端：{{ airport.clients.slice(0, 3).join(' / ') }}</span>
        <span class="og-chip">支付：{{ airport.paymentVerified ? airport.paymentMethods.join(' / ') : '待核验' }}</span>
        <span class="og-chip">已核验 {{ airport.verifiedItems.length }} 项</span>
      </div>
    </div>

    <div class="og-rank-cta">
      <p class="og-cta-note">
        {{ airport.isFeatured ? '含推广合作披露；年付折算价格须按年预付。' : '建议先查阅完整档案并核实待核验参数。' }}
      </p>
      <a
        :href="airport.registerUrl"
        target="_blank"
        rel="sponsored noopener noreferrer"
        class="og-btn og-btn-sm"
        :class="rank === 1 && airport.isFeatured ? 'og-btn-white' : 'og-btn-dark'"
        @click="applyRandomRegisterUrl($event, airport.registerUrl, airport.registerUrls)"
        @auxclick="applyRandomRegisterUrl($event, airport.registerUrl, airport.registerUrls)"
      >
        官方注册入口 ↗
      </a>
      <a
        :href="`/airports/${airport.slug}/`"
        class="og-btn og-btn-sm"
        :class="rank === 1 && airport.isFeatured ? 'og-btn-glass-dark' : 'og-btn-glass'"
      >
        查看完整档案
      </a>
    </div>
  </article>
</template>
