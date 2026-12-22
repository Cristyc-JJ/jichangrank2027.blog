<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { useData, useRoute } from 'vitepress';
import { NAV_ITEMS, SITE_META } from '../../data/site';

const { frontmatter, page } = useData();
const route = useRoute();

const mobileOpen = ref(false);
const searchOpen = ref(false);
const searchQuery = ref('');
const searchResults = ref<Array<{ url: string; title: string; excerpt: string }>>([]);
const searchStatus = ref<'idle' | 'loading' | 'ready' | 'unavailable'>('idle');
const articleToc = ref<Array<{ id: string; text: string }>>([]);
let pagefindApi: any = null;

const isHome = computed(() => frontmatter.value.layout === 'home' || route.path === '/');
const isDashboard = computed(() => frontmatter.value.layout === 'dashboard');
const surface = computed(() => {
  if (isHome.value) return 'home';
  if (route.path.startsWith('/airports/')) return 'archive';
  if (!isDashboard.value) return 'article';
  return 'default';
});

const breadcrumbs = computed(() => {
  if (isHome.value) return [];
  const parts = route.path.replace(/\.html$/, '').split('/').filter(Boolean);
  const labelMap: Record<string, string> = {
    rankings: '机场排行榜',
    airports: '机场品牌',
    packages: '套餐价格',
    reviews: '机场评测',
    clients: '客户端中心',
    ai: 'AI工具库',
    guides: '知识中心',
    faq: '常见问题',
    about: '关于本站',
  };
  const items: Array<{ label: string; href: string }> = [{ label: '首页', href: '/' }];
  let acc = '';
  parts.forEach((p, idx) => {
    acc += `/${p}`;
    const isLast = idx === parts.length - 1;
    items.push({
      label: isLast ? (page.value.title || labelMap[p] || p) : (labelMap[p] || p),
      href: isLast ? route.path : `${acc}/`,
    });
  });
  return items;
});

const docLinks = [
  { label: '2027 综合榜', href: '/rankings/' },
  { label: '性价比榜', href: '/rankings/value/' },
  { label: '稳定性观察榜', href: '/rankings/stability/' },
  { label: '新手推荐榜', href: '/rankings/beginner/' },
  { label: '全部品牌档案', href: '/airports/' },
  { label: '品牌横向对比', href: '/airports/compare/' },
  { label: '套餐价格数据库', href: '/packages/' },
  { label: '机场选购指南', href: '/reviews/buying-guide/' },
  { label: '评测与评分标准', href: '/reviews/standards/' },
  { label: '客户端使用教程', href: '/guides/tutorials/' },
  { label: '常见问题 FAQ', href: '/faq/' },
];

function isActive(href: string) {
  if (href === '/') return route.path === '/';
  return route.path.startsWith(href);
}

function collectToc() {
  if (typeof document === 'undefined') return;
  const headings = Array.from(document.querySelectorAll('.vp-doc h2'));
  articleToc.value = headings
    .filter((h) => h.id)
    .map((h) => ({ id: h.id, text: h.textContent?.replace(/#$/, '').trim() || '' }));
}

watch(() => route.path, async () => {
  mobileOpen.value = false;
  searchOpen.value = false;
  await nextTick();
  collectToc();
});

async function openSearch() {
  searchOpen.value = true;
  if (!pagefindApi && searchStatus.value === 'idle') {
    searchStatus.value = 'loading';
    try {
      const pfPath = '/pagefind/pagefind.js';
      pagefindApi = await import(/* @vite-ignore */ pfPath);
      await pagefindApi.init?.();
      searchStatus.value = 'ready';
    } catch {
      searchStatus.value = 'unavailable';
    }
  }
}

watch(searchQuery, async (val) => {
  const q = val.trim();
  if (!q || !pagefindApi) {
    searchResults.value = [];
    return;
  }
  const res = await pagefindApi.search(q);
  const hits = await Promise.all(res.results.slice(0, 12).map((r: any) => r.data()));
  searchResults.value = hits.map((h: any) => ({
    url: h.url,
    title: h.meta?.title || h.url,
    excerpt: h.excerpt || '',
  }));
});

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    searchOpen.value = false;
    mobileOpen.value = false;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openSearch();
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
  collectToc();
});
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>

<template>
  <div class="og-shell" :data-surface="surface">
    <div class="og-header-wrap">
      <header class="og-header" :class="{ 'is-dark': isHome }">
        <a href="/" class="og-brand" aria-label="2027机场榜首页">
          <span class="og-brand-mark">27</span>
          <span class="og-brand-text">
            <span class="og-brand-title">{{ SITE_META.brandName }}</span>
            <span class="og-brand-sub">{{ SITE_META.brandEn }}</span>
          </span>
        </a>

        <nav class="og-nav" aria-label="主导航">
          <div v-for="item in NAV_ITEMS" :key="item.href" class="og-nav-item">
            <a :href="item.href" class="og-nav-link" :class="{ 'is-active': isActive(item.href) }">
              {{ item.label }}
              <span v-if="'children' in item" class="og-caret">▾</span>
            </a>
            <div v-if="'children' in item" class="og-dropdown">
              <a v-for="sub in item.children" :key="sub.href" :href="sub.href">{{ sub.label }}</a>
            </div>
          </div>
        </nav>

        <div class="og-header-actions">
          <button type="button" class="og-search-btn" @click="openSearch" aria-label="全站搜索">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
            </svg>
            <span>搜索</span>
          </button>
          <button type="button" class="og-menu-toggle" @click="mobileOpen = true" aria-label="打开菜单">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div v-if="mobileOpen" class="og-mobile-drawer" @click.self="mobileOpen = false">
      <div class="og-mobile-panel" role="dialog" aria-label="移动端菜单">
        <div class="og-mobile-head">
          <strong style="font-size: 16px;">{{ SITE_META.brandName }}</strong>
          <button type="button" class="og-btn og-btn-sm og-btn-glass" @click="mobileOpen = false">关闭</button>
        </div>
        <div v-for="item in NAV_ITEMS" :key="item.href" class="og-mobile-group">
          <a :href="item.href" class="og-mobile-parent">{{ item.label }}<span>→</span></a>
          <div v-if="'children' in item" class="og-mobile-sub">
            <a v-for="sub in item.children" :key="sub.href" :href="sub.href">{{ sub.label }}</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Search Modal -->
    <div v-if="searchOpen" class="og-search-overlay" @click.self="searchOpen = false">
      <div class="og-search-modal" role="dialog" aria-label="全站搜索">
        <div class="og-search-modal-head">
          <strong>全站搜索（Pagefind）</strong>
          <button type="button" class="og-btn og-btn-sm og-btn-glass" @click="searchOpen = false">Esc</button>
        </div>
        <input
          v-model="searchQuery"
          type="search"
          class="og-search-input"
          placeholder="输入机场名称、套餐、客户端、AI 工具或选购问题..."
          autofocus
        />
        <div class="og-search-results">
          <p v-if="searchStatus === 'unavailable'" style="color: var(--og-muted); font-size: 13.5px; margin: 8px 0;">
            当前处于开发预览模式，Pagefind 索引将在构建后自动生成并启用。
          </p>
          <p v-else-if="searchQuery && searchResults.length === 0 && searchStatus === 'ready'" style="color: var(--og-muted); font-size: 13.5px; margin: 8px 0;">
            未找到与「{{ searchQuery }}」匹配的内容。
          </p>
          <a v-for="hit in searchResults" :key="hit.url" :href="hit.url" class="og-search-hit">
            <div style="font-weight: 700; margin-bottom: 4px;">{{ hit.title }}</div>
            <div style="font-size: 12.5px; color: var(--og-slate);" v-html="hit.excerpt" />
          </a>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <main v-if="isHome">
      <Content />
    </main>

    <main v-else-if="isDashboard" class="og-page-main">
      <div class="og-container">
        <nav class="og-breadcrumb" aria-label="面包屑">
          <template v-for="(bc, idx) in breadcrumbs" :key="bc.href">
            <a v-if="idx < breadcrumbs.length - 1" :href="bc.href">{{ bc.label }}</a>
            <span v-else>{{ bc.label }}</span>
            <span v-if="idx < breadcrumbs.length - 1">/</span>
          </template>
        </nav>
        <Content />
      </div>
    </main>

    <main v-else class="og-page-main">
      <div class="og-container">
        <nav class="og-breadcrumb" aria-label="面包屑">
          <template v-for="(bc, idx) in breadcrumbs" :key="bc.href">
            <a v-if="idx < breadcrumbs.length - 1" :href="bc.href">{{ bc.label }}</a>
            <span v-else>{{ bc.label }}</span>
            <span v-if="idx < breadcrumbs.length - 1">/</span>
          </template>
        </nav>
        <div class="og-article-layout">
          <aside class="og-article-aside" aria-label="栏目导航">
            <div class="og-aside-title">全站导航</div>
            <ul class="og-aside-links">
              <li v-for="l in docLinks" :key="l.href">
                <a :href="l.href" :class="{ 'is-current': route.path === l.href }">{{ l.label }}</a>
              </li>
            </ul>
          </aside>

          <article class="og-prose-wrap vp-doc">
            <Content />
          </article>

          <aside class="og-article-aside" aria-label="本页目录">
            <div class="og-aside-title">本页目录</div>
            <ul v-if="articleToc.length" class="og-aside-links">
              <li v-for="h in articleToc" :key="h.id">
                <a :href="`#${h.id}`">{{ h.text }}</a>
              </li>
            </ul>
            <p v-else style="margin: 0; font-size: 12.5px; color: var(--og-muted);">
              滚动浏览完整档案与参考数据。
            </p>
          </aside>
        </div>
      </div>
    </main>

    <!-- Monochrome Footer -->
    <footer class="og-footer">
      <div class="og-container">
        <div class="og-footer-grid">
          <div>
            <div class="og-brand" style="color: #fff; margin-bottom: 14px;">
              <span class="og-brand-mark" style="background: #fff; color: #090909;">27</span>
              <span class="og-brand-text">
                <span class="og-brand-title">{{ SITE_META.brandName }}</span>
                <span class="og-brand-sub">{{ SITE_META.brandEn }}</span>
              </span>
            </div>
            <p style="font-size: 13.5px; line-height: 1.72; margin: 0 0 12px;">
              {{ SITE_META.slogan }} 汇总机场品牌档案、套餐价格与客户端资料，对未知参数统一标注「待核验」，不编造虚假测速与评分。
            </p>
            <p style="font-size: 12px; color: rgba(255,255,255,0.52); margin: 0;">
              独立原创与反站群声明：本站不转载、不互链任何其他机场评测站点。边缘节点为唯一商业主推合作方，所有推广入口均标记 sponsored。
            </p>
          </div>
          <div>
            <h4>机场排行榜</h4>
            <ul>
              <li><a href="/rankings/">2027 综合榜</a></li>
              <li><a href="/rankings/value/">性价比榜</a></li>
              <li><a href="/rankings/stability/">稳定性观察榜</a></li>
              <li><a href="/rankings/beginner/">新手推荐榜</a></li>
              <li><a href="/rankings/2026-summary/">2026 年度总结</a></li>
            </ul>
          </div>
          <div>
            <h4>品牌与套餐</h4>
            <ul>
              <li><a href="/airports/">全部机场品牌</a></li>
              <li><a href="/airports/compare/">品牌横向对比</a></li>
              <li><a href="/packages/">套餐价格数据库</a></li>
              <li><a href="/packages/compare/">性价比计算说明</a></li>
              <li><a href="/airports/updates/">品牌更新记录</a></li>
            </ul>
          </div>
          <div>
            <h4>客户端与 AI</h4>
            <ul>
              <li><a href="/clients/">客户端总览</a></li>
              <li><a href="/clients/windows/">Windows 客户端</a></li>
              <li><a href="/clients/macos/">macOS 客户端</a></li>
              <li><a href="/clients/ios/">iOS 客户端</a></li>
              <li><a href="/ai/">AI 工具库</a></li>
            </ul>
          </div>
          <div>
            <h4>知识与 FAQ</h4>
            <ul>
              <li><a href="/guides/">知识中心 (70 篇原创)</a></li>
              <li><a href="/guides/2027-buying-guide/">2027 选购指南</a></li>
              <li><a href="/guides/tutorials/">客户端导入教程</a></li>
              <li><a href="/faq/">FAQ 中心 (150 题)</a></li>
              <li><a href="/reviews/standards/">评测与评分标准</a></li>
            </ul>
          </div>
        </div>
        <div class="og-footer-bottom">
          <span>© 2026–2027 {{ SITE_META.brandName }} (jichangrank2027.blog) · 独立原创内容 · 最近核验：{{ SITE_META.lastVerifiedDate }}</span>
          <span style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
            <a href="/about/">关于与披露</a>
            <a href="/airports/updates/">更新记录</a>
            <a href="/rss.xml">RSS 订阅</a>
            <a href="/sitemap.xml">XML Sitemap</a>
            <a href="/robots.txt">robots.txt</a>
          </span>
        </div>
      </div>
    </footer>
  </div>
</template>
