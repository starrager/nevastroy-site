<template>
    <router-view></router-view>
    <AIchat></AIchat>
</template>

<script setup lang="ts">
import AIchat from './components/AIchat.vue';
import {onMounted,onUnmounted} from 'vue'
import {useRouter} from 'vue-router'

const router=useRouter()

const onKey=(e:KeyboardEvent)=>{
    if(e.ctrlKey&&e.shiftKey&&e.key==='F'){
        e.preventDefault()
        router.push('/adminpanel')
    }
    if(e.ctrlKey&&e.shiftKey&&e.key==='V'){
        
        router.push('/')
    }
}

onMounted(()=>window.addEventListener('keydown',onKey))
onUnmounted(()=>window.removeEventListener('keydown',onKey))
</script>