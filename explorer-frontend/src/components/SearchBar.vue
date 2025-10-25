<template>
    <n-input-group>
        <n-input v-model:value="q" placeholder="Search folders/files..." @keyup.enter="emitSearch" />
        <n-button type="primary" @click="emitSearch">Search</n-button>
    </n-input-group>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { NInput, NButton, NInputGroup } from "naive-ui";
const q = ref("");
const emit = defineEmits<{ (e: "search", q: string): void }>();
function emitSearch() { if (q.value.trim()) emit("search", q.value.trim()); }
</script>
