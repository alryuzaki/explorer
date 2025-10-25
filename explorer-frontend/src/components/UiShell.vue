<template>
    <div class="h-screen flex flex-col">
        <header class="px-4 py-2 border-b">
            <n-space align="center">
                <h2>Explorer</h2>
                <SearchBar @search="onSearch" />
            </n-space>
        </header>

        <main class="flex flex-1 min-h-0">
            <section class="w-1/3 min-w-[320px] border-r overflow-auto p-3">
                <LeftTree @select="onSelect" />
            </section>
            <section class="flex-1 overflow-auto p-3">
                <RightPane />
            </section>
        </main>
    </div>
</template>

<script setup lang="ts">
import { NSpace } from "naive-ui";
import SearchBar from "./SearchBar.vue";
import LeftTree from "./LeftTree.vue";
import RightPane from "./RightPane.vue";
import { useFolderStore } from "../stores/folder";

const store = useFolderStore();
function onSelect(id: number) { store.loadChildren(id); }
function onSearch(q: string) { store.search(q); }
</script>

<style scoped>
.min-w-\[320px\] {
    min-width: 320px
}

.h-screen {
    height: 100vh
}

.flex {
    display: flex
}

.flex-col {
    flex-direction: column
}

.flex-1 {
    flex: 1
}

.min-h-0 {
    min-height: 0
}

.border-b {
    border-bottom: 1px solid #e5e7eb
}

.border-r {
    border-right: 1px solid #e5e7eb
}

.p-3 {
    padding: 0.75rem
}

.px-4 {
    padding-left: 1rem;
    padding-right: 1rem
}

.py-2 {
    padding-top: 0.5rem;
    padding-bottom: 0.5rem
}

.overflow-auto {
    overflow: auto
}
</style>
