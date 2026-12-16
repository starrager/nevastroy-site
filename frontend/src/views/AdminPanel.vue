<template>
	<div class="inner-page" :class="{dark:isDark}">
        <button @click="isDark=!isDark" class="theme-toggle">
            {{isDark?'☀️':'🌙'}}
        </button>
		<main>
			<section class="inner-hero">
				<div class="container admin-header">
					<div>
						<span class="page-kicker">07 / АДМИН-ПАНЕЛЬ</span>
						<h1>Заявки<span>.</span></h1>
					</div>
                    <div class="header-actions">
                        <router-link class="main-btn" to="/">MainPage</router-link>
                        <button @click="logout" class="logout-btn">Выйти</button>
                    </div>
				</div>
			</section>

			<section class="inner-section">
				<div class="container">
					<div class="page-heading">
                        <button @click="exportCSV(requestsOrLogs?'logs':'requests')" class="btn-export">Скачать {{requestsOrLogs?'логи':'Excel'}}</button>
                        <span>{{requestsOrLogs?'ЛОГИ ЧАТА':'ИСТОРИЯ ЗАЯВОК'}}</span>
                        <span>ВСЕГО: {{requestsOrLogs?logs.length:requests.length}}</span>

                        <template v-if="!requestsOrLogs">
                            <input v-model="search" placeholder="Поиск по телефону или имени" class="search-input" type="text">
                            <div class="filter-buttons">
                                <button class="btn-filter":class="{active:filter==='all'}" @click="loadRequests('all')">Все</button>
                                <button class="btn-filter":class="{active:filter==='new'}" @click="loadRequests('new')">Активные</button>
                                <button class="btn-filter":class="{active:filter==='completed'}" @click="loadRequests('completed')">Выполненные</button>
                                <button class="btn-filter":class="{active:filter==='archived'}" @click="loadRequests('archived')">Архив</button>
                            </div>
                        </template>

                        <button @click="showLogs()" class="btn-logs">
                            {{requestsOrLogs?'Заявки':'Logs'}}
                        </button>
					</div>

                    <div class="admin-grid" v-if="!requestsOrLogs&&isLoading">
                        <div v-for="i in 4":key="i" class="skeleton-card">
                            <div class="skeleton-line short"></div>
                            <div class="skeleton-line long"></div>
                            <div class="skeleton-line medium"></div>
                            <div class="skeleton-line long"></div>
                        </div>
                    </div>

                    <TransitionGroup name="card" tag="div" class="admin-grid" v-if="!requestsOrLogs" appear>                   
                        <article 
                            v-for="(req,index) in paginatedRequests" 
                            :key="req.id" 
                            class="admin-card"
                        >
                            <div class="admin-card-header">
                                <div class="header-left">
                                    <span class="req-id"># {{index+1}}</span>
                                    <span class="req-date">{{new Date(req.createdAt).toLocaleDateString('ru-RU')}}</span>
                                </div>

                                <button class="btn-delete" @click="deleteId=req.id" title="Удалить заявку">✕</button>
                            </div>
                            <div class="admin-card-body">
                                <h3>{{req.name}}</h3>
                                <div class="req-contacts">
                                    <a :href="`tel:${req.phone}`">{{req.phone}}</a>
                                    <a :href="`mailto:${req.email}`">{{req.email}}</a>
                                </div>
                                <p class="req-message">{{req.message}}</p>
                                <a v-if="req.photo":href="req.photo" target="_blank" class="req-photo-link">
                                    <img :src="req.photo" alt="Фото к заявке" class="req-photo" />
                                </a>
                                <div class="btns">
                                    <button v-if="filter!=='archived'" class="btn-archive" @click="changestatus(req.id,'archived')">В архив</button>
                                    <button v-if="filter!=='completed'" class="btn-complete" @click="changestatus(req.id,'completed')">Выполнено</button>
                                </div>
                            </div>
                        </article>
                    
                        <div v-if="isLoading" key="skeletons" class="admin-grid" style="grid-column: 1 / -1; display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px;">
                            <div v-for="i in 4" :key="i" class="skeleton-card">
                                <div class="skeleton-line short"></div>
                                <div class="skeleton-line long"></div>
                                <div class="skeleton-line medium"></div>
                                <div class="skeleton-line long"></div>
                            </div>
                        </div>
                    
                        <div v-if="requests.length===0 && !isLoading" class="empty-state" key="empty">
                            Заявок пока нет.
                        </div>
                    </TransitionGroup>

                    <TransitionGroup name="log" tag="div" class="show-logs" v-if="requestsOrLogs">
                        <article v-for="(log,index) in paginatedLogs":key="log.id" class="admin-card-logs" :style="{transitionDelay:`${index * 0.05}s`}">
							<div class="admin-card-header">
								<span class="req-id"># {{index+1}}</span>
								<span class="req-date">{{new Date(log.createdAt).toLocaleDateString('ru-RU')}}</span>
							</div>
							<div class="admin-card-body">
								<div class="req-contacts">
									<h4>Запрос юзера:</h4> <p>{{log.question}}</p>
                                    <h4>Ответ ии:</h4> <p>{{log.answer}}</p>
								</div>
							</div>
						</article>
                    </TransitionGroup>

                    <div class="pagination" v-if="totalPages>1&&!requestsOrLogs">
                        <button class="btn" @click="currentPage--":disabled="currentPage===1">←</button>
                        <span>{{currentPage}} / {{ totalPages}}</span>
                        <button class="btn" @click="currentPage++":disabled="currentPage>=totalPages">→</button>
                    </div>

                    <div class="pagination" v-if="totalLogPages>1&&requestsOrLogs">
                        <button class="btn" @click="currentLogPage--":disabled="currentLogPage===1">←</button>
                        <span>{{currentLogPage}} / {{totalLogPages}}</span>
                        <button class="btn" @click="currentLogPage++":disabled="currentLogPage>=totalLogPages">→</button>
                    </div>
				</div>
			</section>
            <Transition name="modal">
                <div v-if="deleteId" class="modal-overlay" @click.self="deleteId=null">
                    <div class="modal-card">
                        <div class="modal-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        </div>
                        <h3>Удалить заявку?</h3>
                        <p>Это действие нельзя отменить. Данные будут удалены навсегда.</p>
                        <div class="modal-actions">
                            <button @click="deleteId=null" class="btn-cancel">Отмена</button>
                            <button @click="confirmDelete" class="btn-danger">Удалить</button>
                        </div>
                    </div>
                </div>
            </Transition>
		</main>
	</div>
</template>

<script setup lang="ts">
import {ref,onMounted,computed,watch} from 'vue'
import axios from 'axios'
import {useRouter,useRoute} from 'vue-router'
import {useToast} from 'vue-toastification'

const router=useRouter()
const route=useRoute()
const requests=ref<any[]>([])
const logs=ref<any[]>([])
const toast=useToast()
const requestsOrLogs=ref(false)
const isLoading=ref(false)
const search=ref('')
const currentPage=ref(1)
const currentLogPage=ref(1)
const logsperPage=9
const perPage=10
const filter=ref<'new'|'archived'|'completed'|'all'>('new')
const deleteId=ref<number|null>(null)
const isDark=ref(false)

const paginatedRequests=computed(()=>{
    const start=(currentPage.value-1)*perPage
    const end=start+perPage
    return filteredRequests.value.slice(start,end)
})

const paginatedLogs=computed(()=>{
    const start=(currentLogPage.value-1)*logsperPage
    const end=start+logsperPage
    return logs.value.slice(start,end)
})
const totalLogPages=computed(()=>Math.max(1,Math.ceil(logs.value.length/logsperPage)))

const filteredRequests=computed(()=>{
    if(!search.value)return requests.value
    const q=search.value.toLowerCase()
    return requests.value.filter(r=>
        r.name.toLowerCase().includes(q)||(r.phone&&r.phone.includes(q)||
        r.email.toLowerCase().includes(q))
    )
})
const totalPages=computed(()=>Math.max(1,Math.ceil(filteredRequests.value.length/perPage)))

const logout=()=>{
    localStorage.removeItem('token')
    router.push('/login')
}

const loadRequests=async(status:'new'|'archived'|'completed'|'all')=>{
    filter.value=status
    currentPage.value=1
    isLoading.value=true
    requests.value=[]
    router.replace({query:{...route.query,status}})
    const params=status==='all'?{}:{status}

    try{
        await new Promise(resolve=>setTimeout(resolve,150)) 
        const response=await axios.get(`${import.meta.env.VITE_API_URL}/api/requests`,{
            params,
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
        })
        requests.value=[...response.data]
    }catch(error){
        console.error(error)
    }finally{isLoading.value=false}
}

const changestatus=async(id:number,status:string)=>{
    try{
        const response=await axios.put(`${import.meta.env.VITE_API_URL}/api/change/${id}`,{status:`${status}`},{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}})
        loadRequests(filter.value)
        toast.info('Статус изменен.')
    }catch(error){
        console.error(error)
    }
}

const confirmDelete=async()=>{
    if(!deleteId.value)return
    const idToDelete=deleteId.value
    deleteId.value=null
    try{
        const response=await axios.delete(`${import.meta.env.VITE_API_URL}/api/deletefrombd/${idToDelete}`,{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}})
        requests.value=requests.value.filter(r=>r.id!==idToDelete)
        toast.info('Заявка удалена.')
    }catch(error){
        console.error(error)
        loadRequests(filter.value)
        toast.error('Ошибка при удалении')
    }finally{deleteId.value=null}
}

const showLogs=async()=>{
    requestsOrLogs.value=!requestsOrLogs.value

    if(requestsOrLogs.value){
        try{
            isLoading.value=true
            logs.value=[]
            currentLogPage.value=1
    
            const response=await axios.get(`${import.meta.env.VITE_API_URL}/api/logs?t=${Date.now()}`,
            {headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}}
            )
            logs.value=response.data
        }catch(error){
            console.error(error)
        }finally{isLoading.value=false}
    }
}

const exportCSV=async(type:'requests'|'logs')=>{
    try{
        const response=await axios.get(`${import.meta.env.VITE_API_URL}/api/export`,{
            params:{type},
            headers:{Authorization:`Bearer ${localStorage.getItem('token')}`},
            responseType:'blob'
        })

        const url=window.URL.createObjectURL(new Blob([response.data]))
        const link=document.createElement('a')
        link.href=url
        link.setAttribute('download',type==='logs'?'logs.csv':'requests.csv')
        document.body.appendChild(link)
        link.click()
        link.remove()

        toast.success(type==='logs'?'Логи выгружены':'Заявки выгружены')
    }catch(error){
        console.error(error)
        toast.error('Ошибка экспорта')
    }
}

onMounted(()=>{
    const initionalStatus=(route.query.status as 'new'|'archived'|'completed')||'new'
    loadRequests(initionalStatus)
    isDark.value=localStorage.getItem('admin-theme')==='dark'
})

watch(isDark,(val)=>{
  localStorage.setItem('admin-theme',val?'dark':'light');
});

watch(search,()=>{
    currentPage.value=1
})
</script>

<style scoped>
.req-photo-link{display:block;margin:0 0 16px;}
.req-photo{max-width:200px;max-height:160px;object-fit:cover;border:1px solid var(--adm-border);border-radius:6px;}
.inner-page{
    --adm-bg:#f7f7f4;
    --adm-card:#ffffff;
    --adm-text:#252724;
    --adm-muted:#777a73;
    --adm-border:#dedfd9;
    --adm-input-bg:#ffffff;
    --adm-hero:#252c2e;
    --adm-accent:#ed3434;
    background:var(--adm-bg);
    color:var(--adm-text);
    min-height:100vh;
    transition:background .2s,color .2s;
}
.inner-page.dark{
    --adm-bg:#121212;
    --adm-card:#1e1e1e;
    --adm-text:#f1f1f1;
    --adm-muted:#a3a3a3;
    --adm-border:#333333;
    --adm-input-bg:#1a1a1a;
    --adm-hero:#0d0d0d;
    --adm-accent:#ff5a5a;
}
.theme-toggle{
    position:fixed;
    top:16px;
    right:16px;
    z-index:1000;
    width:44px;
    height:44px;
    border-radius:50%;
    border:1px solid var(--adm-border);
    background:var(--adm-card);
    color:var(--adm-text);
    font-size:18px;
    cursor:pointer;
    transition:background .2s,border-color .2s;
}
.theme-toggle:hover{
    border-color:var(--adm-accent);
}
.btn-export{
    color:var(--adm-text);
    font-family:inherit;
    font-size:14px;
    cursor:pointer;
    padding:12px 24px;
    border:1px solid var(--adm-text);
    background:var(--adm-card);
    transition:background .2s;
}
.btn-export:hover{
    background:var(--adm-border);
}
.filter-buttons{
    display:flex;
    gap:8px;
}
.btn-filter{
    padding:8px 14px;
    background:transparent;
    border:1px solid var(--adm-border);
    color:var(--adm-muted);
    font-family:inherit;
    font-size:14px;
    font-weight:700;
    cursor:pointer;
    transition:background .2s,color .2s,border-color .2s;
}
.btn-filter:hover{
    border-color:var(--adm-text);
    color:var(--adm-text);
}
.btn-filter.active{
    background:var(--adm-text);
    border-color:var(--adm-text);
    color:var(--adm-bg);
}
.search-input{
    padding:10px 14px;
    border:1px solid var(--adm-border);
    background:var(--adm-input-bg);
    font-family:inherit;
    font-size:13px;
    color:var(--adm-text);
    width:300px;
    outline:none;
    transition:border-color .2s;
}
.search-input::placeholder{
    color:var(--adm-muted);
}
.search-input:focus{
    border-color:var(--adm-text);
}
.skeleton-card{
    background:var(--adm-card);
    border:1px solid var(--adm-border);
    padding:24px;
    display:flex;
    flex-direction:column;
    gap:12px;
}
.skeleton-line{
    height:14px;
    background:linear-gradient(90deg,var(--adm-border) 25%,var(--adm-card) 50%,var(--adm-border) 75%);
    background-size:200% 100%;
    border-radius:4px;
    animation:shimmer 1.5s infinite;
}
.skeleton-line.short{width:30%;}
.skeleton-line.medium{width:60%;}
.skeleton-line.long{width:100%;}
@keyframes shimmer{
    0%{background-position:200% 0;}
    100%{background-position:-200% 0;}
}
.inner-page{
    min-height:100vh;
}
.inner-hero{
    background:var(--adm-hero);
    color:#fff;
    padding:65px 0 36px;
}
.admin-header{
    display:flex;
    justify-content:space-between;
    align-items:flex-end;
}
.page-kicker{
    font-size:13px;
    letter-spacing:.14em;
    color:#c5c8c0;
    font-weight:700;
}
.inner-hero h1{
    margin:20px 0 0;
    font-size:clamp(36px,5vw,60px);
    font-weight:500;
    letter-spacing:-.06em;
}
.inner-hero h1 span{
    color:var(--adm-accent);
}
.btns{
    display:flex;
    gap:10px;
    margin-top:auto;
}
.btn-archive{
    flex:1;
    padding:10px 16px;
    background:var(--adm-card);
    border:1px solid var(--adm-accent);
    color:var(--adm-accent);
    font-family:inherit;
    font-size:13px;
    font-weight:700;
    cursor:pointer;
    transition:background .2s,color .2s;
}
.btn-archive:hover{
    background:var(--adm-accent);
    color:#fff;
}
.btn-complete{
    flex:1;
    padding:10px 16px;
    background:var(--adm-card);
    border:1px solid #397d20;
    color:#397d20;
    font-family:inherit;
    font-size:13px;
    font-weight:700;
    cursor:pointer;
    transition:background .2s,border-color .2s;
}
.btn-complete:hover{
    background:rgb(10,45,10);
    border-color:green;
    color:#fff;
}
.btn{
    color:var(--adm-text);
    font-family:inherit;
    font-size:14px;
    cursor:pointer;
    padding:12px 24px;
    border:1px solid var(--adm-text);
    background:var(--adm-card);
}
.btn-logs{
    color:var(--adm-text);
    font-family:inherit;
    font-size:14px;
    cursor:pointer;
    padding:12px 24px;
    border:1px solid var(--adm-text);
    background:var(--adm-card);
}
.logout-btn{
    padding:12px 24px;
    background:transparent;
    border:1px solid rgba(255,255,255,0.3);
    color:#fff;
    font-family:inherit;
    font-size:14px;
    cursor:pointer;
    transition:all .2s;
}
.logout-btn:hover{
    background:var(--adm-accent);
    border-color:var(--adm-accent);
}
.main-btn{
    padding:12px 24px;
    background:transparent;
    border:1px solid rgba(255,255,255,0.3);
    color:#fff;
    font-family:inherit;
    font-size:14px;
    cursor:pointer;
    transition:all .2s;
}
.main-btn:hover{
    border-color:var(--adm-bg);
}
.inner-section{
    padding:50px 0 80px;
}
.page-heading{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:0px;
    padding-bottom:20px;
    border-bottom:1px solid var(--adm-border);
    color:var(--adm-muted);
    font-size:14px;
    font-weight:700;
    letter-spacing:.12em;
}
.show-logs{
    display:grid;
    grid-template-columns:repeat(3,1fr);
    gap:24px;
    margin-top:30px;
}
.admin-grid{
    display:grid;
    grid-template-columns:repeat(2,1fr);
    gap:24px;
    margin-top:30px;
    align-items:stretch;
}
.admin-card{
    background:var(--adm-card);
    border:1px solid var(--adm-border);
    padding:24px;
    height:100%;
    display:flex;
    gap:0px;
    flex-direction:column;
}
.admin-card-logs{
    background:var(--adm-card);
    border:1px solid var(--adm-border);
    padding:24px;
    display:flex;
    flex-direction:column;
}
.admin-card-header{
    display:flex;
    justify-content:space-between;
    align-items:flex-start;
    margin-top:-10px;
}
.header-left{
    display:flex;
    flex-direction:column;
    gap:5px;
}
.pagination{
    display:flex;
    align-items:center;
    justify-content:center;
    gap:15px;
    margin-top:30px;
}
.pagination span{
    font-size:14px;
    font-weight:700;
    color:var(--adm-text);
}
.pagination .btn:disabled{
    opacity:0.4;
    cursor:not-allowed;
}
.req-id{
    font-size:12px;
    color:var(--adm-accent);
    font-weight:700;
}
.req-date{
    font-size:12px;
    color:var(--adm-muted);
    font-weight:700;
}
.header-actions{
    display:flex;
    align-items:center;
    gap:12px;
}
.btn-delete{
    background:transparent;
    border:none;
    color:var(--adm-accent);
    font-size:18px;
    cursor:pointer;
    line-height:1;
    padding:0;
    transition:transform 0.2s,opacity 0.2s;
}
.btn-delete:hover{
    transform:scale(1.2);
    opacity:0.8;
}
.admin-card-body{
    margin:0 0 10px;
    font-size:20px;
    font-weight:500;
    display:flex;
    flex-direction:column;
    flex-grow:1;
}
.req-contacts{
    display:flex;
    flex-direction:column;
    gap:5px;
    margin-bottom:15px;
}
.req-contacts a{
    color:var(--adm-text);
    text-decoration:none;
    font-size:14px;
    transition:color .2s;
}
.req-contacts a:hover{
    color:var(--adm-accent);
}
.req-message{
    margin:0 0 20px;
    color:var(--adm-muted);
    font-size:14px;
    line-height:1.6;
    flex-grow:1;
}
.admin-card-footer{
    display:flex;
    gap:20px;
    margin-top:auto;
}
.action-btn{
    padding:10px 16px;
    border:none;
    font-family:inherit;
    font-size:12px;
    font-weight:700;
    cursor:pointer;
    transition:opacity .2s;
}
.action-btn:hover{
    opacity:0.8;
}
.action-btn.done{
    background:var(--adm-border);
    color:var(--adm-text);
}
.action-btn.delete{
    background:var(--adm-card);
    border:1px solid var(--adm-accent);
    color:var(--adm-accent);
}
.empty-state{
    padding:50px;
    text-align:center;
    color:var(--adm-muted);
    border:1px dashed var(--adm-border);
}
@media (max-width:768px){
    .admin-grid{
        grid-template-columns:1fr;
    }
    .show-logs{
        grid-template-columns:1fr;
    }
}
.card-enter-active,
.card-leave-active{
    transition:all 0.4s ease;
}
.card-enter-from,
.card-leave-to{
    opacity:0;
    transform:scale(0.8) translateY(20px);
}
.card-leave-active{
    position:absolute;
}
.log-enter-active,
.log-leave-active{
    transition:all 0.5s ease;
}
.log-enter-from,
.log-leave-to{
    opacity:0;
    transform:translateY(30px) scale(0.95);
}
.log-leave-active{
    position:absolute;
}
.admin-card-logs .admin-card-header{
    margin-bottom:10px;
}
.admin-card-logs .req-contacts{
    gap:8px;
    margin-bottom:0;
}
.admin-card-logs .req-contacts h4{
    margin:0;
    font-size:17px;
    color:var(--adm-muted);
    text-transform:uppercase;
    letter-spacing:0.05em;
}
.admin-card-logs .req-contacts p{
    margin:0 0 12px 0;
    font-size:20px;
    line-height:1.5;
    color:var(--adm-text);
}
.admin-card-logs .req-contacts p:last-child{
    margin-bottom:0;
}
.modal-overlay{
    position:fixed;
    inset:0;
    background:rgba(15,18,18,0.6);
    backdrop-filter:blur(4px);
    display:flex;
    align-items:center;
    justify-content:center;
    z-index:9999;
    padding:20px;
}
.modal-card{
    background:var(--adm-card);
    border:1px solid var(--adm-border);
    border-radius:16px;
    padding:32px;
    max-width:400px;
    width:100%;
    text-align:center;
    box-shadow:0 20px 40px rgba(0,0,0,0.2);
}
.modal-icon{
    width:56px;
    height:56px;
    background:#fdf2f2;
    color:var(--adm-accent);
    border-radius:50%;
    display:flex;
    align-items:center;
    justify-content:center;
    margin:0 auto 20px;
}
.modal-card h3{
    margin:0 0 10px;
    font-size:22px;
    font-weight:600;
    color:var(--adm-text);
}
.modal-card p{
    margin:0 0 28px;
    color:var(--adm-muted);
    font-size:15px;
    line-height:1.6;
}
.modal-actions{
    display:flex;
    gap:12px;
}
.btn-cancel{
    flex:1;
    padding:14px;
    background:var(--adm-bg);
    color:var(--adm-text);
    border:1px solid var(--adm-border);
    border-radius:8px;
    font-family:inherit;
    font-size:15px;
    font-weight:700;
    cursor:pointer;
    transition:background 0.1s;
}
.btn-cancel:hover{
    background:var(--adm-border);
}
.btn-danger{
    flex:1;
    padding:14px;
    background:var(--adm-accent);
    color:#fff;
    border:none;
    border-radius:8px;
    font-family:inherit;
    font-size:15px;
    font-weight:700;
    cursor:pointer;
    transition:background 0.1s;
}
.btn-danger:hover{
    background:#d92f2f;
}
.modal-enter-active,
.modal-leave-active{
    transition:opacity 0.1s ease;
}
.modal-enter-from,
.modal-leave-to{
    opacity:0;
}
.modal-enter-active .modal-card,
.modal-leave-active .modal-card{
    transition:transform 0.1s ease;
}
.modal-enter-from .modal-card,
.modal-leave-to .modal-card{
    transform:translateY(20px) scale(0.95);
}
@media(max-width:1100px){
	.page-heading{flex-wrap:wrap;gap:12px;justify-content:flex-start;}
	.search-input{width:100%;}
	.filter-buttons{flex-wrap:wrap;}
}
@media(max-width:768px){
	.container{width:calc(100% - 32px);}
	.inner-hero{padding:50px 0 28px;}
	.inner-hero h1{font-size:42px;}
	.admin-header{align-items:flex-start;flex-direction:column;gap:18px;}
	.header-actions{width:100%;justify-content:flex-start;gap:10px;}
	.main-btn,.logout-btn{padding:10px 16px;font-size:13px;}
	.theme-toggle{top:10px;right:10px;width:40px;height:40px;}
	.inner-section{padding:32px 0 50px;}
	.page-heading{font-size:12px;letter-spacing:.06em;gap:10px;padding-bottom:16px;}
	.page-heading>span{display:none;}
	.btn-export,.btn-logs,.btn-filter{padding:9px 12px;font-size:12px;}
	.filter-buttons{width:100%;gap:6px;}
	.btn-filter{flex:1;}
	.admin-grid{grid-template-columns:1fr;gap:16px;margin-top:22px;}
	.show-logs{grid-template-columns:1fr;gap:16px;}
	.admin-card,.admin-card-logs{padding:18px;}
	.admin-card-body{font-size:18px;}
	.req-contacts a{font-size:13px;}
	.req-message{font-size:13px;}
	.req-photo{max-width:100%;max-height:220px;}
	.btns{flex-direction:column;gap:8px;}
	.btn-archive,.btn-complete{width:100%;padding:11px 12px;}
	.pagination{margin-top:22px;}
	.pagination .btn{padding:10px 16px;}
	.modal-card{padding:24px 20px;}
	.modal-card h3{font-size:20px;}
	.modal-actions{flex-direction:column;}
	.btn-cancel,.btn-danger{padding:12px;}
}
@media(max-width:420px){
	.container{width:calc(100% - 24px);}
	.inner-hero h1{font-size:36px;}
	.header-actions{flex-direction:column;align-items:stretch;}
	.main-btn,.logout-btn{text-align:center;}
	.admin-card,.admin-card-logs{padding:14px;}
	.admin-card-body{font-size:16px;}
	.modal-card{padding:20px 16px;}
}
</style>