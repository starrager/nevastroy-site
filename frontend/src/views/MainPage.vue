<template>
    <div class="site-shell">
        <Header></Header>
        <main>
            <section class="hero">
                <img class="hero-image" src='/images/mainpage/slide1.jpg' alt="Современная архитектура коммерческого здания" />
                <div class="hero-overlay"></div>
                <div class="container hero-content">
                    <div class="eyebrow hero-eyebrow">
                        СТРОИТЕЛЬСТВО · ПРОЕКТИРОВАНИЕ · РЕАЛИЗАЦИЯ
                    </div>
                    <h1>
                        Создаём<br/>
                        пространство<br/>
                        <span>для будущего.</span>
                    </h1>
                    <p class="hero-description">
                        Комплексный подход к строительству объектов -
                        от первоначальной идеи до её воплощения.
                    </p>
                    <div class="hero-actions">
                        <a class="button button-light" href="#projects">Наши проекты</a>
                        <a class="text-link hero-link" href="#about">Узнать о компании</a>
                    </div>
                    <div class="hero-bottom">
                        <span>01 / 04</span>
                        <span>Надёжность в каждом решении</span>
                        <span>КАЗАНЬ · Татарстан</span>
                    </div>
                </div>
            </section>
            <section id="about" class="intro section">
                <div class="container">
                    <div class="section-heading">
                        <span class="section-index">01 - О КОМПАНИИ</span>
                        <span class="section-note">Профессиональный подход к каждому объекту</span>
                    </div>
                    <div class="intro-grid">
                        <h2>
                            Строим не просто здания.
                            <span>Создаём основу для развития.</span>
                        </h2>
                        <div class="intro-copy">
                            <p>
                                Мы объединяем инженерный подход, современные технологии
                                и внимание к деталям, чтобы создавать функциональные
                                и долговечные объекты.
                            </p>
                            <p>
                                Каждый проект требует точности, ответственности
                                и согласованной работы на всех этапах реализации.
                            </p>
                            <router-link to="/aboutus"><a class="underlined-link">Подробнее о компании <span>↗</span></a></router-link>
                        </div>
                    </div>
                    <div class="stats">
                        <div class="stat">
                            <strong>01</strong>
                            <span>Единый подход к реализации</span>
                        </div>
                        <div class="stat">
                            <strong>360°</strong>
                            <span>Внимание ко всему проекту</span>
                        </div>
                        <div class="stat">
                            <strong>RT</strong>
                            <span>Работаем в Татарстане</span>
                        </div>
                        <div class="stat stat-note">
                            <span>Качество начинается</span>
                            <span>с продуманных решений.</span>
                        </div>
                    </div>
                </div>
            </section>
            <section id="services" class="services section">
                <div class="container">
                    <div class="section-heading">
                        <span class="section-index">02 - НАПРАВЛЕНИЯ</span>
                        <a class="underlined-link" href="#contacts">Все услуги <span>↗</span></a>
                    </div>
                    <div class="section-title-row">
                        <h2>Что мы делаем</h2>
                        <p>От отдельных строительных задач до комплексной реализации объектов.</p>
                    </div>
                    <div class="service-list">
                        <a v-for="service in services" :key="service.number" class="service-item" href="#contacts">
                            <span class="service-number">{{ service.number }}</span>
                            <div class="service-main">
                                <h3>{{ service.title }}</h3>
                                <p>{{ service.description }}</p>
                            </div>
                            <span class="service-arrow">↗</span>
                        </a>
                    </div>
                </div>
            </section>
            <section id="projects" class="projects section">
                <div class="container">
                    <div class="section-heading">
                        <span class="section-index">03 - ПОРТФОЛИО</span>
                        <span class="section-note">Примеры направлений работ</span>
                    </div>
                    <div class="section-title-row">
                        <h2>В фокусе - результат</h2>
                        <p>Каждый объект - это сочетание инженерных решений, функциональности и архитектуры.</p>
                    </div>
                    <div class="project-grid">
                        <a v-for="(project,index) in projects" :key="project.title" class="project-card" href="#contacts">
                            <div class="project-image-wrap">
                                <img :src="project.image" :alt="project.title" loading="lazy" />
                                <span class="project-number">0{{ index + 1 }}</span>
                            </div>
                            <div class="project-info">
                                <div>
                                    <span class="project-category">{{ project.category }}</span>
                                    <h3>{{ project.title }}</h3>
                                </div>
                            </div>
                        </a>
                    </div>
                    <p class="portfolio-disclaimer">
                        Визуальные примеры для концепции сайта. Не являются подтверждёнными объектами компании.
                    </p>
                </div>
            </section>
            <div v-if="showCookie" class="cookie-banner">
                Мы используем cookie для аналитики. 
                <router-link to="/privacy">Подробнее</router-link>
                <button @click="acceptCookie">Принять</button>
            </div>
        </main>
        <Footer></Footer>
    </div>
</template>

<script setup lang="ts">
import {ref,onMounted} from 'vue'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'

const menuOpen=ref(false)
const scrollToTop=()=>{
    window.scrollTo({top:0,behavior:'smooth'})
}
const showCookie=ref(true)

const services=[
    {
        number:'01',
        title:'Промышленное строительство',
        description:'Строительство производственных зданий и промышленных объектов.',
    },
    {
        number:'02',
        title:'Коммерческая недвижимость',
        description:'Возведение зданий для бизнеса, торговли и инфраструктуры.',
    },
    {
        number:'03',
        title:'Общестроительные работы',
        description:'Комплексная реализация строительных и монтажных работ.',
    },
    {
        number:'04',
        title:'Реконструкция объектов',
        description:'Модернизация и обновление существующих зданий и сооружений.',
    }
]   
const projects=[
    {
        title:'Промышленный комплекс',
        category:'Промышленное строительство',
        image:'/images/mainpage/slide2.jpg'
    },
    {
        title:'Современный деловой центр',
        category:'Коммерческая недвижимость',
        image:'/images/mainpage/slide3.jpg'
    },
    {
        title:'Объект городской инфраструктуры',
        category:'Общестроительные работы',
        image:'/images/mainpage/slide4.jpg'
    }
]

const acceptCookie=()=>{
    localStorage.setItem('cookie-accepted','true')
    showCookie.value=false
}

onMounted(()=>{
    showCookie.value=!localStorage.getItem('cookie-accepted')
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');
.cookie-banner{
    position:fixed;
    bottom:20px;
    left:50%;
    transform:translateX(-50%);
    z-index:9999;
    max-width:520px;
    width:calc(100% - 40px);
    background:#252724;
    color:#f7f7f4;
    padding:16px 20px;
    border-radius:10px;
    box-shadow:0 10px 30px rgba(0,0,0,0.25);
    display:flex;
    align-items:center;
    gap:12px;
    flex-wrap:wrap;
    font-size:14px;
    line-height:1.5;
}
.cookie-banner a{
    color:#ed3434;
    text-decoration:underline;
}
.cookie-banner button{
    margin-left:auto;
    padding:8px 16px;
    background:#ed3434;
    color:#fff;
    border:none;
    border-radius:6px;
    font-family:inherit;
    font-size:14px;
    font-weight:700;
    cursor:pointer;
    transition:background .2s;
}
.cookie-banner button:hover{
    background:#d92f2f;
}
:root{
    font-family:'Manrope',Arial,sans-serif;
    font-size:16px;
    color:#252724;
    background:#f7f7f4;
    font-synthesis:none;
    text-rendering:optimizeLegibility;
    -webkit-font-smoothing:antialiased;
    -moz-osx-font-smoothing:grayscale;
    --paper:#f7f7f4;
    --white:#fff;
    --ink:#252724;
    --muted:#777a73;
    --line:#dedfd9;
    --dark:#292c28;
    --container:1240px;
}
*{
    box-sizing:border-box;
}
html{
    scroll-behavior:smooth;
    scroll-padding-top:90px;
}
body{
    margin:0;
    min-width:320px;
}
body,
button,
a{
    font-family:'Manrope',Arial,sans-serif;
}
a{
    color:inherit;
    text-decoration:none;
}
button{
    color:inherit;
}
img{
    display:block;
    max-width:100%;
}
button,
a{
    -webkit-tap-highlight-color:transparent;
}
button:focus-visible,
a:focus-visible{
    outline:2px solid #797d72;
    outline-offset:4px;
}
.container{
    width:min(var(--container),calc(100% - 80px));
    margin-inline:auto;
}
.site-shell{
    overflow:clip;
}
.hero{
    position:relative;
    min-height:620px;
    display:flex;
    align-items:stretch;
    background:#252b2c;
    color:#fff;
}
.hero-image,
.hero-overlay{
    position:absolute;
    inset:0;
    width:100%;
    height:100%;
}
.hero-image{
    object-fit:cover;
    object-position:center 52%;
    filter:saturate(0.82) brightness(0.78) contrast(1.08);
}
.hero-overlay{
    background:linear-gradient(90deg,rgba(13,20,22,0.88) 0%,rgba(19,27,29,0.62) 48%,rgba(19,27,29,0.20) 100%),linear-gradient(0deg,rgba(13,20,22,0.52),transparent 48%);
}
.hero-content{
    position:relative;
    display:flex;
    flex-direction:column;
    align-items:flex-start;
    padding-top:clamp(70px,7vw,96px);
    padding-bottom:30px;
}
.eyebrow,
.section-index{
    font-size:13px;
    letter-spacing:0.13em;
    font-weight:700;
}
.hero-eyebrow{
    display:flex;
    align-items:center;
    gap:12px;
    color:#d5d7ce;
}
.hero h1{
    margin:26px 0 20px;
    max-width:720px;
    font-size:clamp(48px,5.5vw,74px);
    line-height:1.06;
    letter-spacing:-.055em;
    font-weight:500;
}
.hero h1 span{
    color:#d1d2c9;
}
.hero-description{
    max-width:520px;
    margin:0;
    color:#e1e2dc;
    font-size:18px;
    line-height:1.7;
}
.hero-actions{
    display:flex;
    align-items:center;
    gap:28px;
    margin-top:34px;
}
.button{
    min-height:54px;
    display:inline-flex;
    justify-content:center;
    align-items:center;
    gap:30px;
    padding:0 24px;
    font-size:16px;
    font-weight:700;
    transition:background 0.2s ease,color 0.2s ease,border-color 0.2s ease;
}
.button span{
    font-size:20px;
}
.button-light{
    background:var(--paper);
    color:var(--ink);
}
.button-light:hover{
    background:#dedfd9;
}
.text-link{
    display:inline-flex;
    align-items:center;
    gap:12px;
    font-size:16px;
    font-weight:600;
}
.hero-link{
    color:#fff;
}
.hero-bottom{
    width:100%;
    display:flex;
    justify-content:space-between;
    gap:20px;
    margin-top:auto;
    padding-top:42px;
    color:#dedfd9;
    font-size:12px;
    letter-spacing:0.1em;
}
.section{
    padding-block:68px;
}
.section-heading{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:20px;
    padding-bottom:19px;
    border-bottom:1px solid var(--line);
}
.section-index{
    color:#6c7067;
}
.section-note{
    color:var(--muted);
    font-size:14px;
}
.section-title-row{
    display:flex;
    align-items:flex-end;
    justify-content:space-between;
    gap:40px;
    margin:28px 0 30px;
}
.section-title-row h2{
    margin:0;
    font-size:clamp(34px,3.8vw,48px);
    font-weight:500;
    letter-spacing:-0.055em;
    line-height:1.15;
}
.section-title-row>p{
    max-width:340px;
    margin:0 0 5px;
    color:var(--muted);
    font-size:16px;
    line-height:1.75;
}
.intro{
    background:var(--paper);
}
.intro-grid{
    display:grid;
    grid-template-columns:1.25fr 0.75fr;
    gap:56px;
    padding:34px 0 42px;
}
.intro-grid h2{
    max-width:650px;
    margin:0;
    font-size:clamp(34px,3.8vw,48px);
    line-height:1.15;
    letter-spacing:-0.055em;
    font-weight:500;
}
.intro-grid h2 span{
    display:block;
    color:#92958c;
}
.intro-copy{
    padding-top:5px;
}
.intro-copy p{
    margin:0 0 17px;
    color:#696c65;
    font-size:16px;
    line-height:1.75;
}
.underlined-link{
    display:inline-flex;
    align-items:center;
    gap:22px;
    padding-bottom:8px;
    border-bottom:1px solid #999c92;
    font-size:16px;
    font-weight:700;
}
.intro-copy .underlined-link{
    margin-top:12px;
}
.stats{
    display:grid;
    grid-template-columns:repeat(4,1fr);
    border-top:1px solid var(--line);
    border-bottom:1px solid var(--line);
}
.stat{
    min-height:108px;
    display:flex;
    flex-direction:column;
    justify-content:center;
    gap:12px;
    padding:20px 24px;
    border-right:1px solid var(--line);
}
.stat:first-child{
    padding-left:0;
}
.stat:last-child{
    border-right:0;
}
.stat strong{
    font-size:34px;
    font-weight:500;
    letter-spacing:-0.05em;
}
.stat>span{
    color:var(--muted);
    font-size:14px;
    line-height:1.7;
}
.stat-note{
    justify-content:center;
    gap:3px;
}
.services{
    background:#efefeb;
}
.service-list{
    border-top:1px solid #d5d6d0;
}
.service-item{
    display:grid;
    grid-template-columns:70px minmax(0,1fr) 30px;
    align-items:center;
    gap:24px;
    padding:20px 12px 20px 0;
    border-bottom:1px solid #d5d6d0;
    transition:padding 0.8s ease;
}
.service-item:hover{
    padding-left:10px;
    padding-right:2px;
}
.service-number{
    align-self:start;
    padding-top:6px;
    color:#85887f;
    font-size:14px;
}
.service-main h3{
    margin:0 0 8px;
    font-size:clamp(21px,2.62vw,28px);
    font-weight:500;
    letter-spacing:-0.035em;
}
.service-main p{
    margin:0;
    color:var(--muted);
    font-size:15px;
    line-height:1.8;
}
.service-arrow{
    justify-self:end;
    font-size:23px;
    transition:transform 0.2s ease;
}
.service-item:hover .service-arrow{
    transform:translate(3px,-3px);
}
.projects{
    background:var(--paper);
}
.project-grid{
    display:grid;
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:30px 22px;
}
.project-card:first-child{
    grid-column:span 2;
}
.project-image-wrap{
    position:relative;
    height:300px;
    overflow:hidden;
    background:#dedfd9;
}
.project-card:first-child .project-image-wrap{
    height:clamp(300px,44vw,520px);
}
.project-image-wrap img{
    width:100%;
    height:100%;
    object-fit:cover;
    filter:saturate(0.65);
}
.project-number,
.project-open{
    position:absolute;
    display:flex;
    align-items:center;
    justify-content:center;
    background:rgba(247,247,244,0.94);
    color:var(--ink);
}
.project-number{
    top:15px;
    left:15px;
    min-width:35px;
    height:30px;
    font-size:12.5px;
}
.project-open{
    right:15px;
    bottom:15px;
    width:37px;
    height:37px;
    font-size:21px;
}
.project-info{
    display:flex;
    justify-content:space-between;
    align-items:flex-end;
    gap:20px;
    padding-top:18px;
}
.project-category{
    color:var(--muted);
    font-size:14px;
}
.project-info h3{
    margin:8px 0 0;
    font-size:23px;
    font-weight:500;
    letter-spacing:-0.035em;
}
.project-location{
    flex-shrink:0;
    color:var(--muted);
    font-size:14px;
}
.portfolio-disclaimer{
    margin:32px 0 0;
    color:var(--muted);
    font-size:14px;
    line-height:1.8;
}
.contact-banner{
    background:#e9eae4;
    padding:58px 0;
}
.contact-banner-inner{
    display:flex;
    align-items:flex-end;
    justify-content:space-between;
    gap:40px;
}
.contact-banner h2{
    margin:28px 0 18px;
    font-size:clamp(44.8px,6.25vw,71.68px);
    line-height:1.05;
    letter-spacing:-0.06em;
    font-weight:500;
}
.contact-banner h2 span{
    color:#898d82;
}
.contact-banner p{
    max-width:380px;
    margin:0;
    color:#696c65;
    font-size:16px;
    line-height:1.75;
}
.button-dark{
    flex-shrink:0;
    background:var(--dark);
    color:#fff;
}
.button-dark:hover{
    background:#484b44;
}
@media (max-width:1000px){
    .container{
        width:calc(100% - 48px);
    }
    .section{
        padding-block:60px;
    }
    .intro-grid{
        gap:30px;
    }
    .stats{
        grid-template-columns:repeat(2,1fr);
    }
    .stat{
        padding:20px;
        border-bottom:1px solid var(--line);
    }
    .stat:first-child{
        padding-left:20px;
    }
    .stat:nth-child(2){
        border-right:0;
    }
    .stat:nth-child(3),
    .stat:nth-child(4){
        border-bottom:0;
    }
    .project-grid{
        gap:24px 18px;
    }
}
@media (max-width:760px){
    .container{
        width:calc(100% - 40px);
    }
    .hero{
        min-height:620px;
        height:auto;
    }
    .hero-image{
        object-position:58% center;
    }
    .hero-overlay{
        background:linear-gradient(90deg,rgba(13,20,22,0.88),rgba(13,20,22,0.55)),linear-gradient(0deg,rgba(13,20,22,0.55),transparent);
    }
    .hero-content{
        padding-top:85px;
        padding-bottom:25px;
    }
    .hero-eyebrow{
        font-size:10px;
        letter-spacing:0.09em;
        line-height:1.7;
        flex-wrap:wrap;
    }
    .hero h1{
        font-size:clamp(42px,8.5vw,58px);
        line-height:1.08;
        letter-spacing:-0.055em;
        margin:30px 0 20px;
    }
    .hero-description{
        max-width:430px;
        font-size:15px;
        line-height:1.7;
    }
    .hero-actions{
        width:100%;
        align-items:flex-start;
        flex-direction:column;
        gap:20px;
        margin-top:28px;
    }
    .button{
        min-height:52px;
        padding:0 22px;
        font-size:14px;
    }
    .hero-link{
        font-size:14px;
    }
    .hero-bottom{
        flex-wrap:wrap;
        gap:10px;
        padding-top:35px;
        font-size:9px;
        letter-spacing:0.06em;
    }
    .hero-bottom span:nth-child(2){
        display:none;
    }
    .section{
        padding-block:48px;
    }
    .section-heading{
        align-items:flex-start;
        gap:12px;
        padding-bottom:16px;
    }
    .section-index{
        font-size:10px;
        letter-spacing:0.09em;
    }
    .section-note{
        max-width:48%;
        text-align:right;
        font-size:11px;
        line-height:1.5;
    }
    .section-title-row{
        flex-direction:column;
        align-items:flex-start;
        gap:14px;
        margin:26px 0 24px;
    }
    .section-title-row h2{
        font-size:clamp(32px,7vw,42px);
        line-height:1.12;
    }
    .section-title-row>p{
        max-width:100%;
        font-size:14px;
        line-height:1.7;
    }
    .intro-grid{
        grid-template-columns:1fr;
        gap:20px;
        padding:28px 0 30px;
    }
    .intro-grid h2{
        font-size:clamp(32px,7vw,42px);
        line-height:1.15;
    }
    .intro-copy{
        padding-top:0;
    }
    .intro-copy p{
        font-size:14px;
        line-height:1.8;
        margin-bottom:14px;
    }
    .underlined-link{
        font-size:14px;
        gap:14px;
    }
    .stats{
        grid-template-columns:repeat(2,minmax(0,1fr));
    }
    .stat{
        min-height:110px;
        padding:18px 14px;
        gap:8px;
    }
    .stat:first-child{
        padding-left:0;
    }
    .stat strong{
        font-size:29px;
    }
    .stat>span{
        font-size:12px;
        line-height:1.6;
    }
    .stat:nth-child(2){
        padding-left:18px;
    }
    .stat:nth-child(3){
        padding-left:0;
        border-right:1px solid var(--line);
    }
    .stat:nth-child(4){
        padding-left:18px;
    }
    .service-list{
        margin-top:5px;
    }
    .service-item{
        grid-template-columns:30px minmax(0,1fr) 20px;
        gap:12px;
        padding:22px 0;
    }
    .service-item:hover{
        padding-left:0;
        padding-right:0;
    }
    .service-number{
        font-size:12px;
        padding-top:5px;
    }
    .service-main h3{
        font-size:19px;
        line-height:1.35;
        margin-bottom:8px;
    }
    .service-main p{
        font-size:13px;
        line-height:1.65;
    }
    .service-arrow{
        font-size:20px;
    }
    .project-grid{
        grid-template-columns:1fr;
        gap:30px;
    }
    .project-card:first-child{
        grid-column:auto;
    }
    .project-image-wrap,
    .project-card:first-child .project-image-wrap{
        height:clamp(210px,62vw,340px);
    }
    .project-image-wrap img{
        object-position:center;
    }
    .project-number{
        top:12px;
        left:12px;
        min-width:32px;
        height:28px;
    }
    .project-open{
        right:12px;
        bottom:12px;
    }
    .project-info{
        flex-direction:column;
        align-items:flex-start;
        gap:8px;
        padding-top:14px;
    }
    .project-category{
        font-size:12px;
        line-height:1.6;
    }
    .project-info h3{
        font-size:20px;
        line-height:1.35;
        margin-top:5px;
    }
    .portfolio-disclaimer{
        margin-top:25px;
        font-size:12px;
        line-height:1.7;
    }
    .contact-banner{
        padding:42px 0;
    }
    .contact-banner-inner{
        flex-direction:column;
        align-items:flex-start;
        gap:25px;
    }
    .contact-banner h2{
        font-size:clamp(38px,9vw,54px);
        line-height:1.08;
        margin:22px 0 15px;
    }
    .contact-banner p{
        font-size:14px;
        line-height:1.7;
    }
    .button-dark{
        min-height:52px;
    }
    .cookie-banner{
        bottom:12px;
        width:calc(100% - 24px);
        padding:14px;
        gap:10px;
        font-size:12px;
        line-height:1.6;
    }
    .cookie-banner button{
        min-height:42px;
        margin-left:auto;
        padding:8px 18px;
        font-size:13px;
    }
}
@media (max-width:420px){
    .container{
        width:calc(100% - 32px);
    }
    .hero{
        min-height:590px;
    }
    .hero-content{
        padding-top:75px;
    }
    .hero-eyebrow{
        font-size:9px;
    }
    .hero h1{
        font-size:39px;
        line-height:1.1;
    }
    .hero-description{
        font-size:14px;
    }
    .hero-bottom{
        font-size:8px;
    }
    .section{
        padding-block:40px;
    }
    .section-title-row h2,
    .intro-grid h2{
        font-size:32px;
    }
    .stat{
        min-height:100px;
        padding:14px 10px;
    }
    .stat:nth-child(2),
    .stat:nth-child(4){
        padding-left:14px;
    }
    .stat strong{
        font-size:26px;
    }
    .stat>span{
        font-size:11px;
    }
    .service-item{
        grid-template-columns:25px minmax(0,1fr) 18px;
        gap:9px;
    }
    .service-main h3{
        font-size:17px;
    }
    .service-main p{
        font-size:12px;
    }
    .project-image-wrap,
    .project-card:first-child .project-image-wrap{
        height:230px;
    }
    .project-info h3{
        font-size:18px;
    }
    .contact-banner h2{
        font-size:38px;
    }
}
@media (max-width:360px){
    .container{
        width:calc(100% - 28px);
    }
    .hero h1{
        font-size:35px;
    }
    .hero-eyebrow{
        font-size:8px;
    }
    .hero-bottom{
        font-size:7px;
    }
    .section-index{
        font-size:9px;
    }
    .section-note{
        font-size:10px;
    }
    .section-title-row h2,
    .intro-grid h2{
        font-size:29px;
    }
    .stat strong{
        font-size:24px;
    }
    .cookie-banner{
        font-size:11px;
    }
}
@media (hover:none){
    .service-item:hover{
        padding-left:0;
        padding-right:0;
    }
    .service-item:hover .service-arrow{
        transform:none;
    }
    .button-light:hover{
        background:var(--paper);
    }
    .button-dark:hover{
        background:var(--dark);
    }
}
@media (prefers-reduced-motion:reduce){
    *,
    *::before,
    *::after{
        scroll-behavior:auto !important;
        animation-duration:0.01ms !important;
        transition-duration:0.01ms !important;
    }
}
</style>