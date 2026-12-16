<template>
    <footer id="contacts" class="footer">
        <div class="container">
            <div class="footer-main">
                <div class="footer-brand">
                    <a class="brand">
                        <span class="brand-mark">
                            <span></span>
                            <span></span>
                            <span></span>
                        </span>
                        <span class="brand-copy">
                            <strong>НЕВАСТРОЙ</strong>
                            <small>СТРОИТЕЛЬНАЯ КОМПАНИЯ</small>
                        </span>
                    </a>
                    <p>Строительство и реализация<br />объектов в Татарстане.</p>
                </div>
                <div class="footer-column">
                    <span class="footer-heading">НАВИГАЦИЯ</span>
                    <router-link to="/aboutus">О КОМПАНИИ</router-link>
                    <router-link to="/ourservices">УСЛУГИ</router-link>
                    <router-link to="/ourobjects">ОБЪЕКТЫ</router-link>
                </div>
                <div class="footer-column">
                    <span class="footer-heading">КОНТАКТЫ</span>
                    <a href="tel:+79999999999">+7 999 999-99-99</a>
                    <a href="mailto:nevastroy.by@gmail.com">nevastroy.by@gmail.com</a>
                    <span>Казань, Татарстан</span>
                </div>
                <div class="footer-column footer-contact">
                    <span class="footer-heading">ОБСУДИТЬ ПРОЕКТ</span>
                    <p>Готовы ответить на вопросы и обсудить вашу задачу.</p>
                    <a class="underlined-link" href="/contacts">Написать нам</a>
                </div>
            </div>
            <div class="footer-bottom">
                <span>© 2026 НЕВАСТРОЙ</span>
                <a href="#top" @click.prevent="scrollToTop">Наверх ↑</a>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
const scrollToTop=()=>{
    window.scrollTo({top:0,behavior:'smooth'})
}
</script>

<style scoped>
.container{
    width:min(1240px,calc(100% - 80px));
    margin-inline:auto;
}
.footer{
    background:#292c28;
    color:#f1f1ed;
    padding-top:65px;
}
.footer-main{
    display:grid;
    grid-template-columns:1.4fr .8fr 1.1fr 1fr;
    gap:40px;
    padding-bottom:55px;
}
.brand{
    display:inline-flex;
    align-items:center;
    gap:11px;
    flex-shrink:0;
    text-decoration:none;
}
.brand-mark{
    width:33px;
    height:33px;
    display:flex;
    align-items:flex-end;
    gap:3px;
    padding:4px;
    border:1px solid #81857b;
}
.brand-mark span{
    display:block;
    flex:1;
    background:#f1f1ed;
}
.brand-mark span:nth-child(1){
    height:45%;
}
.brand-mark span:nth-child(2){
    height:75%;
}
.brand-mark span:nth-child(3){
    height:100%;
}
.brand-copy{
    display:flex;
    flex-direction:column;
    gap:4px;
}
.brand-copy strong{
    color:#fff;
    font-size:20px;
    line-height:1;
    letter-spacing:.045em;
    font-weight:800;
}
.brand-copy small{
    color:#a3a69d;
    font-size:10px;
    letter-spacing:.13em;
}
.footer-brand>p,
.footer-contact p{
    color:#b2b4ad;
    font-size:13px;
    line-height:1.8;
}
.footer-brand>p{
    margin-top:22px;
}
.footer-column{
    display:flex;
    flex-direction:column;
    align-items:flex-start;
    gap:15px;
    min-width:0;
}
.footer-heading{
    margin-bottom:5px;
    color:#a3a69d;
    font-size:11px;
    letter-spacing:.12em;
    font-weight:700;
}
.footer-column>a,
.footer-column>span:not(.footer-heading){
    color:#e2e3dd;
    font-size:13px;
    line-height:1.6;
    text-decoration:none;
    overflow-wrap:anywhere;
}
.footer-column>a{
    transition:color .2s;
}
.footer-column>a:hover{
    color:#ed3434;
}
.footer-contact p{
    margin:0 0 4px;
}
.underlined-link{
    display:inline-flex;
    align-items:center;
    gap:15px;
    padding-bottom:8px;
    border-bottom:1px solid #777b70;
    color:#e2e3dd;
    font-size:13px;
    font-weight:700;
    text-decoration:none;
}
.footer-bottom{
    min-height:58px;
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:20px;
    border-top:1px solid #454841;
    color:#a3a69d;
    font-size:11px;
}
.footer-bottom a{
    color:#e2e3dd;
    text-decoration:none;
    transition:color .2s;
}
.footer-bottom a:hover{
    color:#ed3434;
}
@media (max-width:1000px){
    .container{
        width:calc(100% - 48px);
    }
    .footer-main{
        grid-template-columns:repeat(3,minmax(0,1fr));
        gap:35px 25px;
    }
    .footer-brand{
        grid-column:1 / -1;
    }
    .footer-contact{
        grid-column:auto;
    }
}
@media (max-width:760px){
    .container{
        width:calc(100% - 36px);
    }
    .footer{
        padding-top:48px;
    }
    .footer-main{
        grid-template-columns:repeat(2,minmax(0,1fr));
        gap:34px 25px;
        padding-bottom:40px;
    }
    .footer-brand{
        grid-column:1 / -1;
    }
    .brand-copy strong{
        font-size:19px;
    }
    .brand-copy small{
        font-size:9px;
    }
    .footer-brand>p{
        margin-top:17px;
        font-size:13px;
    }
    .footer-column{
        gap:13px;
    }
    .footer-heading{
        font-size:10px;
        margin-bottom:3px;
    }
    .footer-column>a,
    .footer-column>span:not(.footer-heading){
        font-size:12px;
    }
    .footer-contact p{
        font-size:12px;
        line-height:1.7;
    }
    .underlined-link{
        font-size:12px;
    }
    .footer-bottom{
        min-height:55px;
        font-size:10px;
    }
}
@media (max-width:420px){
    .container{
        width:calc(100% - 28px);
    }
    .footer{
        padding-top:40px;
    }
    .footer-main{
        gap:30px 16px;
        padding-bottom:32px;
    }
    .brand-mark{
        width:30px;
        height:30px;
    }
    .brand-copy strong{
        font-size:17px;
    }
    .brand-copy small{
        font-size:8px;
    }
    .footer-column{
        gap:12px;
    }
    .footer-heading{
        font-size:9px;
        letter-spacing:.08em;
    }
    .footer-column>a,
    .footer-column>span:not(.footer-heading),
    .footer-contact p{
        font-size:11px;
        line-height:1.7;
    }
    .footer-bottom{
        gap:12px;
        font-size:9px;
    }
}
@media (max-width:350px){
    .footer-main{
        gap:26px 12px;
    }
    .brand-copy strong{
        font-size:15px;
    }
    .brand-copy small{
        font-size:7px;
    }
    .footer-column>a,
    .footer-column>span:not(.footer-heading),
    .footer-contact p{
        font-size:10px;
    }
}
</style>