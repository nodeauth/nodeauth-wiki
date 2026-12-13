<template>
  <footer class="doc-custom-footer">
    <div class="doc-copyright">
      Copyright © {{ currentYear }} NextMatrix LLC. All rights reserved.
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.doc-custom-footer {
  margin-top: 20px;
  padding: 20px 0 16px;
  border-top: 1px solid var(--vp-c-divider);
  text-align: center;
}
.doc-copyright {
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
}
</style>
