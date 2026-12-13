const express=require("express"); const {Pool}=require("pg");
const app=express(); app.use(express.json());
const pool=new Pool({host:process.env.DB_HOST||"db",port:5432,database:process.env.DB_NAME||"formflow",user:process.env.DB_USER||"formflow",password:process.env.DB_PASSWORD});
async function init(){await pool.query(`CREATE TABLE IF NOT EXISTS registrations(id SERIAL PRIMARY KEY,full_name VARCHAR(120) NOT NULL,email VARCHAR(255) UNIQUE NOT NULL,password_marker TEXT NOT NULL,created_at TIMESTAMPTZ DEFAULT NOW())`);}
app.get("/health",async(_req,res)=>{try{await pool.query("SELECT 1");res.json({status:"ok"});}catch{res.status(503).json({status:"database unavailable"});}});
app.post("/register",async(req,res)=>{const {name,email,password}=req.body||{};if(!name||!email||!password||String(password).length<8)return res.status(400).json({error:"Enter name, email and password (at least 8 characters)."});
// DEMO ONLY: marker is not secure password storage. Never use real passwords in this educational demo.
try{await pool.query("INSERT INTO registrations(full_name,email,password_marker) VALUES($1,$2,$3)",[String(name).trim(),String(email).trim().toLowerCase(),"DEMO_ONLY"]);res.status(201).json({message:"saved"});}catch(e){if(e.code==="23505")return res.status(409).json({error:"Email already registered."});console.error(e);res.status(500).json({error:"Could not save registration."});}});
init().then(()=>app.listen(3000,"0.0.0.0",()=>console.log("FormFlow API on 3000"))).catch(e=>{console.error(e);process.exit(1);});