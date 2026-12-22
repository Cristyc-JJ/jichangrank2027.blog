<script setup lang="ts">
import { computed, ref } from 'vue';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../../../data/faqs';

const props = withDefaults(defineProps<{
  categorySlug?: string;
  showCategoryTabs?: boolean;
}>(), {
  categorySlug: 'all',
  showCategoryTabs: true,
});

const activeCat = ref(props.categorySlug);
const query = ref('');
const openId = ref<string | null>(null);

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return FAQ_ITEMS.filter((item) => {
    if (activeCat.value !== 'all' && item.category !== activeCat.value) return false;
    if (q && !`${item.q} ${item.direct} ${item.detail}`.toLowerCase().includes(q)) return false;
    return true;
  });
});

function toggle(id: string) {
  openId.value = openId.value === id ? null : id;
}
</script>

<template>
  <section class="og-section" style="padding-top: 14px;">
    <div class="og-filter-panel">
      <div class="og-filter-top" style="margin-bottom: 10px;">
        <input
          v-model="query"
          type="search"
          class="og-input"
          placeholder="搜索 150+ 机场常见问题（例如：倍率、月付、订阅失效、小火箭、退款）..."
        />
        <span class="og-badge og-badge-soft">匹配 {{ filtered.length }} 题</span>
      </div>
      <div v-if="showCategoryTabs" style="display: flex; flex-wrap: wrap; gap: 6px;">
        <button
          type="button"
          class="og-btn og-btn-sm"
          :class="activeCat === 'all' ? 'og-btn-dark' : 'og-btn-glass'"
          style="height: 32px; padding: 0 13px; font-size: 12.5px;"
          @click="activeCat = 'all'"
        >全部（{{ FAQ_ITEMS.length }}）</button>
        <button
          v-for="cat in FAQ_CATEGORIES"
          :key="cat.slug"
          type="button"
          class="og-btn og-btn-sm"
          :class="activeCat === cat.slug ? 'og-btn-dark' : 'og-btn-glass'"
          style="height: 32px; padding: 0 13px; font-size: 12.5px;"
          @click="activeCat = cat.slug"
        >{{ cat.title }}</button>
      </div>
    </div>

    <div style="display: grid; gap: 12px;">
      <article
        v-for="item in filtered"
        :key="item.id"
        class="og-card"
        style="padding: 18px 22px;"
      >
        <button
          type="button"
          @click="toggle(item.id)"
          style="width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 14px; border: none; background: transparent; padding: 0; text-align: left; cursor: pointer; color: var(--og-obsidian);"
          :aria-expanded="openId === item.id"
        >
          <span style="font-size: 15.5px; font-weight: 800; line-height: 1.45;">{{ item.q }}</span>
          <span style="flex-shrink: 0; width: 28px; height: 28px; border-radius: 999px; background: var(--og-pearl); display: grid; place-items: center; font-weight: 700;">
            {{ openId === item.id ? '−' : '+' }}
          </span>
        </button>

        <div v-if="openId === item.id || query.trim().length > 0" style="margin-top: 12px; padding-top: 12px; background: var(--og-pearl); border-radius: 16px; padding: 14px 16px;">
          <p style="margin: 0 0 8px; font-size: 14.5px; font-weight: 700; color: var(--og-obsidian);">
            直接回答：{{ item.direct }}
          </p>
          <p style="margin: 0 0 8px; font-size: 13.8px; line-height: 1.72; color: var(--og-charcoal);">
            {{ item.detail }}
          </p>
          <p style="margin: 0 0 10px; font-size: 13px; color: var(--og-slate);">
            <strong>建议做法与注意：</strong>{{ item.action }}
          </p>
          <a :href="item.guideHref" class="og-badge og-badge-dark" style="text-decoration: none;">
            延伸阅读：{{ item.guideLabel }} →
          </a>
        </div>
      </article>
    </div>
  </section>
</template>
