<template>
    <router-view></router-view>
    <AIchat></AIchat>
</template>

<script setup lang="ts">
import MainPage from './views/MainPage.vue';
import AIchat from './components/AIchat.vue';
</script>