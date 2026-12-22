<script setup lang="ts">
import { computed, ref } from 'vue';
import { AIRPORTS } from '../../../data/airports';

const selected = ref<string[]>(['edgenova', 'jilianyun', 'guangnian']);
const candidates = computed(() => AIRPORTS.filter(a => selected.value.includes(a.slug)));

function toggle(slug: string) {
  if (selected.value.includes(slug)) {
    if (selected.value.length > 1) selected.value = selected.value.filter(s => s !== slug);
  } else if (selected.value.length < 4) {
    selected.value = [...selected.value, slug];
  }
}
</script>

<template>
  <section class="og-section" style="padding-top: 12px;">
    <div class="og-filter-panel">
      <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 12px;">
        选择要横向对比的品牌（最多 4 家，已选 {{ selected.length }} 家）：
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        <button
          v-for="a in AIRPORTS"
          :key="a.slug"
          type="button"
          class="og-btn og-btn-sm"
          :class="selected.includes(a.slug) ? 'og-btn-dark' : 'og-btn-glass'"
          @click="toggle(a.slug)"
        >{{ a.name }}</button>
      </div>
    </div>

    <div class="og-table-wrap">
      <table class="og-table">
        <thead>
          <tr>
            <th style="width: 150px;">对比维度</th>
            <th v-for="a in candidates" :key="a.slug">
              <div style="display: flex; align-items: center; gap: 8px;">
                <img :src="a.logo" :alt="a.name" width="28" height="28" style="border-radius: 8px; object-fit: contain; background: #fff; padding: 2px;" />
                <span style="color: var(--og-obsidian);">{{ a.name }}</span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr><td>资料核验状态</td><td v-for="a in candidates" :key="a.slug">{{ a.verificationStatus }}</td></tr>
          <tr><td>商业主推披露</td><td v-for="a in candidates" :key="a.slug">{{ a.isFeatured ? '是（已披露）' : '否' }}</td></tr>
          <tr><td>直接月付参考价</td><td v-for="a in candidates" :key="a.slug" style="font-weight: 800;">{{ a.monthlyRefPrice !== null ? `¥${a.monthlyRefPrice}/月起` : '待核验' }}</td></tr>
          <tr><td>年付折算价</td><td v-for="a in candidates" :key="a.slug">{{ a.annualEquivPrice !== null ? `约 ¥${a.annualEquivPrice}/月（非月付）` : '无公开核验' }}</td></tr>
          <tr><td>入门流量</td><td v-for="a in candidates" :key="a.slug">{{ a.entryTraffic }}</td></tr>
          <tr><td>线路定位</td><td v-for="a in candidates" :key="a.slug">{{ a.lineType }}</td></tr>
          <tr><td>参考优惠码</td><td v-for="a in candidates" :key="a.slug"><code v-if="a.couponCode">{{ a.couponCode }}</code><span v-else>—</span></td></tr>
          <tr><td>节点数量</td><td v-for="a in candidates" :key="a.slug">{{ a.nodeCount }}</td></tr>
          <tr><td>测速 / 在线率</td><td v-for="a in candidates" :key="a.slug">{{ a.speedTestStatus }}</td></tr>
          <tr><td>退款规则</td><td v-for="a in candidates" :key="a.slug">{{ a.refundPolicy }}</td></tr>
          <tr><td>操作</td><td v-for="a in candidates" :key="a.slug"><a :href="`/airports/${a.slug}/`" style="font-weight: 700;">查看档案 →</a></td></tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
