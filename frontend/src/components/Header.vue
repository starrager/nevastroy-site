<template>
    <div class="topbar">
    <div class="container topbar-inner">
        <div class="topbar-left">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            <span>Качество, которому доверяют</span>
        </div>
        <div class="topbar-right">
            <span>Казань · Татарстан</span>
            <a href="mailto:nevastroy.by@gmail.com" class="topbar-mail">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                nevastroy.by@gmail.com
            </a>
        </div>
    </div>
</div>
    <header class="header">
        <div class="container header-inner">
            <a class="brand" href="#" aria-label="Главная страница">
                <span class="brand-logo">
                    <router-link to="/" @click.prevent="onLogoClick">
                        <img src="@/assets/logo2.png" alt="НЕВАСТРОЙ"/>
                    </router-link>
                </span>
            </a>
            <nav class="desktop-nav" aria-label="Основная навигация">
                <router-link to="/">Главная</router-link>
                <router-link to="/aboutus">О компании</router-link>
                <router-link to="/ourobjects">Объекты</router-link>
                <router-link to="/ourcertificates">Сертификаты</router-link>
                <router-link to="/ourservices">Услуги</router-link>
                <router-link to="/technic">Наша техника</router-link>
                <router-link to="/gallery">Галерея</router-link>
                <router-link to="/contacts">Контакты</router-link>
            </nav>
            <div class="header-contact">
                <a class="phone" href="tel:+79999999999">+7 999 999-99-99</a>
                <a class="header-cta">Обсудить проект <span>↗</span></a>
            </div>
            <button class="menu-toggle":class="{'is-open':menuOpen}" type="button" :aria-expanded="menuOpen" aria-label="Открыть меню" @click="menuOpen=!menuOpen">
                <span></span>
                <span></span>
            </button>
        </div>
        <nav v-if="menuOpen" class="mobile-nav" aria-label="Мобильная навигация">
            <router-link to="/" @click="menuOpen=false">Главная</router-link>
            <router-link to="/aboutus" @click="menuOpen=false">О компании</router-link>
            <router-link to="/ourobjects" @click="menuOpen=false">Объекты</router-link>
            <router-link to="/ourcertificates" @click="menuOpen=false">Сертификаты</router-link>
            <router-link to="/ourservices" @click="menuOpen=false">Услуги</router-link>
            <router-link to="/technic" @click="menuOpen=false">Наша техника</router-link>
            <router-link to="/gallery" @click="menuOpen=false">Галерея</router-link>
            <router-link to="/contacts" @click="menuOpen=false">Контакты</router-link>
            <a href="tel:+79999999999">+7 999 999-99-99</a>
        </nav>
    </header>
</template>

<script setup lang="ts">
import {ref} from 'vue'
import {useRouter} from 'vue-router'

const router=useRouter()
let taps=0
let timer:number|null=null
const menuOpen=ref(false)

const onLogoClick=()=>{
    taps++
    if(timer)clearTimeout(timer)
    timer=window.setTimeout(()=>{taps=0},1500)

    if(taps>=5){
        taps=0
        if(timer)clearTimeout(timer)
        router.push('/adminpanel')
    }
}
</script>

<style scoped>
.menu-toggle.is-open span:nth-child(1){
    transform:translateY(4.5px) rotate(45deg);
}
.menu-toggle.is-open span:nth-child(2){
    transform:translateY(-4.5px) rotate(-45deg);
}
.container{
    width:min(1240px,calc(100% - 80px));
    margin-inline:auto;
}
.topbar{
    background:#111617;
    color:#aab0a6;
    font-size:13px;
    letter-spacing:.04em;
    border-bottom:1px solid rgba(255,255,255,.06);
}
.topbar-inner{
    display:flex;
    align-items:center;
    justify-content:space-between;
    min-height:42px;
}
.topbar-left,
.topbar-right{
    display:flex;
    align-items:center;
    gap:10px;
}
.topbar-left svg{
    color:#ed3434;
    width:17px;
    height:17px;
}
.topbar-mail{
    display:inline-flex;
    align-items:center;
    gap:7px;
    color:#fff;
    text-decoration:none;
    padding:5px 11px;
    border:1px solid rgba(255,255,255,.14);
    border-radius:999px;
    transition:border-color .2s,color .2s;
}
.topbar-mail:hover{
    border-color:#ed3434;
    color:#ed3434;
}
.header{
    position:relative;
    z-index:100;
    background:#252c2e;
    color:#f7f7f4;
    border-bottom:1px solid rgba(255,255,255,.12);
    box-shadow:0 8px 24px rgba(0,0,0,.13);
}
.header-inner{
    min-height:100px;
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:24px;
    padding-block:10px;
}
.brand{
    display:inline-flex;
    align-items:center;
    flex-shrink:0;
    text-decoration:none;
}
.brand-logo{
    display:flex;
    align-items:center;
}
.brand-logo img{
    display:block;
    width:190px;
    max-height:85px;
    object-fit:contain;
}
.desktop-nav{
    display:flex;
    align-items:center;
    justify-content:center;
    gap:clamp(8px,1vw,15px);
    flex:1;
    flex-wrap:nowrap;
}
.desktop-nav a{
    position:relative;
    padding-bottom:5px;
    color:#f4f5f1;
    font-size:14px;
    font-weight:600;
    text-decoration:none;
    white-space:nowrap;
    transition:color .2s ease;
}
.desktop-nav a:hover,
.desktop-nav a.router-link-active{
    color:#ed3434;
}
.desktop-nav a::after{
    content:"";
    position:absolute;
    left:0;
    bottom:0;
    width:100%;
    height:2px;
    background:#ed3434;
    transform:scaleX(0);
    transform-origin:right;
    transition:transform .3s ease;
}
.desktop-nav a:hover::after,
.desktop-nav a.router-link-active::after{
    transform:scaleX(1);
    transform-origin:left;
}
.header-contact{
    display:flex;
    flex-direction:column;
    align-items:flex-end;
    gap:5px;
    flex-shrink:0;
}
.phone{
    color:#f4f5f1;
    font-size:14px;
    font-weight:600;
    text-decoration:none;
    white-space:nowrap;
    transition:color .2s;
}
.phone:hover{
    color:#ed3434;
}
.header-cta{
    color:#d7d9d3;
    font-size:12px;
    text-decoration:none;
    white-space:nowrap;
}
.header-cta span{
    color:#ed3434;
    margin-left:5px;
}
.menu-toggle,
.mobile-nav{
    display:none;
}
@media (max-width:1200px){
    .container{
        width:calc(100% - 48px);
    }
    .header-inner{
        gap:15px;
    }
    .brand-logo img{
        width:155px;
    }
    .desktop-nav{
        gap:9px;
    }
    .desktop-nav a{
        font-size:11px;
    }
    .phone{
        font-size:12px;
    }
    .header-cta{
        font-size:10px;
    }
}
@media (max-width:1000px){
    .header-inner{
        min-height:82px;
    }
    .brand-logo img{
        width:145px;
    }
    .desktop-nav{
        gap:7px;
    }
    .desktop-nav a{
        font-size:10px;
    }
    .header-contact{
        gap:3px;
    }
    .phone{
        font-size:11px;
    }
    .header-cta{
        font-size:9px;
    }
}
@media (max-width:760px){
    .container{
        width:calc(100% - 36px);
    }
    .topbar-inner{
        min-height:35px;
    }
    .topbar{
        font-size:10px;
        letter-spacing:.02em;
    }
    .topbar-left{
        gap:6px;
    }
    .topbar-left svg{
        display:none;
    }
    .topbar-right{
        gap:0;
    }
    .topbar-right>span{
        display:none;
    }
    .topbar-mail{
        padding:3px 7px;
        font-size:10px;
        gap:5px;
    }
    .topbar-mail svg{
        width:11px;
        height:11px;
    }
    .header-inner{
        min-height:72px;
        gap:12px;
    }
    .desktop-nav,
    .header-contact{
        display:none;
    }
    .brand-logo img{
        width:145px;
        max-height:55px;
    }
    .menu-toggle{
        width:44px;
        height:44px;
        display:flex;
        flex-shrink:0;
        flex-direction:column;
        align-items:center;
        justify-content:center;
        gap:7px;
        border:1px solid rgba(255,255,255,.3);
        border-radius:3px;
        background:transparent;
        cursor:pointer;
        transition:border-color .2s;
    }
    .menu-toggle:hover{
        border-color:#ed3434;
    }
    .menu-toggle span{
        width:19px;
        height:2px;
        background:#fff;
        border-radius:2px;
        transition:transform .2s;
    }
    .mobile-nav{
        display:flex;
        flex-direction:column;
        padding:8px 22px 20px;
        background:#252c2e;
        border-top:1px solid rgba(255,255,255,.12);
    }
    .mobile-nav a{
        display:flex;
        align-items:center;
        min-height:48px;
        padding:12px 0;
        border-bottom:1px solid rgba(255,255,255,.1);
        color:#f4f5f1;
        font-size:14px;
        font-weight:500;
        text-decoration:none;
        transition:color .2s;
    }
    .mobile-nav a:hover,
    .mobile-nav a:active{
        color:#ed3434;
    }
    .mobile-nav a:last-child{
        margin-top:10px;
        padding:13px 15px;
        min-height:46px;
        justify-content:center;
        border:1px solid rgba(237,52,52,.5);
        color:#fff;
        font-weight:700;
    }
}
@media (max-width:420px){
    .container{
        width:calc(100% - 28px);
    }
    .topbar-inner{
        min-height:33px;
    }
    .topbar-left{
        font-size:9px;
    }
    .topbar-mail{
        font-size:9px;
        padding:3px 5px;
    }
    .header-inner{
        min-height:66px;
    }
    .brand-logo img{
        width:130px;
        max-height:48px;
    }
    .menu-toggle{
        width:41px;
        height:41px;
    }
    .mobile-nav{
        padding-inline:16px;
    }
}
@media (max-width:350px){
    .topbar-left{
        font-size:8px;
    }
    .topbar-mail{
        font-size:8px;
    }
    .brand-logo img{
        width:120px;
    }
}
</style>