<template>
<div class="inner-page">
    <Header/>
    <main>
        <section class="inner-hero">
            <div class="container">
                <span class="page-kicker">06 / БУДЕМ НА СВЯЗИ</span>
                <h1>Контакты<span>.</span></h1>
                <p>Свяжитесь с нами, чтобы обсудить ваш проект, получить консультацию или задать вопрос.</p>
                <div class="page-breadcrumb">Главная / Контакты</div>
            </div>
        </section>
        <section class="inner-section">
            <div class="container">
                <div class="page-heading">
                    <span>КОНТАКТНАЯ ИНФОРМАЦИЯ</span>
                    <span>НЕВАСТРОЙ</span>
                </div>
                <div class="contacts-layout">
                    <div class="contacts-info">
                        <h2 class="section-title">Информация</h2>
                        <p class="section-desc">Контактные данные</p>
                        <hr>
                        <div class="info-block">
                            <p><strong>Торговая марка НЕВАСТРОЙ</strong></p>
                            
                            <h5>Реквизиты:</h5>
                            <p>ООО «Авикомтрейд»</p>
                            
                            <h5>УНП:</h5>
                            <p>562523134</p>
                            
                            <h5 class="h5">Юридический адрес:</h5>
                            <p>Республика Татарстан, 220002<br>г. Казань, пр-т. Машерова, 25-3, комн. 409</p>
                            
                            <h5>Телефоны:</h5>
                            <p>тел./ф.: +797 (23) 563 34 55</p>
                            <p>тел./ф. бухгалтерии: 8 (932) 84652 34</p>
                            <p>+795 (76) 968-57-25 – мобильный</p>
                            
                            <h5>Email:</h5>
                            <p><a href="mailto:nevastroy.by@gmail.com">nevastroy.by@gmail.com</a></p>
                            
                            <h5>Сайт:</h5>
                            <p><a href="" target="_blank"></a></p>
                            
                            <h5>Расчетный счет:</h5>
                            <p>4614112042569</p>
                            
                            <h5>Банк:</h5>
                            <p>ЗАО «Белорусско-Швейцарский Банк «БСБ Банк»<br>г. Минск, пр-т Победителей, д.23/4<br>БИК 592251975</p>
                            
                            <h5>Директор:</h5>
                            <p>Вечер Анатолий Дмитриевич</p>
                        </div>
                    </div>

                    <div class="contacts-form">
                        <h2 class="section-title">Обратная связь</h2>
                        <p class="section-desc">Оставьте нам сообщение</p>
                        <hr>
                        <form @submit.prevent="submit">
                            <div class="form-group">
                                <label>Имя <span>*</span></label>
                                <input type="text" v-model="name" placeholder="Иванов Иван Иванович" required>
                            </div>
                            <div class="form-group">
                                <label>E-mail <span>*</span></label>
                                <input type="email" v-model="email" placeholder="Ваш E-mail" required>
                            </div>
                            <div class="form-group">
                                <label>Телефон</label>
                                <input type="phone" v-model="phone" placeholder="Ваш телефон" required>
                            </div>
                            <div class="form-group">
                                <label>Сообщение <span>*</span></label>
                                <textarea rows="5" v-model="message" placeholder="Ваше сообщение" required></textarea>
                            </div>
                            <div class="form-group">
                                    <label>Фото объекта (необязательно)</label>
                                    <label class="photo-upload":class="{'has-file':!!photoUrl,'is-loading':uploading }">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            @change="onFileChange"
                                            class="photo-input"
                                        />
                                    
                                        <template v-if="!photoUrl&&!uploading">
                                            <span class="photo-icon">⬆</span>
                                            <span class="photo-title">Нажмите, чтобы загрузить фото</span>
                                            <span class="photo-hint">JPG, PNG, WEBP · до 30 MB</span>
                                        </template>
                                    
                                        <template v-if="uploading">
                                            <span class="photo-spinner"></span>
                                            <span class="photo-title">Загрузка...</span>
                                        </template>
                                    
                                        <template v-if="photoUrl&&!uploading">
                                            <img :src="photoUrl" alt="Превью" class="photo-preview" />
                                            <span class="photo-change">Заменить фото</span>
                                        </template>
                                    </label>
                                </div>
                            <button type="submit" class="submit-btn":disabled="!agree||isSubmitting">{{isSubmitting?'Отправка...':'Отправить'}}</button>
                            <label class="consent">
                                <input type="checkbox" v-model="agree"/>
                                <span>
                                    Я даю согласие на обработку персональных данных в соответствии с
                                    <router-link to="/privacy" target="_blank">Политикой конфиденциальности</router-link>
                                </span>
                            </label>
                        </form>
                    </div>
                </div>

                <div v-if="showSuccess" class="modal-overlay" @click.self="showSuccess=false">
                    <div class="modal-card">
                        <div class="modal-icon">✓</div>
                        <h3>Спасибо!</h3>
                        <p>Ваша заявка принята. Мы свяжемся с вами в ближайшее время.</p>
                        <button @click="showSuccess=false" class="modal-btn">Отлично</button>
                    </div>
                </div>
            </div>
        </section>
    </main>
    <Footer/>
</div>
</template>

<script setup lang="ts">
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'

import {ref} from 'vue'
import axios from 'axios'
import {useToast} from 'vue-toastification'
import emailjs from '@emailjs/browser'

const name=ref('')
const email=ref('')
const phone=ref('')
const message=ref('')
const toast=useToast()
const showSuccess=ref(false)
const agree=ref(false)
const isSubmitting=ref(false)
const photoUrl=ref<string>('')
const uploading=ref(false)

const submit=async()=>{
    try{
        if(!agree.value)return
        if(isSubmitting.value)return
        isSubmitting.value=true

        if(!message.value||!name.value||!email.value||!phone.value){
            alert('Заполните все поля!')
            return
        }

        const response=await axios.post(`${import.meta.env.VITE_API_URL}/api/add`,{
            name:name.value,email:email.value,phone:phone.value,message:message.value,photo:photoUrl.value?String(photoUrl.value):null
        })

        try{
            emailjs.send(
            import.meta.env.VITE_EMAILJS_SERVICE_ID,
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            {
                to_email:email.value,
                name:name.value
            },
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        )
        console.log('Письмо отправлено!')
        }catch(error){console.error('Ошибка отправки письма: ',error)}

        name.value=''
        email.value=''
        phone.value=''
        message.value=''
        showSuccess.value=true

        toast.success('Заявка отправлена')
        agree.value=false
    }catch(error){
        console.log(error)
    }finally{isSubmitting.value=false}
}

const onFileChange=async(e:Event)=>{
    const file=(e.target as HTMLInputElement).files?.[0]
    if(!file)return

    if (file.size>30*1024*1024){
        toast.error('Файл больше 10 MB. Выберите фото поменьше.')
        return
    }

    uploading.value=true
    try{
        const formData=new FormData()
        formData.append('image',file)

        const res=await axios.post(`${import.meta.env.VITE_API_URL}/api/upload-photo`,
            formData,
            {headers:{'Content-Type':'multipart/form-data'}}
        )
        photoUrl.value=res.data.url
        console.log('Фото загружено.')
    }catch(error){
        console.error(error)
        toast.error('Не удалось загрузить фото.')
    }finally{uploading.value=false}
}
</script>

<style scoped>
.photo-upload{
    position:relative;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    gap:6px;
    min-height:140px;
    padding:20px;
    border:1px dashed #c8c9c2;
    background:#fafaf7;
    color:#777a73;
    font-family:inherit;
    text-align:center;
    cursor:pointer;
    transition:border-color .2s,background .2s;
}
.photo-upload:hover{
    border-color:#292c28;
    background:#f2f2ec;
}
.photo-upload.has-file{
    padding:10px;
    border-style:solid;
    border-color:#292c28;
    background:#fff;
}
.photo-upload.is-loading{
    cursor:wait;
    pointer-events:none;
    opacity:.7;
}
.photo-input{
    position:absolute;
    inset:0;
    width:100%;
    height:100%;
    opacity:0;
    cursor:pointer;
}
.photo-icon{
    font-size:22px;
    color:#292c28;
    line-height:1;
}
.photo-title{
    font-size:14px;
    font-weight:700;
    color:#292c28;
}
.photo-hint{
    font-size:12px;
    color:#999c92;
}
.photo-preview{
    max-width:100%;
    max-height:220px;
    object-fit:contain;
    display:block;
    border-radius:4px;
}
.photo-change{
    margin-top:6px;
    font-size:12px;
    font-weight:700;
    color:#777a73;
    text-decoration:underline;
}
.photo-spinner{
    width:24px;
    height:24px;
    border:2px solid #dedfd9;
    border-top-color:#292c28;
    border-radius:50%;
    animation:spin .8s linear infinite;
}
@keyframes spin{
    to{transform:rotate(360deg);}
}
.consent{
    display:flex;
    align-items:flex-start;
    gap:3px;
    padding-top:9px;
    font-size:14px;
    line-height:1.5;
    color:#777a73;
    cursor:pointer;
    user-select:none;
}
.consent input[type="checkbox"]{
    flex-shrink:0;
    width:18px;
    height:18px;
    margin-top:2px;
    accent-color:#292c28;
    cursor:pointer;
}
.consent span a{
    color:#292c28;
    text-decoration:underline;
    transition:color .2s;
}
.consent span a:hover{
    color:#d92f2f;
}
.submit-btn:disabled{
    background:#b5b7b0;
    color:#f7f7f4;
    cursor:not-allowed;
    opacity:0.7;
}
.submit-btn:disabled:hover{
    background:#b5b7b0;
}
.container{
    width:min(1240px,calc(100% - 80px));
    margin-inline:auto;
}
.inner-page{
    background:#f7f7f4;
    color:#252724;
    min-height:100vh;
}
.inner-hero{
    background:#252c2e;
    color:#fff;
    padding:88px 0 36px;
}
.page-kicker{
    font-size:13px;
    letter-spacing:.14em;
    color:#c5c8c0;
    font-weight:700;
}
.inner-hero h1{
    margin:34px 0 18px;
    font-size:clamp(48px,6vw,76px);
    font-weight:500;
    letter-spacing:-.06em;
    line-height:1.05;
}
.inner-hero h1 span{
    color:#ed3434;
}
.inner-hero p{
    max-width:570px;
    color:#d1d3cd;
    font-size:18px;
    line-height:1.8;
}
.page-breadcrumb{
    margin-top:65px;
    padding-top:18px;
    border-top:1px solid rgba(255,255,255,.2);
    font-size:13px;
    color:#b8bbb3;
}
.inner-section{
    padding:65px 0 80px;
}
.page-heading{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:20px;
    padding-bottom:20px;
    border-bottom:1px solid #dedfd9;
    color:#74776e;
    font-size:12px;
    font-weight:700;
    letter-spacing:.12em;
}
.section-title{
    margin:0 0 10px;
    font-size:28px;
    font-weight:500;
    letter-spacing:-.04em;
    color:#292c28;
}
.section-desc{
    margin:0 0 20px;
    font-size:14px;
    color:#777a73;
}
hr{
    margin:0 0 30px;
    border:0;
    border-top:1px solid #dedfd9;
}
.info-block h5{
    margin:10px 0;
    font-size:20px;
    font-weight:500;
    letter-spacing:-.04em;
    color:#292c28;
}
.info-block p{
    margin:0 0 10px;
    font-size:16px;
    line-height:1.6;
    color:#292c28;
}
.info-block a{
    color:#292c28;
    text-decoration:none;
    transition:color .2s;
}
.info-block a:hover{
    color:#d92f2f;
}
.form-group{
    margin-bottom:20px;
    display:flex;
    flex-direction:column;
    gap:8px;
}
.form-group label{
    font-size:13px;
    font-weight:700;
    color:#292c28;
}
.form-group label span{
    color:#d92f2f;
}
.form-group input,
.form-group textarea{
    width:100%;
    padding:14px 16px;
    border:1px solid #d8d9d2;
    background:#fff;
    color:#292c28;
    font-family:inherit;
    font-size:15px;
    transition:border-color .2s;
}
.form-group input:focus,
.form-group textarea:focus{
    outline:none;
    border-color:#292c28;
}
.form-group textarea{
    resize:vertical;
}
.submit-btn{
    padding:15px 30px;
    background:#292c28;
    color:#fff;
    border:none;
    font-family:inherit;
    font-size:15px;
    font-weight:700;
    cursor:pointer;
    transition:background .2s;
}
.submit-btn:hover{
    background:#444740;
}
.form-note{
    margin:10px 0 0;
    font-size:12px;
    color:#777a73;
}
.contacts-layout{
    display:grid;
    grid-template-columns:1fr 1.5fr;
    gap:65px;
    padding-top:40px;
}
@media(max-width:760px){
    .container{
        width:calc(100% - 40px);
    }
    .inner-hero{
        padding-top:65px;
    }
    .inner-hero h1{
        font-size:48px;
    }
    .inner-hero p{
        font-size:16px;
    }
    .inner-section{
        padding:48px 0 55px;
    }
    .contacts-layout{
        grid-template-columns:1fr;
        gap:25px;
        padding-top:28px;
    }
}
@media(max-width:420px){
    .container{
        width:calc(100% - 32px);
    }
    .inner-hero h1{
        font-size:41px;
    }
    .inner-hero p{
        font-size:15px;
    }
    .page-heading{
        font-size:10px;
    }
}
.modal-overlay{
    position:fixed;
    inset:0;
    background:rgba(0,0,0,0.6);
    display:flex;
    align-items:center;
    justify-content:center;
    z-index:1000;
}
.modal-card{
    background:#fff;
    padding:40px;
    border-radius:12px;
    text-align:center;
    max-width:400px;
    width:100%;
    animation:popIn 0.3s ease;
}
.modal-icon{
    width:60px;
    height:60px;
    background:#397d20;
    color:#fff;
    font-size:32px;
    border-radius:50%;
    display:flex;
    align-items:center;
    justify-content:center;
    margin:0 auto 20px;
}
.modal-card h3{
    margin:0 0 10px;
    font-size:24px;
}
.modal-card p{
    color:#777a73;
    margin:0 0 25px;
    font-size:15px;
}
.modal-btn{
    padding:12px 30px;
    background:#292c28;
    color:#fff;
    border:none;
    border-radius:6px;
    cursor:pointer;
    font-weight:700;
}
@keyframes popIn{
    from{transform:scale(0.9);opacity:0;}
    to{transform:scale(1);opacity:1 }
}
@media(max-width:1000px){
	.container{width:calc(100% - 48px);}
	.contacts-layout{grid-template-columns:1fr;gap:40px;}
	.info-block h5{font-size:18px;}
	.info-block p{font-size:15px;}
}
@media(max-width:760px){
	.container{width:calc(100% - 40px);}
	.inner-hero{padding-top:65px;}
	.inner-hero h1{font-size:48px;}
	.inner-hero p{font-size:16px;}
	.page-breadcrumb{margin-top:40px;}
	.inner-section{padding:48px 0 55px;}
	.page-heading{font-size:11px;gap:12px;}
	.section-title{font-size:24px;}
	.contacts-layout{grid-template-columns:1fr;gap:28px;padding-top:28px;}
	.form-group input,.form-group textarea{padding:12px 14px;font-size:14px;}
	.submit-btn{width:100%;padding:14px 20px;}
	.consent{font-size:13px;}
	.photo-upload{min-height:130px;padding:16px;}
	.photo-preview{max-height:180px;}
	.modal-card{padding:28px 20px;margin:0 12px;}
	.modal-card h3{font-size:20px;}
	.modal-btn{width:100%;padding:13px;}
}
@media(max-width:420px){
	.container{width:calc(100% - 32px);}
	.inner-hero h1{font-size:41px;}
	.inner-hero p{font-size:15px;}
	.page-heading{font-size:10px;}
	.info-block h5{font-size:16px;}
	.info-block p{font-size:14px;}
	.section-title{font-size:22px;}
	.consent{font-size:12px;gap:6px;}
	.consent input[type="checkbox"]{width:16px;height:16px;}
}
</style>