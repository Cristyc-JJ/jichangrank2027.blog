<script setup lang="ts">
import { AIRPORT_BY_SLUG, AIRPORTS, applyRandomRegisterUrl } from '../../../data/airports';
import { UPDATE_LOGS } from '../../../data/updates';

const edge = AIRPORT_BY_SLUG.edgenova;
const popularBrands = AIRPORTS.slice(0, 5);
const recentLogs = UPDATE_LOGS.slice(0, 3);
</script>

<template>
  <aside class="og-sidebar" aria-label="排行榜侧边栏">
    <!-- 1. 边缘节点重点推荐（唯一商业主推） -->
    <div class="og-side-card is-obsidian">
      <div class="og-side-title">商业重点推荐 · 已披露</div>
      <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
        <div class="og-logo-box" style="width: 44px; height: 44px; border-radius: 14px;">
          <img :src="edge.logo" :alt="edge.name" width="34" height="34" />
        </div>
        <div>
          <div style="font-size: 16px; font-weight: 800;">{{ edge.name }}</div>
          <div style="font-size: 11.5px; color: rgba(255,255,255,0.62);">{{ edge.nameEn }}</div>
        </div>
      </div>
      <p style="margin: 0 0 12px; font-size: 12.5px; line-height: 1.6; color: rgba(255,255,255,0.74);">
        限时体验月付 <strong>¥15/月</strong>；年付优惠 45GB/月用券折算约 <strong>¥5.9/月</strong>（非直接月付价）。
      </p>
      <div style="display: grid; gap: 8px;">
        <a
          :href="edge.registerUrl"
          target="_blank"
          rel="sponsored noopener noreferrer"
          class="og-btn og-btn-sm og-btn-white"
          @click="applyRandomRegisterUrl($event, edge.registerUrl, edge.registerUrls)"
          @auxclick="applyRandomRegisterUrl($event, edge.registerUrl, edge.registerUrls)"
        >官方注册入口 ↗</a>
        <a :href="`/airports/${edge.slug}/`" class="og-btn og-btn-sm og-btn-glass-dark">完整品牌档案</a>
      </div>
    </div>

    <!-- 2. 2027 排行榜快捷入口 -->
    <div class="og-side-card">
      <div class="og-side-title">2027 排行榜入口</div>
      <ul class="og-side-list">
        <li><a href="/rankings/"><span>综合榜</span><span>→</span></a></li>
        <li><a href="/rankings/value/"><span>性价比榜</span><span>→</span></a></li>
        <li><a href="/rankings/stability/"><span>稳定性观察榜</span><span>→</span></a></li>
        <li><a href="/rankings/beginner/"><span>新手推荐榜</span><span>→</span></a></li>
      </ul>
    </div>

    <!-- 3. 热门品牌档案 -->
    <div class="og-side-card">
      <div class="og-side-title">品牌档案速览</div>
      <ul class="og-side-list">
        <li v-for="b in popularBrands" :key="b.id">
          <a :href="`/airports/${b.slug}/`">
            <span>{{ b.name }}</span>
            <span style="font-size: 12px; color: var(--og-muted);">{{ b.monthlyRefPrice ? `¥${b.monthlyRefPrice}/月` : '待核验' }}</span>
          </a>
        </li>
      </ul>
    </div>

    <!-- 4. 套餐价格入口 -->
    <div class="og-side-card">
      <div class="og-side-title">套餐价格入口</div>
      <ul class="og-side-list">
        <li><a href="/packages/monthly/"><span>月付套餐</span><span>→</span></a></li>
        <li><a href="/packages/annual/"><span>年付折算套餐</span><span>→</span></a></li>
        <li><a href="/packages/large-traffic/"><span>大流量 / 不限时</span><span>→</span></a></li>
        <li><a href="/packages/compare/"><span>性价比计算说明</span><span>→</span></a></li>
      </ul>
    </div>

    <!-- 5. 最新资料更新 -->
    <div class="og-side-card">
      <div class="og-side-title">最新资料更新</div>
      <div style="display: grid; gap: 10px;">
        <div v-for="log in recentLogs" :key="log.id" style="padding: 10px 12px; border-radius: 14px; background: var(--og-pearl);">
          <div style="font-size: 11px; font-family: var(--og-mono); color: var(--og-muted);">{{ log.date }}</div>
          <div style="font-size: 12.5px; font-weight: 700; color: var(--og-ink); margin: 2px 0;">{{ log.airportName }}</div>
          <div style="font-size: 12px; color: var(--og-slate);">{{ log.field }}</div>
        </div>
      </div>
    </div>

    <!-- 6. 本页目录 -->
    <div class="og-side-card">
      <div class="og-side-title">本页目录</div>
      <ul class="og-side-list">
        <li><a href="#full-ranking"><span>全量机场排行榜</span><span>↓</span></a></li>
        <li><a href="#ranking-filters"><span>高级筛选器</span><span>↓</span></a></li>
        <li><a href="#home-spotlight"><span>重点推荐披露</span><span>↓</span></a></li>
        <li><a href="#home-brands"><span>12 家品牌矩阵</span><span>↓</span></a></li>
        <li><a href="#home-packages"><span>套餐价格数据库</span><span>↓</span></a></li>
        <li><a href="#home-clients"><span>客户端与 AI</span><span>↓</span></a></li>
        <li><a href="#home-updates"><span>最新资料更新</span><span>↓</span></a></li>
      </ul>
    </div>
  </aside>
</template>
