<script setup lang="ts">
defineProps<{
  modelDisclaimer: string
  privacyDisclaimer: string
}>()
</script>

<template>
  <div class="chat-composer__disclaimer">
    <span>{{ modelDisclaimer }}</span>
    <span>{{ privacyDisclaimer }}</span>
  </div>
</template>

<style scoped lang="scss" src="./ChatComposerDisclaimer.scss"></style>
