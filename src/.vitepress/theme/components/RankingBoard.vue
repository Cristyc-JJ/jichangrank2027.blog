<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { getRankedAirports, RANKING_CATEGORY_META, type RankingCategory } from '../../../data/ranking';
import AirportCard from './AirportCard.vue';

const props = withDefaults(defineProps<{
  defaultCategory?: RankingCategory;
  pageSize?: number;
  showTabs?: boolean;
  showFilters?: boolean;
  heading?: string;
}>(), {
  defaultCategory: 'comprehensive',
  pageSize: 12,
  showTabs: true,
  showFilters: true,
  heading: '全量机场排行榜（12 家完整展示）',
});

const category = ref<RankingCategory>(props.defaultCategory);
const search = ref('');
const maxPrice = ref('all');
const cycle = ref('all');
const payment = ref('all');
const client = ref('all');
const region = ref('all');
const lineType = ref('all');
const traffic = ref('all');
const trial = ref('all');
const status = ref('all');
const currentPage = ref(1);
const mobileFiltersOpen = ref(false);

const categoryMeta = computed(() => RANKING_CATEGORY_META[category.value]);

const filtered = computed(() => {
  const base = getRankedAirports(category.value);
  return base.filter((a) => {
    const q = search.value.trim().toLowerCase();
    if (q) {
      const hay = `${a.name} ${a.nameEn} ${a.summary} ${a.lineType} ${a.couponCode || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (maxPrice.value !== 'all') {
      const limit = Number(maxPrice.value);
      if (a.monthlyRefPrice === null || a.monthlyRefPrice > limit) return false;
    }
    if (cycle.value !== 'all' && !a.billingCycles.includes(cycle.value as any)) return false;
    if (payment.value !== 'all') {
      if (payment.value === '待核验' && a.paymentVerified) return false;
      if (payment.value !== '待核验' && (!a.paymentVerified || !a.paymentMethods.includes(payment.value))) return false;
    }
    if (client.value !== 'all' && !a.clients.includes(client.value)) return false;
    if (region.value !== 'all') {
      if (region.value === '待核验' && a.regionsVerified) return false;
      if (region.value !== '待核验' && (!a.regionsVerified || !a.regions.includes(region.value))) return false;
    }
    if (lineType.value !== 'all' && a.lineCategory !== lineType.value) return false;
    if (traffic.value !== 'all') {
      if (traffic.value === 'known' && a.entryTraffic === '待核验') return false;
      if (traffic.value === 'pending' && a.entryTraffic !== '待核验') return false;
      if (traffic.value === '100plus') {
        const m = a.entryTraffic.match(/(\d+)GB/);
        if (!m || Number(m[1]) < 100) return false;
      }
    }
    if (trial.value !== 'all' && a.trialSupport !== trial.value) return false;
    if (status.value !== 'all' && a.status !== status.value) return false;
    return true;
  });
});

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / props.pageSize)));
const paginated = computed(() => {
  const start = (currentPage.value - 1) * props.pageSize;
  return filtered.value.slice(start, start + props.pageSize);
});

watch([category, search, maxPrice, cycle, payment, client, region, lineType, traffic, trial, status], () => {
  currentPage.value = 1;
});

function resetFilters() {
  search.value = '';
  maxPrice.value = 'all';
  cycle.value = 'all';
  payment.value = 'all';
  client.value = 'all';
  region.value = 'all';
  lineType.value = 'all';
  traffic.value = 'all';
  trial.value = 'all';
  status.value = 'all';
}
</script>

<template>
  <section id="full-ranking" class="og-section" style="padding-top: 12px;">
    <div class="og-section-head">
      <div>
        <div class="og-eyebrow">RANKING DATABASE</div>
        <h2 class="og-section-title">{{ heading }}</h2>
        <p class="og-section-desc">{{ categoryMeta.subtitle }}</p>
      </div>
      <div class="og-badge og-badge-soft">
        匹配 {{ filtered.length }} 家 · 第 {{ currentPage }}/{{ totalPages }} 页
      </div>
    </div>

    <div v-if="showTabs" class="og-tabs" role="tablist" aria-label="榜单分类切换">
      <button type="button" class="og-tab" :class="{ 'is-active': category === 'comprehensive' }" @click="category = 'comprehensive'">综合榜</button>
      <button type="button" class="og-tab" :class="{ 'is-active': category === 'value' }" @click="category = 'value'">性价比榜</button>
      <button type="button" class="og-tab" :class="{ 'is-active': category === 'stability' }" @click="category = 'stability'">稳定性榜</button>
      <button type="button" class="og-tab" :class="{ 'is-active': category === 'beginner' }" @click="category = 'beginner'">新手推荐榜</button>
    </div>

    <div class="og-basis-pill" :class="{ 'is-warn': categoryMeta.insufficientData }">
      <span>{{ categoryMeta.basis }}</span>
      <a href="/reviews/standards/" :style="{ color: categoryMeta.insufficientData ? '#fff' : 'var(--og-ink)', fontWeight: 700, whiteSpace: 'nowrap' }">
        查看评分规则 →
      </a>
    </div>

    <div v-if="showFilters" id="ranking-filters" class="og-filter-panel">
      <div class="og-filter-top">
        <input
          v-model="search"
          type="search"
          class="og-input"
          placeholder="搜索机场名称、英文名、线路类型或优惠码..."
        />
        <button
          type="button"
          class="og-btn og-btn-sm og-btn-glass og-filter-mobile-toggle"
          @click="mobileFiltersOpen = !mobileFiltersOpen"
        >
          {{ mobileFiltersOpen ? '收起筛选' : '展开筛选' }}
        </button>
        <button type="button" class="og-btn og-btn-sm og-btn-glass" @click="resetFilters">重置</button>
      </div>

      <div class="og-filter-grid" :class="{ 'is-collapsed': !mobileFiltersOpen }">
        <select v-model="maxPrice" class="og-select" aria-label="价格区间">
          <option value="all">价格区间：全部</option>
          <option value="15">直接月付 ≤ ¥15</option>
          <option value="18">直接月付 ≤ ¥18</option>
          <option value="22">直接月付 ≤ ¥22</option>
          <option value="25">直接月付 ≤ ¥25</option>
        </select>
        <select v-model="cycle" class="og-select" aria-label="付款周期">
          <option value="all">付款周期：全部</option>
          <option value="月付">支持月付</option>
          <option value="年付">支持年付</option>
          <option value="一次性">一次性流量包</option>
        </select>
        <select v-model="lineType" class="og-select" aria-label="线路类型">
          <option value="all">线路类型：全部</option>
          <option value="IPLC">IPLC 专线</option>
          <option value="IEPL">IEPL 专线</option>
          <option value="BGP">BGP 中转</option>
          <option value="多线混合">多线混合</option>
        </select>
        <select v-model="client" class="og-select" aria-label="客户端">
          <option value="all">客户端：全部</option>
          <option value="Clash Verge Rev">Clash Verge Rev</option>
          <option value="Shadowrocket">Shadowrocket</option>
          <option value="v2rayN">v2rayN</option>
          <option value="v2rayNG">v2rayNG</option>
          <option value="Stash">Stash</option>
          <option value="sing-box">sing-box</option>
        </select>
        <select v-model="traffic" class="og-select" aria-label="流量套餐">
          <option value="all">流量信息：全部</option>
          <option value="known">已公开流量配额</option>
          <option value="100plus">入门 ≥ 100GB/月</option>
          <option value="pending">流量待核验</option>
        </select>
        <select v-model="trial" class="og-select" aria-label="体验支持">
          <option value="all">体验支持：全部</option>
          <option value="支持体验月付">支持体验月付</option>
          <option value="暂未核验">暂未核验</option>
        </select>
        <select v-model="payment" class="og-select" aria-label="支付方式">
          <option value="all">支付方式：全部</option>
          <option value="待核验">待核验</option>
        </select>
        <select v-model="region" class="og-select" aria-label="节点地区">
          <option value="all">节点地区：全部</option>
          <option value="待核验">待核验</option>
        </select>
        <select v-model="status" class="og-select" aria-label="品牌资料状态">
          <option value="all">品牌状态：全部</option>
          <option value="正常收录">正常收录</option>
          <option value="资料待完善">资料待完善</option>
        </select>
      </div>
    </div>

    <div v-if="paginated.length > 0" class="og-rank-list">
      <AirportCard
        v-for="(item, idx) in paginated"
        :key="item.id"
        :airport="item"
        :rank="(currentPage - 1) * pageSize + idx + 1"
      />
    </div>
    <div v-else class="og-card" style="text-align: center; padding: 40px;">
      <p style="margin: 0 0 14px; color: var(--og-slate);">没有符合当前筛选条件的品牌，请放宽条件或重置筛选。</p>
      <button type="button" class="og-btn og-btn-sm og-btn-dark" @click="resetFilters">重置所有筛选</button>
    </div>

    <div v-if="totalPages > 1" class="og-pagination">
      <button type="button" class="og-btn og-btn-sm og-btn-glass" :disabled="currentPage <= 1" @click="currentPage--">上一页</button>
      <span style="font-size: 13px; color: var(--og-slate);">第 {{ currentPage }} / {{ totalPages }} 页</span>
      <button type="button" class="og-btn og-btn-sm og-btn-glass" :disabled="currentPage >= totalPages" @click="currentPage++">下一页</button>
    </div>
  </section>
</template>
