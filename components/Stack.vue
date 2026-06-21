<template>
    <div class="stack">
        <slot />
    </div>
</template>

<script setup lang="ts">
const props = defineProps({
    direction: {
        type: String,
        required: false,
        default: 'column'
    },
    gap: {
        type: String,
        required: false,
        default: '0px'
    },
    pb: {
        type: String,
        required: false,
        default: '0px'
    },
    alignItems: {
        type: String,
        required: false,
    },
    justifyContent: {
        type: String,
        required: false,
        default: 'flex-start'
    },
    background: {
        type: String,
        required: false,
    }
})

</script>

<style scoped>
.stack {
    display: flex;
    flex-direction: v-bind(direction);
    gap: v-bind(gap);
    padding-bottom: v-bind(pb);
    align-items: v-bind(alignItems);
    justify-content: v-bind(justifyContent);
    background: v-bind(background);
}
</style>