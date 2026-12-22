import type { Theme } from 'vitepress';
import Layout from './Layout.vue';
import RankingHero from './components/RankingHero.vue';
import RankingBoard from './components/RankingBoard.vue';
import RankingSidebar from './components/RankingSidebar.vue';
import AirportSpotlight from './components/AirportSpotlight.vue';
import BrandGrid from './components/BrandGrid.vue';
import PackageTable from './components/PackageTable.vue';
import ClientGrid from './components/ClientGrid.vue';
import AIToolGrid from './components/AIToolGrid.vue';
import UpdateTimeline from './components/UpdateTimeline.vue';
import AirportDetailView from './components/AirportDetailView.vue';
import AirportCompare from './components/AirportCompare.vue';
import GuideShowcase from './components/GuideShowcase.vue';
import GuideDirectory from './components/GuideDirectory.vue';
import FaqExplorer from './components/FaqExplorer.vue';

import './styles/variables.css';
import './styles/main.css';
import './styles/ranking.css';
import './styles/responsive.css';

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('RankingHero', RankingHero);
    app.component('RankingBoard', RankingBoard);
    app.component('RankingSidebar', RankingSidebar);
    app.component('AirportSpotlight', AirportSpotlight);
    app.component('BrandGrid', BrandGrid);
    app.component('PackageTable', PackageTable);
    app.component('ClientGrid', ClientGrid);
    app.component('AIToolGrid', AIToolGrid);
    app.component('UpdateTimeline', UpdateTimeline);
    app.component('AirportDetailView', AirportDetailView);
    app.component('AirportCompare', AirportCompare);
    app.component('GuideShowcase', GuideShowcase);
    app.component('GuideDirectory', GuideDirectory);
    app.component('FaqExplorer', FaqExplorer);
  },
} satisfies Theme;
