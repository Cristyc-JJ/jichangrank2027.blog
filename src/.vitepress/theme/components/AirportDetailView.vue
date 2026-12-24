<script setup lang="ts">
import { computed } from 'vue';
import { AIRPORT_BY_SLUG, applyRandomRegisterUrl } from '../../../data/airports';
import { PACKAGES } from '../../../data/packages';

const props = defineProps<{ slug: string }>();
const a = computed(() => AIRPORT_BY_SLUG[props.slug]);
const pkgs = computed(() => PACKAGES.filter(p => p.airportSlug === props.slug));
</script>

<template>
  <div v-if="a" style="margin-bottom: 28px;">
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap; padding: 22px; border-radius: 26px; background: var(--og-pearl); margin-bottom: 20px;">
      <div style="display: flex; align-items: center; gap: 16px;">
        <div class="og-logo-box" style="width: 64px; height: 64px; border-radius: 20px;">
          <img :src="a.logo" :alt="`${a.name} ${a.nameEn} Logo`" width="50" height="50" />
        </div>
        <div>
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <span class="og-badge" :class="a.verificationStatus === '部分核验' ? 'og-badge-dark' : 'og-badge-mist'">
              {{ a.verificationStatus }}
            </span>
            <span v-if="a.isFeatured" class="og-badge og-badge-dark">商业主推 · 推广披露</span>
            <span class="og-badge og-badge-soft">核验：{{ a.lastVerified }}</span>
          </div>
          <p style="margin: 8px 0 0; font-size: 13.5px; color: var(--og-slate);">{{ a.tagline }}</p>
        </div>
      </div>
      <div style="display: flex; gap: 10px; flex-wrap: wrap;">
        <a
          :href="a.registerUrl"
          target="_blank"
          rel="sponsored noopener noreferrer"
          class="og-btn og-btn-dark"
          style="text-decoration: none; color: #fff;"
          @click="applyRandomRegisterUrl($event, a.registerUrl, a.registerUrls)"
          @auxclick="applyRandomRegisterUrl($event, a.registerUrl, a.registerUrls)"
        >
          官方注册入口 ↗
        </a>
        <a href="/airports/compare/" class="og-btn og-btn-glass" style="text-decoration: none;">加入横向对比</a>
      </div>
    </div>

    <div v-if="a.commercialDisclosure" style="padding: 16px 20px; border-radius: 20px; background: var(--og-ink); color: rgba(255,255,255,0.88); font-size: 13.5px; margin-bottom: 20px;">
      <strong style="color: #fff;">推广合作披露：</strong>{{ a.commercialDisclosure }}
    </div>

    <div class="og-meta-grid" style="margin-bottom: 20px;">
      <div class="og-meta-cell"><div class="og-meta-k">直接月付参考价</div><div class="og-meta-v">{{ a.monthlyRefPrice !== null ? `¥${a.monthlyRefPrice}/月起` : '待核验' }}</div></div>
      <div class="og-meta-cell"><div class="og-meta-k">年付折算参考</div><div class="og-meta-v">{{ a.annualEquivPrice !== null ? `约 ¥${a.annualEquivPrice}/月` : '无公开核验' }}</div></div>
      <div class="og-meta-cell"><div class="og-meta-k">入门流量</div><div class="og-meta-v">{{ a.entryTraffic }}</div></div>
      <div class="og-meta-cell"><div class="og-meta-k">线路定位</div><div class="og-meta-v">{{ a.lineType }}</div></div>
      <div class="og-meta-cell"><div class="og-meta-k">节点数量</div><div class="og-meta-v">{{ a.nodeCount }}</div></div>
      <div class="og-meta-cell"><div class="og-meta-k">支付方式</div><div class="og-meta-v">{{ a.paymentVerified ? a.paymentMethods.join(' / ') : '待核验' }}</div></div>
      <div class="og-meta-cell"><div class="og-meta-k">设备限制</div><div class="og-meta-v">{{ a.deviceLimit }}</div></div>
      <div class="og-meta-cell"><div class="og-meta-k">成立时间</div><div class="og-meta-v">{{ a.establishedDate }}</div></div>
    </div>

    <div v-if="pkgs.length" class="og-grid-2" style="margin-top: 16px;">
      <div v-for="p in pkgs" :key="p.id" style="padding: 20px; border-radius: 22px; background: var(--og-pearl); box-shadow: var(--og-shadow-inset);">
        <div style="font-size: 12px; color: var(--og-muted); margin-bottom: 4px;">{{ p.cycle }} · {{ p.traffic }}</div>
        <div style="font-size: 16px; font-weight: 800; color: var(--og-obsidian); margin-bottom: 6px;">{{ p.packageName }}</div>
        <div style="font-size: 22px; font-weight: 800; color: var(--og-obsidian); letter-spacing: -0.02em; margin-bottom: 8px;">{{ p.priceDisplay }}</div>
        <div style="font-size: 12.5px; color: var(--og-slate);">{{ p.discountRule }}</div>
      </div>
    </div>
  </div>
</template>
