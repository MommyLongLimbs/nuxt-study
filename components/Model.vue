<template>
    <div class="window model">
        <div class="title-bar">
            <div class="title-bar-text">
                {{ title }}
            </div>
            <div class="title-bar-controls">
                <button aria-label="Minimize"></button>
                <button aria-label="Maximize"></button>
                <button aria-label="Close"></button>
            </div>
        </div>
        <div class="model-content">
           <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps({
    title: {
        type: String,
        required: false
    },
})
</script>