<script setup lang="ts">
import { ref } from 'vue'
import iconUrl from '../assets/icon.svg'
import {
  footerLinks,
  heroHighlights,
  heroProofs,
  navLinks,
  openSourceCards,
  productPillars,
  realScenarios,
  supportCard,
  versionCards,
} from '../content/homepage'

const isMenuOpen = ref(false)

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <div class="site-header__inner">
        <a class="brand" href="#" @click="closeMenu">
          <img :src="iconUrl" alt="Zhihu++ 图标" />
          <span class="brand__name">Zhihu++</span>
        </a>

        <nav class="site-nav" aria-label="首页导航">
          <a v-for="link in navLinks" :key="link.label" :href="link.href">{{ link.label }}</a>
          <a href="https://github.com/zly2006/zhihu-plus-plus" target="_blank" rel="noreferrer">GitHub</a>
        </nav>

        <div class="site-header__actions">
          <a
            class="header-cta"
            href="https://github.com/zly2006/zhihu-plus-plus/releases/latest"
            target="_blank"
            rel="noreferrer"
          >
            下载
          </a>
        </div>

        <div class="site-header__mobile">
          <a
            class="header-cta header-cta--mobile"
            href="https://github.com/zly2006/zhihu-plus-plus/releases/latest"
            target="_blank"
            rel="noreferrer"
          >
            下载
          </a>
          <button
            type="button"
            class="menu-toggle"
            :aria-expanded="isMenuOpen"
            aria-label="切换导航菜单"
            @click="isMenuOpen = !isMenuOpen"
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div v-if="isMenuOpen" class="mobile-menu">
        <a v-for="link in navLinks" :key="link.label" :href="link.href" @click="closeMenu">
          {{ link.label }}
        </a>
        <a href="https://github.com/zly2006/zhihu-plus-plus" target="_blank" rel="noreferrer" @click="closeMenu">
          GitHub
        </a>
      </div>
    </header>

    <main>
      <section class="hero">
        <div class="hero__copy hero__copy--main">
          <div class="hero__eyebrow">更干净的知乎，不替平台工作</div>
          <h1>更干净、更可控的知乎客户端</h1>
          <p class="hero__lede">本地推荐、内容过滤、完整阅读与导出工具链。</p>
          <p class="hero__body">
            Zhihu++ 把推荐、过滤、阅读、导出、账号与工具能力重新组织成一套用户可控的体验，而不是只换一个壳。
          </p>

          <div class="hero__actions">
            <a
              class="button button--primary"
              href="https://github.com/zly2006/zhihu-plus-plus/releases/latest"
              target="_blank"
              rel="noreferrer"
            >
              下载 Lite
            </a>
            <a class="button button--secondary" href="#pillars">查看能力</a>
          </div>
        </div>

        <div class="hero__visual">
          <div class="device device--main">
            <img :src="realScenarios[0].image" :alt="realScenarios[0].alt" />
          </div>
          <div class="device device--secondary">
            <img :src="realScenarios[1].image" :alt="realScenarios[1].alt" />
          </div>
          <div class="hero__chip hero__chip--top">推荐 + 过滤</div>
          <div class="hero__chip hero__chip--bottom">阅读 + 导出 + 工具链</div>
        </div>

        <div class="hero__copy hero__copy--support">
          <ul class="hero__highlights">
            <li v-for="item in heroHighlights" :key="item">{{ item }}</li>
          </ul>

          <div class="hero__proofs">
            <article v-for="proof in heroProofs" :key="proof.label" class="proof-card">
              <strong>{{ proof.value }}</strong>
              <span>{{ proof.label }}</span>
            </article>
          </div>
        </div>
      </section>

      <section id="pillars" class="section">
        <div class="section-heading">
          <div class="section-heading__eyebrow">Product Pillars</div>
          <h2>不是单点优化，而是完整重写过的使用权</h2>
          <p>
            Zhihu++ 把推荐、阅读、导出和账号工具链做成了四个清晰的产品支柱。首页讲的不是零散功能，而是为什么它值得替代官方客户端。
          </p>
        </div>

        <div class="pillar-grid">
          <article v-for="pillar in productPillars" :key="pillar.title" class="pillar-card">
            <h3>{{ pillar.title }}</h3>
            <p>{{ pillar.body }}</p>
            <div class="tag-row">
              <span v-for="tag in pillar.tags" :key="tag">{{ tag }}</span>
            </div>
          </article>
        </div>
      </section>

      <section id="scenarios" class="section">
        <div class="section-heading">
          <div class="section-heading__eyebrow">Real Scenarios</div>
          <h2>用真实截图讲真实使用场景</h2>
          <p>
            这里不再放假的演示面板。每一段都对应 Zhihu++ 的一个高价值使用场景，让推荐、阅读、导出和工具链被真实看到。
          </p>
        </div>

        <div class="scenario-list">
          <article
            v-for="(scenario, index) in realScenarios"
            :key="scenario.title"
            :class="['scenario-card', index % 2 === 1 ? 'scenario-card--reverse' : '']"
          >
            <div class="scenario-card__copy">
              <div class="scenario-card__eyebrow">{{ scenario.eyebrow }}</div>
              <h3>{{ scenario.title }}</h3>
              <p>{{ scenario.body }}</p>
              <ul>
                <li v-for="bullet in scenario.bullets" :key="bullet">{{ bullet }}</li>
              </ul>
            </div>

            <div class="scenario-card__visual">
              <div class="device device--scenario">
                <img :src="scenario.image" :alt="scenario.alt" />
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="versions" class="section">
        <div class="section-heading">
          <div class="section-heading__eyebrow">Version Split</div>
          <h2>Lite 和 Full 都是明确的产品选择</h2>
          <p>
            Lite 面向日常主力使用，Full 面向端侧 AI 和更强实验能力。下载区要讲清楚差异，而不是只塞两个链接。
          </p>
        </div>

        <div class="version-grid">
          <article v-for="card in versionCards" :key="card.name" class="version-card">
            <div class="version-card__badge">{{ card.badge }}</div>
            <h3>{{ card.name }}</h3>
            <p>{{ card.detail }}</p>
            <ul>
              <li v-for="bullet in card.bullets" :key="bullet">{{ bullet }}</li>
            </ul>
            <a class="button button--primary" :href="card.href" target="_blank" rel="noreferrer">
              {{ card.cta }}
            </a>
          </article>
        </div>
      </section>

      <section id="open-source" class="section section--closing">
        <div class="closing-grid">
          <div class="closing-grid__open">
            <div class="section-heading section-heading--tight">
              <div class="section-heading__eyebrow">Open Source</div>
              <h2>开源、可审计、持续更新</h2>
              <p>项目状态、源码、Release 与演进方向都能被直接看到，可信度来自公开，而不是包装。</p>
            </div>

            <div class="open-source-grid">
              <a
                v-for="card in openSourceCards"
                :key="card.title"
                class="open-source-card"
                :href="card.href"
                target="_blank"
                rel="noreferrer"
              >
                <strong>{{ card.title }}</strong>
                <p>{{ card.body }}</p>
              </a>
            </div>
          </div>

          <aside class="support-card">
            <div class="support-card__eyebrow">❤️ Support</div>
            <h3>{{ supportCard.title }}</h3>
            <p>{{ supportCard.body }}</p>
            <a class="button button--primary" :href="supportCard.href" target="_blank" rel="noreferrer">
              {{ supportCard.cta }}
            </a>
          </aside>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="site-footer__inner">
        <div class="site-footer__links">
          <a v-for="link in footerLinks" :key="link.label" :href="link.href" target="_blank" rel="noreferrer">
            {{ link.label }}
          </a>
        </div>
        <p>Zhihu++ is an independent open-source client and is not affiliated with Zhihu.</p>
      </div>
    </footer>
  </div>
</template>
