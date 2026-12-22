<script setup lang="ts">
import { AIRPORTS } from '../../../data/airports';
import { PACKAGES } from '../../../data/packages';
import { SITE_META } from '../../../data/site';

const totalBrands = AIRPORTS.length;
const totalArchives = AIRPORTS.length;
const totalPackages = PACKAGES.length;
</script>

<template>
  <section class="og-hero">
    <div class="og-hero-aura" aria-hidden="true" />
    <div class="og-container og-hero-inner">
      <div class="og-hero-kicker">
        <span>{{ SITE_META.brandEn }}</span>
        <span>·</span>
        <span>OBSIDIAN GLASS V2.0</span>
      </div>

      <h1>2027机场排行榜</h1>
      <p class="og-hero-subtitle">2027机场推荐与品牌评测平台</p>
      <p class="og-hero-desc">
        汇总机场品牌、套餐价格、公开产品资料及选购信息，通过完整榜单与透明评价体系，帮助用户了解和比较不同机场服务。
      </p>

      <div class="og-hero-actions">
        <a href="#full-ranking" class="og-btn og-btn-white">查看完整机场排行榜</a>
        <a href="/airports/" class="og-btn og-btn-glass-dark">浏览 12 家机场品牌</a>
        <a href="/packages/compare/" class="og-btn og-btn-glass-dark">机场套餐比较</a>
      </div>

      <div class="og-hero-stats" aria-label="平台真实收录数据">
        <div class="og-stat">
          <div class="og-stat-value">{{ totalBrands }}</div>
          <div class="og-stat-label">已收录品牌数量</div>
        </div>
        <div class="og-stat">
          <div class="og-stat-value">{{ totalArchives }}</div>
          <div class="og-stat-label">已建立品牌档案</div>
        </div>
        <div class="og-stat">
          <div class="og-stat-value">{{ totalPackages }}</div>
          <div class="og-stat-label">已整理套餐数量</div>
        </div>
        <div class="og-stat">
          <div class="og-stat-value is-date">{{ SITE_META.lastVerifiedDate }}</div>
          <div class="og-stat-label">最近资料核验日期</div>
        </div>
      </div>
    </div>
  </section>
</template>
