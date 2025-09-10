import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

//Ruta de prueba
app.get("/api/products",(req, res)=>{
    res.json([
        {id:1, name: "Zapatillas deportivas", price: 120},
        {id:2, name: "Zapatillas casuales", price: 100},
        {id:3, name: "Zapatos elegantes", price: 180}
    ]);
});

app.listen(PORT, ()=>{
    console.log(`🚀 BackendBoyShoes corriendo en http://localhost:${PORT}`);
});