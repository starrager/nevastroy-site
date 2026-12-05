import swaggerJSDoc from "swagger-jsdoc";

const options={
    definition:{
        openapi:'3.0.0',
        info:{
            title:'NEVASTROY API',
            version:'1.0.0',
            description:'API для сайта строительной компании'
        },
        servers:[
            {
                url:'http://localhost:5178',
                description:'Локальный сервер'
            },
            {
                url:'https://nevastroy-site-1.onrender.com',
                description:'Продакшен'
            }
        ],
        components:{
            securitySchemes:{
                bearerAuth:{
                    type:'http',
                    scheme:'bearer',
                    bearerFormat:'JWT'
                }
            }
        }
    },
    apis:['./src/routes/*.ts']
}

export const swaggerSpec=swaggerJSDoc(options)