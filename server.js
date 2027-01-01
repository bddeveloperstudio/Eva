// JS Eva - Server + AI - EKHANEI JUKTO! - Alada kore jukto korte hobe na!
const express=require("express"); const path=require("path");
const {firewall,getBlocked,getLogs,blockIP,unblockIP}=require("./firewall");
const eva=require("./eva");
const app=express(); const PORT=process.env.PORT||10000;
app.use(express.json({limit:"100kb"})); app.use(firewall);
// Frontend - HTML/CSS/JS - Ekhanei Serve hobe - Tai Alada Live lagbe na!
app.use(express.static(path.join(__dirname)));
const OWNER_EMAIL="jszakir21@gmail.com";
let ADMIN_PASSWORD=process.env.ADMIN_PASSWORD||"Eva-Ostad-2027-Temp#7777";
let ADMIN={freeLimitPerDay:6,paidPriceMonthly:499,apiPriceMonthly:999,paymentBkash:"",paymentNagad:"",paymentBankName:"",paymentBankAccount:"",paymentBankHolder:"",musicOn:true,voiceOn:true,videoOn:true};
let users={}; let payments=[];
function checkLimit(email){ let today=new Date().toISOString().slice(0,10); if(!users[email]) users[email]={countToday:0,date:today,isPaid:false}; if(users[email].date!==today){users[email].countToday=0;users[email].date=today;} if(users[email].isPaid) return true; if(users[email].countToday>=ADMIN.freeLimitPerDay) return false; users[email].countToday++; return true; }
// REST API - Frontend ekhan thekei call korbe!
app.get("/api/",(req,res)=>{res.json({name:"JS Eva",works:["Music","Voice","Anime Video"],free:"Dine 6ta",status:"Live"});});
app.post("/api/admin-login",(req,res)=>{ let {email,password}=req.body; if(email!==OWNER_EMAIL) return res.json({error:"Dorja 1 Bondho!"}); if(password!==ADMIN_PASSWORD) return res.json({error:"Dorja 2 Bondho!"}); res.json({success:true,message:"Welcome Ostad!"}); });
app.post("/api/admin-change-password",(req,res)=>{ let {email,oldPassword,newPassword}=req.body; if(email!==OWNER_EMAIL) return res.json({error:"Gmail Vul!"}); if(oldPassword!==ADMIN_PASSWORD) return res.json({error:"Purano Password Vul!"}); if(!newPassword||newPassword.length<8) return res.json({error:"Notun Password 8+!"}); ADMIN_PASSWORD=newPassword; res.json({success:true,message:"Password Bodle Geche!"}); });
app.post("/api/login",(req,res)=>{ let {email}=req.body; if(!email) return res.json({error:"Email lagbe!"}); if(!users[email]) users[email]={countToday:0,date:new Date().toISOString().slice(0,10),isPaid:false}; res.json({success:true,email,leftToday:ADMIN.freeLimitPerDay-users[email].countToday,isPaid:users[email].isPaid}); });
app.post("/api/music",(req,res)=>{ if(!ADMIN.musicOn) return res.json({error:"Music Off!"}); if(!checkLimit(req.body.email)) return res.json({error:"Ajker 6ta sesh!"}); res.json(eva.makeMusic(req.body.prompt||"Happy")); });
app.post("/api/voice",(req,res)=>{ if(!ADMIN.voiceOn) return res.json({error:"Voice Off!"}); if(!checkLimit(req.body.email)) return res.json({error:"Ajker 6ta sesh!"}); res.json(eva.cloneVoice(req.body)); });
app.post("/api/video",(req,res)=>{ if(!ADMIN.videoOn) return res.json({error:"Video Off!"}); if(!checkLimit(req.body.email)) return res.json({error:"Ajker 6ta sesh!"}); res.json(eva.makeVideo(req.body.prompt||"Anime Funny")); });
app.post("/api/eva-ask",(req,res)=>{ if(!checkLimit(req.body.email)) return res.json({error:"Ajker 6ta sesh!"}); res.json(eva.askEva(req.body.question||"Hi")); });
app.post("/api/chat-new",(req,res)=>{ res.json({chat:eva.newChat(req.body.email,req.body.title)}); });
app.get("/api/chats",(req,res)=>{ res.json({chats:eva.getChats(req.query.email)}); });
app.post("/api/payment-request",(req,res)=>{ let {email,method,trxId,senderNumber}=req.body; if(!email||!method||!trxId) return res.json({error:"Email + Method + TrxID lagbe!"}); let p={id:"PAY-"+Date.now(),email,method,trxId,amount:ADMIN.paidPriceMonthly,senderNumber:senderNumber||"",status:"pending",time:new Date().toISOString()}; payments.push(p); res.json({success:true,message:"Payment Request Geche! Admin Approve korle Paid!",payment:p}); });
app.get("/api/payments",(req,res)=>{ res.json({payments}); });
app.post("/api/payment-approve",(req,res)=>{ let p=payments.find(x=>x.id===req.body.payId); if(!p) return res.json({error:"Payment Pai Nai!"}); p.status="approved"; if(!users[p.email]) users[p.email]={countToday:0,date:new Date().toISOString().slice(0,10),isPaid:false}; users[p.email].isPaid=true; res.json({success:true,message:"Paid Active! Unlimited!"}); });
app.get("/api/admin-settings",(req,res)=>{ res.json({settings:ADMIN}); });
app.post("/api/admin-settings",(req,res)=>{ let s=req.body; if(s.paidPriceMonthly) ADMIN.paidPriceMonthly=s.paidPriceMonthly; if(s.apiPriceMonthly) ADMIN.apiPriceMonthly=s.apiPriceMonthly; if(s.paymentBkash!==undefined) ADMIN.paymentBkash=s.paymentBkash; if(s.paymentNagad!==undefined) ADMIN.paymentNagad=s.paymentNagad; if(s.paymentBankName!==undefined) ADMIN.paymentBankName=s.paymentBankName; if(s.paymentBankAccount!==undefined) ADMIN.paymentBankAccount=s.paymentBankAccount; if(s.paymentBankHolder!==undefined) ADMIN.paymentBankHolder=s.paymentBankHolder; if(s.freeLimitPerDay) ADMIN.freeLimitPerDay=s.freeLimitPerDay; res.json({success:true,settings:ADMIN}); });
app.get("/api/admin-logs",(req,res)=>{ res.json({logs:getLogs(),blocked:getBlocked(),users,payments}); });
// Frontend - Jekono rasta - index.html e jabe!
app.get("*",(req,res)=>{ res.sendFile(path.join(__dirname,"index.html")); });
app.listen(PORT,()=>console.log("JS Eva - Server + AI Jukto - Live on "+PORT));