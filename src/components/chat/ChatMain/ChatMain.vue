<template>
  <div class="chat-main">
    <div class="chat-main__header">
      <slot name="header" />
    </div>

    <div class="chat-main__scroll">
      <slot />
    </div>

    <div class="chat-main__composer">
      <slot name="composer" />
    </div>
  </div>
</template>

<style scoped lang="scss" src="./ChatMain.scss"></style>
