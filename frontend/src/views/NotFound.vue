<template>
    <div class="not-found">
        <h1>404</h1>
        <p>Страница не найдена</p>
        <RouterLink to="/">На главную</RouterLink>
    </div>
</template>

<style scoped>
.not-found{
    min-height:100vh;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    gap:20px;
}
h1{
    font-size:120px;
    margin:0;
    color:black;
}
p{
    font-size:20px;
    color:#777a73;
}
a{
    padding:12px 24px;
    background:#292c28;
    color:#fff;
    text-decoration:none;
}
</style>