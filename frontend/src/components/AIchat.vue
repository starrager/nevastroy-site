<template>
    <div class="ai-chat-wrapper">
        <button v-if="!isOpen" @click="isOpen=true" class="chat-toggle">💬</button>

        <div v-if="isOpen" class="chat-window">
            <div class="chat-header">
                <span>ИИ-консультант</span>
                <button @click="isOpen=false" class="close-btn">×</button>
            </div>
            
            <div class="chat-messages">
                <div v-for="(msg,index) in messages":key="index":class="['message',msg.role]">
                    {{msg.content}}<br>
                    <a href="/contacts" v-if="msg.role==='assistant'&&Isbtn&&index===messages.length-1" class="chat-action-btn">Оставить заявку</a>
                </div>
                <div v-if="isLoading" class="message assistant loading">Печатает...</div>
            </div>

            <form @submit.prevent="sendMessage" class="chat-input-area">
                <input v-model="userInput" type="text" placeholder="Задайте вопрос...":disabled="isLoading" />
                <button type="submit":disabled="isLoading||!userInput.trim()">➤</button>
            </form>
        </div>
    </div>
</template>

<script setup lang="ts">
import {ref} from 'vue'
import axios from 'axios'

const isOpen=ref(false)
const isLoading=ref(false)
const userInput=ref('')
const messages=ref<{role:string,content:string}[]>([])
const Isbtn=ref(false)
const list=ref(['заявка','записаться','договориться','позвонить','написать'])

const sendMessage=async()=>{
    if(!userInput.value.trim()||isLoading.value)return

    const userMsg=userInput.value
    Isbtn.value=false
    userInput.value=''
    Isbtn.value=list.value.some((word:string)=>userMsg.toLowerCase().includes(word))
    
    messages.value.push({role:'user',content:userMsg})
    isLoading.value=true

    try{
        const response=await axios.post(`${import.meta.env.VITE_API_URL}/api/chat`,{
            message:userMsg
        })
        messages.value.push({role:'assistant',content:response.data.reply})
    }catch(error){
        messages.value.push({role:'assistant',content:'Ошибка соединения с ИИ.'})
        console.error(error)
    }finally{
        isLoading.value=false
    }
}
</script>

<style scoped>
.chat-action-btn{
    display:inline-flex;
    align-items:center;
    gap:10px;
    margin-top:12px;
    padding:10px 18px;
    background:#ed3434;
    color:#fff;
    font-size:14px;
    font-weight:700;
    text-decoration:none;
    border-radius:6px;
    transition:background 0.2s,transform 0.2s;
}
.chat-action-btn:hover{
    background:#d92f2f;
    transform:translateY(-1px);
}
.chat-action-btn span{
    font-size:16px;
}
.ai-chat-wrapper{
    position:fixed;
    bottom:30px;
    right:30px;
    z-index:9999;
}
.chat-toggle{
    width:60px;
    height:60px;
    border-radius:50%;
    background:#f71414;
    color:white;
    font-size:28px;
    border:none;
    cursor:pointer;
    box-shadow:0 4px 15px rgba(0,0,0,0.2);
    display:flex;
    align-items:center;
    justify-content:center;
}
.chat-window{
    width:350px;
    height:500px;
    background:#fff;
    border:1px solid #dedfd9;
    border-radius:12px;
    display:flex;
    flex-direction:column;
    box-shadow:0 10px 30px rgba(0,0,0,0.15);
    overflow:hidden;
    margin-bottom:20px;
}
.chat-header{
    background:#252c2e;
    color:#fff;
    padding:15px;
    display:flex;
    justify-content:space-between;
    align-items:center;
    font-weight:700;
}
.close-btn{
    background:transparent;
    border:none;
    color:#fff;
    font-size:24px;
    cursor:pointer;
}
.chat-messages{
    flex:1;
    padding:15px;
    overflow-y:auto;
    background:#f7f7f4;
    display:flex;
    flex-direction:column;
    gap:10px;
}
.message{
    padding:10px 14px;
    border-radius:8px;
    max-width:80%;
    font-size:14px;
    line-height:1.4;
}
.message.user{
    background:#252c2e;
    color:#fff;
    align-self:flex-end;
}
.message.assistant{
    background:#fff;
    border:1px solid #dedfd9;
    align-self:flex-start;
}
.message.loading{
    opacity:0.7;
    font-style:italic;
}
.chat-input-area{
    display:flex;
    padding:10px;
    border-top:1px solid #dedfd9;
    background:#fff;
}
.chat-input-area input{
    flex:1;
    padding:10px;
    border:1px solid #d8d9d2;
    border-radius:4px;
    outline:none;
    font-family:inherit;
}
.chat-input-area button{
    background:#ed3434;
    color:#fff;
    border:none;
    padding:0 15px;
    margin-left:10px;
    border-radius:4px;
    cursor:pointer;
    font-size:18px;
}
.chat-input-area button:disabled{
    background:#ccc;
    cursor:not-allowed;
}
</style>