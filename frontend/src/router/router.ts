import { createRouter, createWebHistory } from 'vue-router'
import MainPage from '../views/MainPage.vue'
import AboutCompany from '@/views/AboutCompany.vue'
import ObjectsCompany from '@/views/ObjectsCompany.vue'
import CertificatesCompany from '@/views/CertificatesCompany.vue'
import ServicesCompany from '@/views/ServicesCompany.vue'
import OurTechnic from '@/views/OurTechnic.vue'
import GalleryCompany from '@/views/GalleryCompany.vue'
import ContactsCompany from '@/views/ContactsCompany.vue'
import LoginPage from '@/views/LoginPage.vue'
import AdminPanel from '@/views/AdminPanel.vue'
import PrivacyPage from '@/views/PrivacyPage.vue'

const router=createRouter({
    history:createWebHistory(import.meta.env.BASE_URL),
    routes:[
        {
            path:'/',
            component:MainPage
        },
        {
            path:'/aboutus',
            component:AboutCompany
        },
        {
            path:'/ourobjects',
            component:ObjectsCompany
        },
        {
            path:'/ourcertificates',
            component:CertificatesCompany
        },
        {
            path:'/ourservices',
            component:ServicesCompany
        },  
        {
            path:'/technic',
            component:OurTechnic
        },
        {
            path:'/gallery',
            component:GalleryCompany
        },
        {
            path:'/contacts',
            component:ContactsCompany
        },
        {
            path:'/login',
            component:LoginPage
        },
        {
            path:'/privacy',
            component:PrivacyPage
        },
        {
            path:'/adminpanel',
            component:AdminPanel,
            meta:{requiresAuth:true}
        },
        {
            path:'/:pathMatch(.*)*',
            name:'notFound',
            component:()=>import('../views/NotFound.vue')
        }
    ]
})

const meta:Record<string,{title:string;description:string}>={
    '/':{title:'НЕВАСТРОЙ — строительство в Казани',description:'...'},
    '/aboutus':{title:'О компании — НЕВАСТРОЙ', description: '...'},
    '/ourservices':{title:'Услуги — НЕВАСТРОЙ', description: '...'},
    '/ourobjects':{title:'Наши объекты — НЕВАСТРОЙ', description: '...'},
    '/ourcertificates':{title:'Сертификаты — НЕВАСТРОЙ', description: '...'},
    '/technic':{title:'Наша техника — НЕВАСТРОЙ', description: '...'},
    '/gallery':{title:'Галерея — НЕВАСТРОЙ', description: '...'},
    '/contacts':{title:'Контакты — НЕВАСТРОЙ', description: '...'},
    '/privacy':{title:'Политика конфиденциальности — НЕВАСТРОЙ',description: '...'},
  }

router.beforeEach((to,_from)=>{
    const token=localStorage.getItem('token')

    if(to.meta.requiresAuth&&!token)return '/login'
})

router.afterEach((to,from)=>{
    const m=meta[to.path]
    if(m){
        document.title=m.title
        const tag=document.querySelector('meta[name="description"]')
        if(tag)tag.setAttribute('content',m.description)
    }
    setTimeout(()=>{
        const w=window as any;
        if(w.ym&&typeof w.ym==='function'){
            w.ym(115056748,'hit',to.fullPath,{
                title:document.title,
                referer:from.fullPath
            });
        }
    },100);
});

export default router