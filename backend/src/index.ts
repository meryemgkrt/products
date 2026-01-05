import express from 'express';
import {ENV} from './config/env';


const app = express();

app.get("/", (req, res)=>{
    res.json({
        message: "Merhaba Dünya",
        endpoints:{
            users:"/api/users",
            products:"/api/products",
            comments:"/api/comments"
        }
    })
})

app.listen(ENV.PORT, ()=>console.log("Server çalıştımı bir bak"))