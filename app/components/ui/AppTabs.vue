<script setup lang="ts">
interface Tab {
  label: string
  value: string
}

const props = defineProps<{
  tabs: Tab[]
  modelValue: string
  id: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const tabRefs = ref<HTMLButtonElement[]>([])

const tabId = (value: string) => `${props.id}-tab-${value}`
const panelId = (value: string) => `${props.id}-panel-${value}`

const select = (index: number) => {
  const tab = props.tabs[index]
  if (!tab) return
  emit('update:modelValue', tab.value)
  tabRefs.value[index]?.focus()
}

const onKeydown = (event: KeyboardEvent, index: number) => {
  const last = props.tabs.length - 1
  const next = {
    ArrowRight: index === last ? 0 : index + 1,
    ArrowLeft: index === 0 ? last : index - 1,
    Home: 0,
    End: last,
  }[event.key]
  if (next === undefined) return
  event.preventDefault()
  select(next)
}
</script>

<template>
  <div role="tablist" class="tabs tabs-box">
    <button
      v-for="(tab, index) in tabs"
      :id="tabId(tab.value)"
      :key="tab.value"
      ref="tabRefs"
      type="button"
      role="tab"
      class="tab"
      :class="{ 'tab-active': modelValue === tab.value }"
      :aria-selected="modelValue === tab.value"
      :aria-controls="modelValue === tab.value ? panelId(tab.value) : undefined"
      :tabindex="modelValue === tab.value ? 0 : -1"
      @click="emit('update:modelValue', tab.value)"
      @keydown="onKeydown($event, index)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>
