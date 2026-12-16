<template>
    <div class="ai-chat-wrapper">
        <button v-if="!isOpen" @click="isOpen=true" class="chat-toggle">💬</button>

        <Transition name="chat-anim">
            <div v-if="isOpen" class="chat-window">
                <div class="resize-handle" @mousedown="startResize"></div>
                <div class="chat-header">
                    <span class="online-dot"></span>
                    <span>ИИ-консультант</span>
                    <button @click="isOpen=false" class="close-btn">×</button>
                    <button @click="clearChat" class="clear-btn">Удалить чат</button>
                </div>

                <div class="chat-messages" ref="chatContainer">
                    <div v-for="(msg,index) in messages":key="index":class="['message',msg.role]">
                        {{msg.content}}<br>
                        <img
                            v-if="msg.role==='assistant'" 
                            @click="copy(msg.content)" 
                            class="copy-btn" 
                            src="/copy-svgrepo-com.svg" 
                            alt="Скопировать"
                        />
                        <a href="/contacts" v-if="msg.role==='assistant'&&Isbtn&&index===messages.length-1" class="chat-action-btn">Оставить заявку</a>
                    </div>
                    <div v-if="isLoading" class="message assistant loading">Печатает...</div>
                </div>

                <div class="quick-questions" v-if="messages.length===0">
                    <button @click="sendQuick('Сколько стоит дом?')">Сколько стоит дом?</button>
                    <button @click="sendQuick('Какие сроки работ?')">Какие сроки?</button>
                    <button @click="sendQuick('Где вы рабоете?')">Где вы работаете?</button>
                </div>

                <form @submit.prevent="sendMessage" class="chat-input-area">
                    <input v-model="userInput" type="text" placeholder="Задайте вопрос...":disabled="isLoading" />
                    <button type="submit":disabled="isLoading||!userInput.trim()">➤</button>
                </form>
            </div>
        </Transition>
    </div>
</template>

<script setup lang="ts">
import {ref,onMounted,nextTick} from 'vue'
import axios from 'axios'
import {useToast} from 'vue-toast-notification'

const toast=useToast()
const isOpen=ref(false)
const isLoading=ref(false)
const userInput=ref('')
const messages=ref<{role:string,content:string}[]>([])
const Isbtn=ref(false)
const list=ref(['заявка','заявку','оставить','записаться','договориться','позвонить','написать'])
const chatContainer=ref<HTMLElement|null>(null)

const startResize=(e:MouseEvent)=>{
    e.preventDefault()

    const startX=e.clientX
    const startY=e.clientY
    const win=document.querySelector('.chat-window')as HTMLElement
    const startHeight=win.offsetHeight
    const startWidth=win.offsetWidth

    const onMouseMove=(mouseEvent:MouseEvent)=>{
        const deltaX=startX-mouseEvent.clientX
        const deltaY=startY-mouseEvent.clientY

        win.style.width=`${startWidth+deltaX}px`
        win.style.height=`${startHeight+deltaY}px`
    }

    const onMouseUp=()=>{
        document.removeEventListener('mousemove',onMouseMove)
        document.removeEventListener('mouseup',onMouseUp)
    }

    document.addEventListener('mousemove',onMouseMove)
    document.addEventListener('mouseup',onMouseUp)
}

const scrollToBottom=async()=>{
    await nextTick()
    if(chatContainer.value)chatContainer.value.scrollTop=chatContainer.value.scrollHeight
}

const saveHistory=()=>{
    localStorage.setItem('chat-history',JSON.stringify(messages.value))
}

const typeWriter=(text:string,index:number)=>{
    try{
        let i=0

        const target=messages.value[index]
        if(!target)return
        
        target.content=''
        let timer:ReturnType<typeof setInterval>|undefined

        timer=setInterval(()=>{
            const current=messages.value[index]
            if(!current){
                if(timer!==undefined)clearInterval(timer)
                return
            }
            if(i<text.length){
                current.content+=text.charAt(i)
                i++
                scrollToBottom()
            }
            else{
                if(timer!==undefined)clearInterval(timer)
                saveHistory()
            }
        },25)

    }catch(error){
        console.error(error)
    }
}

const sendMessage=async()=>{
    if(!userInput.value.trim()||isLoading.value)return

    const userMsg=userInput.value
    Isbtn.value=false
    userInput.value=''
    Isbtn.value=list.value.some((word:string)=>userMsg.toLowerCase().includes(word))
    
    messages.value.push({role:'user',content:userMsg})
    scrollToBottom()
    saveHistory()
    isLoading.value=true

    try{
        const response=await axios.post(`${import.meta.env.VITE_API_URL}/api/chat`,{
            message:userMsg
        })

        const replyText=response.data.reply

        messages.value.push({role:'assistant',content:''})
        const msgIndex=messages.value.length-1

        isLoading.value=false
        typeWriter(replyText,msgIndex)
    }catch(error){
        messages.value.push({role:'assistant',content:'Ошибка соединения с ИИ.'})
        console.error(error)
    }finally{
        isLoading.value=false
    }
}

const clearChat=()=>{
    messages.value=[]
    localStorage.removeItem('chat-history')
    Isbtn.value=false
    console.log('qwe')
}

const sendQuick=async(question:string)=>{
    userInput.value=question
    sendMessage()
}

const copy=async(text:string)=>{
    try{
        navigator.clipboard.writeText(text)
        toast.info('Удачно скопировано')
    }catch(error){
        console.error(error)
        toast.error('Ошибка копирования.')
    }
}

onMounted(()=>{
    const saved=localStorage.getItem('chat-history')
    if(!saved)return
    try{
        messages.value=JSON.parse(saved)
    }catch{localStorage.removeItem('chat-history')}
})
</script>

<style scoped>
.copy-btn{
    width:18px;
    height:18px;
    cursor:pointer;
    opacity:0.5;
    transition:opacity 0.2s,transform 0.2s;
    display:inline-block;
    vertical-align:middle;
    margin-top:8px;
    margin-right:5px;
    filter:brightness(0.2);
}
.copy-btn:hover{
    opacity:1;
    transform:scale(1.1);
}
.quick-questions{
    display:flex;
    flex-wrap:wrap;
    gap:8px;
    padding:10px 15px;
    background:#f7f7f4;
    border-top:1px solid #dedfd9;
}
.quick-questions button{
    padding:8px 12px;
    background:#fff;
    border:1px solid #d8d9d2;
    border-radius:20px;
    font-size:12px;
    cursor:pointer;
    transition:all 0.2s;
}
.quick-questions button:hover{
    background:#252c2e;
    color:#fff;
    border-color:#252c2e;
}
.chat-anim-enter-active,
.chat-anim-leave-active{
    transition:all 0.3s ease;
}
.chat-anim-enter-from,
.chat-anim-leave-to{
    opacity:0;
    transform:translateY(20px) scale(0.95);
}
.clear-btn{
    background:transparent;
    border:none;
    font-size:14px;
    cursor:pointer;
    opacity:0.7;
    transition:opacity 0.2s,transform 0.2s;
    padding:0;
}
.clear-btn:hover{
    opacity:1;
    transform:scale(1.07);
}
.online-dot{
    width:8px;
    height:8px;
    background:rgb(7,175,7);
    border-radius:50%;
}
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
    bottom:84px;
    right:16px;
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
    resize:none;
    position:fixed;
    bottom:30px;
    right:30px;
}
.resize-handle{
    position:absolute;
    top:-5px;
    left:-5px;
    width:35px;
    height:35px;
    cursor:nwse-resize;
    background:rgba(0,0,0,0.1);
    border-radius:50%;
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
@media (max-width:760px){
    .ai-chat-wrapper{
        bottom:16px;
        right:16px;
    }
    .chat-toggle{
        width:54px;
        height:54px;
        font-size:24px;
    }
    .chat-window{
        position:fixed;
        left:12px;
        right:12px;
        bottom:80px;
        width:auto;
        height:calc(100dvh - 110px);
        max-height:560px;
        margin-bottom:0;
        border-radius:14px;
    }
    .resize-handle{
        display:none;
    }
    .chat-header{
        padding:12px 14px;
        font-size:14px;
    }
    .chat-messages{
        padding:12px;
    }
    .message{
        font-size:13.5px;
        max-width:88%;
    }
    .quick-questions{
        padding:10px 12px;
    }
    .quick-questions button{
        font-size:11.5px;
        padding:7px 11px;
    }
    .chat-input-area{
        padding:8px;
    }
    .chat-input-area input{
        padding:9px 10px;
        font-size:14px;
    }
    .chat-input-area button{
        padding:0 13px;
        margin-left:8px;
    }
}
@media (max-width:420px){
    .chat-window{
        left:8px;
        right:8px;
        bottom:72px;
        height:calc(100dvh - 96px);
    }
    .chat-toggle{
        width:50px;
        height:50px;
        font-size:22px;
    }
    .ai-chat-wrapper{
        bottom:12px;
        right:12px;
    }
}
</style>