<script setup lang="ts">
import { Cable } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { ButtonVariant } from '@/components/generic/BaseButton/button-config'
import { useMcpTranslations } from '@/features/mcp/use-mcp-translations'

defineProps<{ connected: boolean; busy: boolean }>()
const emit = defineEmits<{ connect: [connected: boolean] }>()
const translations = useMcpTranslations()
</script>

<template>
  <div class="mcp-server-controls">
    <div class="mcp-server-controls__identity">
      <span class="mcp-server-controls__icon"><Cable aria-hidden="true" /></span>
      <div>
        <strong>{{ translations.serverTitle }}</strong>
        <p>{{ translations.serverDetail }}</p>
      </div>
    </div>
    <div class="mcp-server-controls__actions">
      <span class="mcp-server-controls__status" :data-connected="connected" role="status">
        {{ connected ? translations.connected : translations.disconnected }}
      </span>
      <BaseButton
        :variant="ButtonVariant.Secondary"
        :disabled="busy"
        :action="() => emit('connect', !connected)"
      >
        {{ connected ? translations.disconnect : translations.connect }}
      </BaseButton>
    </div>
  </div>
</template>

<style scoped lang="scss" src="./McpServerControls.scss"></style>
