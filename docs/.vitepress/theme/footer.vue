<template>
  <footer class="doc-custom-footer">
    <nav class="doc-footer-links" :aria-label="isZh ? 'NodeAuth 官网链接' : 'NodeAuth Official Links'">
      <a :href="isZh ? 'https://nodeauth.io/cn/' : 'https://nodeauth.io/'">
        {{ isZh ? 'NodeAuth 官网' : 'NodeAuth.io' }}
      </a>
      <span class="sep" aria-hidden="true">·</span>
      <a :href="isZh ? 'https://nodeauth.io/cn/resources/' : 'https://nodeauth.io/resources/'">
        {{ isZh ? '对比与指南' : 'Resources' }}
      </a>
      <span class="sep" aria-hidden="true">·</span>
      <a :href="isZh ? 'https://nodeauth.io/cn/#pricing' : 'https://nodeauth.io/#pricing'">
        {{ isZh ? '价格与授权' : 'Pricing' }}
      </a>
      <span class="sep" aria-hidden="true">·</span>
      <a :href="isZh ? 'https://nextmatrix.app/cn/about/' : 'https://nextmatrix.app/about/'" target="_blank" rel="noopener noreferrer">
        NextMatrix LLC
      </a>
    </nav>
    <div class="doc-copyright">
      Copyright © {{ currentYear }} NextMatrix LLC. All rights reserved.
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isZh = computed(() => String(lang.value || '').toLowerCase().startsWith('zh'))
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.doc-custom-footer {
  margin-top: 20px;
  padding: 20px 16px 18px;
  border-top: 1px solid var(--vp-c-divider);
  text-align: center;
}
.doc-footer-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 6px 10px;
  margin-bottom: 8px;
  font-size: 0.82rem;
}
.doc-footer-links a {
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: color 0.15s ease;
}
.doc-footer-links a:hover {
  color: var(--vp-c-brand-1);
}
.doc-footer-links .sep {
  color: var(--vp-c-text-3);
  opacity: 0.6;
}
.doc-copyright {
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
}
</style>
