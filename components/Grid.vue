<template>
    <div class="grid-layout" :style="gridStyles">
        <slot />
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
    cols: {
        type: String,
        required: false,
        default: '1'
    },
    rows: {
        type: String,
        required: false,
        default: 'none'
    },
    gap: {
        type: String,
        required: false,
        default: '0px'
    },
    alignItems: {
        type: String,
        required: false,
        default: 'stretch'
    },
    justifyContent: {
        type: String,
        required: false,
        default: 'stretch'
    }
})

const gridStyles = computed(() => {
    const templateColumns = isNaN(Number(props.cols))
        ? props.cols
        : `repeat(${props.cols}, minmax(0, 1fr))`

    const templateRows = isNaN(Number(props.rows))
        ? props.rows
        : `repeat(${props.rows}, minmax(0, 1fr))`

    return {
        '--grid-cols': templateColumns,
        '--grid-rows': templateRows,
        '--grid-gap': props.gap,
        '--grid-align': props.alignItems,
        '--grid-justify': props.justifyContent
    }
})
</script>

<style scoped>
.grid-layout {
    display: grid;
    grid-template-columns: var(--grid-cols);
    grid-template-rows: var(--grid-rows);
    gap: var(--grid-gap);
    align-items: var(--grid-align);
    justify-content: var(--grid-justify);
    width: 100%;
}
</style>