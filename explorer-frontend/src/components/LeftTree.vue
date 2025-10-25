<template>
    <div>
        <div v-if="loading">Loading tree...</div>
        <TreeNode v-for="n in tree" :key="n.id" :node="n" @select="id => $emit('select', id)" />
    </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from "vue";
import { useFolderStore } from "../stores/folder";
import TreeNode from "./TreeNode.vue";
const store = useFolderStore();
const loading = computed(() => store.loading);
const tree = computed(() => store.tree);
onMounted(() => store.loadTree());
</script>
