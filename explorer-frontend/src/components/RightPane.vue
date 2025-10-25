<template>
    <div>
        <n-space vertical size="large">
            <template v-if="folder">
                <n-card :title="`Path: ${folder.path}`">
                    <n-space>
                        <n-tag type="info">Depth: {{ folder.depth }}</n-tag>
                        <n-tag v-if="folder.parentId === null" type="success">Root</n-tag>
                    </n-space>
                </n-card>
            </template>

            <n-card title="Subfolders" v-if="folders.length">
                <div class="grid">
                    <div v-for="f in folders" :key="f.id" class="item">📁 {{ f.name }}</div>
                </div>
            </n-card>

            <n-card title="Files" v-if="files.length">
                <div class="grid">
                    <div v-for="fi in files" :key="fi.id" class="item">📄 {{ fi.name }}</div>
                </div>
            </n-card>

            <n-alert v-if="!folders.length && !files.length && !hasSearch" type="info">
                Right panel kosong. Klik folder pada panel kiri.
            </n-alert>

            <n-card v-if="hasSearch" title="Search Results">
                <div class="grid">
                    <div v-for="f in searchFolders" :key="`sf-${f.id}`" class="item">📁 {{ f.name }}</div>
                    <div v-for="fi in searchFiles" :key="`sfi-${fi.id}`" class="item">📄 {{ fi.name }}</div>
                </div>
            </n-card>
        </n-space>
    </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { NSpace, NCard, NAlert, NTag } from "naive-ui";
import { useFolderStore } from "../stores/folder";
const store = useFolderStore();
const folder = computed(() => store.selectedFolder);
const folders = computed(() => store.rightFolders);
const files = computed(() => store.rightFiles);
const searchFolders = computed(() => store.searchResults.folders);
const searchFiles = computed(() => store.searchResults.files);
const hasSearch = computed(() => searchFolders.value.length || searchFiles.value.length);
</script>

<style scoped>
.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 8px;
}

.item {
    border: 1px solid #eee;
    padding: 6px;
    border-radius: 6px;
    background: #fff;
}
</style>
