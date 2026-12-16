<template>
<div class="inner-page">
    <Header/>
    <main>
        <section class="inner-hero">
            <div class="container">
                <span class="page-kicker">08 / ПРАВОВАЯ ИНФОРМАЦИЯ</span>
                <h1>Политика<span>.</span></h1>
                <p>Политика конфиденциальности и обработки персональных данных.</p>
                <div class="page-breadcrumb">Главная / Политика конфиденциальности</div>
            </div>
        </section>
        <section class="inner-section">
            <div class="container">
                <div class="page-heading">
                    <span>ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ</span>
                    <span>НЕВАСТРОЙ</span>
                </div>
                <div class="policy-content">
                    <p class="updated">Дата последнего обновления: 15 декабря 2026 г.</p>

                    <h2>1. Общие положения</h2>
                    <p>Настоящая Политика конфиденциальности (далее — «Политика») определяет порядок обработки и защиты персональных данных пользователей сайта (далее — «Сайт»), принадлежащего компании НЕВАСТРОЙ (далее — «Оператор»).</p>
                    <p>Оператор: ООО «Авикомтрейд», Республика Татарстан, г. Казань, пр-т. Машерова, 25-3, комн. 409. Email для обращений: <a href="mailto:nevastroy.by@gmail.com">nevastroy.by@gmail.com</a>.</p>
                    <p>Политика разработана в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных».</p>

                    <h2>2. Какие данные мы собираем</h2>
                    <p>При заполнении формы обратной связи мы можем собирать следующие данные:</p>
                    <ul>
                        <li>имя;</li>
                        <li>адрес электронной почты;</li>
                        <li>номер телефона;</li>
                        <li>текст сообщения;</li>
                        <li>техническая информация: IP-адрес, данные cookie, сведения о браузере и устройстве (собираются автоматически, в том числе с помощью Яндекс.Метрики).</li>
                    </ul>

                    <h2>3. Цели обработки данных</h2>
                    <ul>
                        <li>обработка заявок и обратная связь с пользователем;</li>
                        <li>консультирование по услугам и проектам;</li>
                        <li>улучшение работы Сайта и анализ поведения пользователей;</li>
                        <li>отправка автоматического ответа на указанный пользователем email.</li>
                    </ul>

                    <h2>4. Правовые основания</h2>
                    <p>Обработка осуществляется на основании согласия пользователя, которое он даёт при отправке формы (отмечая соответствующий чекбокс), а также в целях, предусмотренных законодательством РФ.</p>

                    <h2>5. Хранение и защита</h2>
                    <p>Данные хранятся в облачной базе данных (Neon, PostgreSQL) и обрабатываются на сервере приложения (Render). Доступ к данным имеют только уполномоченные сотрудники Оператора. Передача данных по сети осуществляется по защищённому протоколу HTTPS.</p>
                    <p>Срок хранения — до достижения целей обработки или до отзыва согласия пользователем.</p>

                    <h2>6. Передача третьим лицам</h2>
                    <p>Для обработки заявок и аналитики могут использоваться сторонние сервисы:</p>
                    <ul>
                        <li>Telegram (уведомления о новых заявках);</li>
                        <li>Яндекс.Метрика (аналитика посещаемости);</li>
                        <li>EmailJS (отправка автоматических писем);</li>
                        <li>Vercel и Render (хостинг и инфраструктура);</li>
                        <li>Neon (хранение базы данных).</li>
                    </ul>
                    <p>Передача иным третьим лицам не осуществляется, за исключением случаев, предусмотренных законодательством.</p>

                    <h2>7. Файлы cookie и аналитика</h2>
                    <p>Сайт использует файлы cookie и Яндекс.Метрику для анализа посещаемости и улучшения работы Сайта. Вы можете отключить cookie в настройках браузера, однако это может повлиять на работу некоторых функций.</p>

                    <h2>8. Права пользователя</h2>
                    <p>Пользователь имеет право:</p>
                    <ul>
                        <li>получить информацию о своих персональных данных;</li>
                        <li>требовать их уточнения, блокирования или удаления;</li>
                        <li>отозвать согласие на обработку.</li>
                    </ul>
                    <p>Для реализации этих прав направьте запрос на <a href="mailto:nevastroy.by@gmail.com">nevastroy.by@gmail.com</a>.</p>

                    <h2>9. Изменения Политики</h2>
                    <p>Оператор вправе вносить изменения в Политику. Актуальная версия всегда доступна на этой странице.</p>

                    <h2>10. Контакты</h2>
                    <p>ООО «Авикомтрейд»<br>Республика Татарстан, г. Казань, пр-т. Машерова, 25-3, комн. 409<br>Email: <a href="mailto:nevastroy.by@gmail.com">nevastroy.by@gmail.com</a></p>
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
</script>

<style scoped>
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
.policy-content{
    max-width:860px;
    margin-top:40px;
}
.policy-content h2{
    margin:36px 0 14px;
    font-size:24px;
    font-weight:600;
    letter-spacing:-.03em;
    color:#292c28;
}
.policy-content h2:first-of-type{
    margin-top:0;
}
.policy-content p{
    margin:0 0 14px;
    font-size:15px;
    line-height:1.75;
    color:#4c4f48;
}
.policy-content ul{
    margin:0 0 16px;
    padding-left:20px;
}
.policy-content li{
    margin-bottom:8px;
    font-size:15px;
    line-height:1.7;
    color:#4c4f48;
}
.policy-content a{
    color:#292c28;
    text-decoration:underline;
    transition:color .2s;
}
.policy-content a:hover{
    color:#d92f2f;
}
.updated{
    margin:0 0 30px;
    font-size:13px;
    color:#777a73;
}
@media(max-width:1000px){
    .container{width:calc(100% - 48px);}
    .policy-content{margin-top:30px;}
}
@media(max-width:760px){
    .container{width:calc(100% - 40px);}
    .inner-hero{padding-top:65px;}
    .inner-hero h1{font-size:48px;}
    .inner-hero p{font-size:16px;}
    .page-breadcrumb{margin-top:40px;}
    .inner-section{padding:48px 0 55px;}
    .page-heading{font-size:11px;gap:12px;}
    .policy-content{margin-top:26px;}
    .policy-content h2{font-size:20px;margin-top:28px;}
    .policy-content p,.policy-content li{font-size:14px;line-height:1.75;}
    .updated{margin-bottom:22px;font-size:12px;}
}
@media(max-width:420px){
    .container{width:calc(100% - 32px);}
    .inner-hero h1{font-size:41px;}
    .inner-hero p{font-size:15px;}
    .page-heading{font-size:10px;}
    .policy-content h2{font-size:18px;}
    .policy-content p,.policy-content li{font-size:13.5px;}
}
</style>