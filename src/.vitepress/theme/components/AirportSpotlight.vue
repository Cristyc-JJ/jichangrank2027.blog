<script setup lang="ts">
import { AIRPORT_BY_SLUG, applyRandomRegisterUrl } from '../../../data/airports';

const edge = AIRPORT_BY_SLUG.edgenova;
</script>

<template>
  <section class="og-section">
    <div class="og-section-head">
      <div>
        <div class="og-eyebrow">COMMERCIAL SPOTLIGHT · 商业披露</div>
        <h2 class="og-section-title">重点商业推荐：边缘节点 EdgeNova</h2>
        <p class="og-section-desc">本站唯一重点商业主推品牌。以下单独披露合作关系、套餐折算规则与待核验信息。</p>
      </div>
    </div>

    <div class="og-spotlight">
      <div>
        <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 16px;">
          <div class="og-logo-box" style="width: 58px; height: 58px; border-radius: 18px;">
            <img :src="edge.logo" :alt="`${edge.name} Logo`" width="46" height="46" loading="lazy" />
          </div>
          <div>
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <h3 style="margin: 0; font-size: 26px; color: #fff; letter-spacing: -0.02em;">{{ edge.name }} {{ edge.nameEn }}</h3>
              <span class="og-badge og-badge-glass-dark">推广合作披露</span>
            </div>
            <p style="margin: 4px 0 0; font-size: 13.5px; color: rgba(255,255,255,0.65);">{{ edge.lineType }}</p>
          </div>
        </div>

        <p style="font-size: 14.5px; line-height: 1.74; color: rgba(255,255,255,0.82); margin: 0 0 16px;">
          {{ edge.summary }}
        </p>

        <div style="padding: 14px 18px; border-radius: 18px; background: rgba(255,255,255,0.07); font-size: 12.5px; color: rgba(255,255,255,0.74); margin-bottom: 20px;">
          <strong style="color: #fff;">商业关系披露：</strong>{{ edge.commercialDisclosure }}
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          <a
            :href="edge.registerUrl"
            target="_blank"
            rel="sponsored noopener noreferrer"
            class="og-btn og-btn-white"
            @click="applyRandomRegisterUrl($event, edge.registerUrl, edge.registerUrls)"
            @auxclick="applyRandomRegisterUrl($event, edge.registerUrl, edge.registerUrls)"
          >
            前往官方注册入口 ↗
          </a>
          <a :href="`/airports/${edge.slug}/`" class="og-btn og-btn-glass-dark">查看完整品牌档案</a>
        </div>
      </div>

      <div>
        <div class="og-spotlight-plan">
          <div style="font-size: 12px; color: rgba(255,255,255,0.62);">套餐一 · 限时体验月付</div>
          <div class="og-spotlight-price">¥15 / 月</div>
          <div style="font-size: 12.5px; color: rgba(255,255,255,0.76);">
            直接单月付款体验档，适合首次测试本地网络兼容性后再决定是否长期续费。
          </div>
        </div>
        <div class="og-spotlight-plan" style="margin-bottom: 0;">
          <div style="font-size: 12px; color: rgba(255,255,255,0.62);">套餐二 · 年付优惠套餐（45GB/月）</div>
          <div class="og-spotlight-price">折算约 ¥5.9 / 月</div>
          <div style="font-size: 12.5px; color: rgba(255,255,255,0.76);">
            <strong style="color: #fff;">重要说明：¥5.9/月为年付总价用券后的折算值，不是直接月付价格。</strong>
            参考优惠码：<code>{{ edge.couponCode }}</code>（请以官网实时结算为准）。
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
