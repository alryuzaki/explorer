<template>
    <div class="node">
        <div class="row" @click="toggle">
            <span class="twisty">
                {{ node.children?.length ? (open ? "▼" : "▶") : "•" }}
            </span>
            <button class="label" @click.stop="$emit('select', node.id)">{{ node.name }}</button>
        </div>
        <div v-show="open" class="children" v-if="node.children?.length">
            <TreeNode v-for="c in node.children" :key="c.id" :node="c" @select="$emit('select', $event)" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import type { TreeNodeDTO } from "../types";
defineProps<{ node: TreeNodeDTO }>();
const open = ref(false);
function toggle() { open.value = !open.value; }
</script>

<style scoped>
.node {
    padding-left: 8px;
}

.row {
    display: flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
}

.label {
    background: none;
    border: none;
    padding: 2px 4px;
    cursor: pointer;
    text-align: left;
}

.twisty {
    width: 16px;
    display: inline-block;
}

.children {
    margin-left: 12px;
}
</style>
