// JS Eva - Website JS - v4 FIXED
// Repo: Eva AI Website Repo
// File: app.js - index.html er sathe thakbe!

const API = "https://js-signalcraft-server.onrender.com";
let mode = "chat";
let email = "";
let chatId = "";

function setMode(m){
  mode = m;
  let vb = document.getElementById("voiceBox");
  if(vb) vb.style.display = (m === "voice") ? "block" : "none";
  alert("Mode: " + m);
}

function showPay(){
  let b = document.getElementById("payBox");
  if(!b) return;
  if(b.style.display === "none") b.style.display = "block";
  else b.style.display = "none";
  loadPayInfo();
}

async function loadPayInfo(){
  try{
    let s = await (await fetch(API + "/api/admin-settings")).json();
    let st = s.settings || {};
    document.getElementById("payInfo").innerText =
      "Paid: " + (st.paidPriceMonthly || 499) + " Taka / Month - Unlimited!\n" +
      "bKash: " + (st.paymentBkash || "Admin bosabe") + "\n" +
      "Nagad: " + (st.paymentNagad || "Admin bosabe") + "\n" +
      "Bank: " + (st.paymentBankName || "") + " - " + (st.paymentBankAccount || "") + " - " + (st.paymentBankHolder || "");
  }catch(e){ document.getElementById("payInfo").innerText = "Payment Info load hocche na!"; }
}

async function login(){
  email = document.getElementById("email").value.trim();
  if(!email){ alert("Email din!"); return; }
  try{
    let r = await fetch(API + "/api/login", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ email: email }) });
    let d = await r.json();
    if(d.success){
      document.getElementById("left").innerText = "Baki: " + d.leftToday + " ta - Paid: " + (d.isPaid ? "Yes Unlimited" : "No");
      loadChats();
    } else {
      alert(d.error || "Login Vul!");
    }
  }catch(e){ alert("Server er sathe connect hocche na! - " + e.message); }
}

async function newChat(){
  if(!email){ alert("Age Login!"); return; }
  let r = await fetch(API + "/api/chat-new", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ email: email, title: "New Chat" }) });
  let d = await r.json();
  if(d.chat){ chatId = d.chat.id; loadChats(); }
}

async function loadChats(){
  if(!email) return;
  try{
    let r = await fetch(API + "/api/chats?email=" + encodeURIComponent(email));
    let d = await r.json();
    let list = d.chats || [];
    document.getElementById("chatList").innerHTML = list.map(function(c){
      return "<div onclick=\"selectChat('" + c.id + "')\">💬 " + c.title + "</div>";
    }).join("");
  }catch(e){ console.log("Chat load vul - " + e.message); }
}

function selectChat(id){
  chatId = id;
  document.getElementById("messages").innerText = "Chat: " + id + " - Ekhon proshno koren!";
}

async function ask(){
  let q = document.getElementById("q").value.trim();
  if(!q || !email){ alert("Login + Proshno lagbe!"); return; }
  document.getElementById("messages").innerText += "\n\n👤 You: " + q + "\n⏳ Eva likhtese...";
  let url = API + "/api/eva-ask";
  let body = { email: email, question: q, chatId: chatId };
  if(mode === "music"){ url = API + "/api/music"; body = { email: email, prompt: q }; }
  if(mode === "video"){ url = API + "/api/video"; body = { email: email, prompt: q }; }
  if(mode === "voice"){
    url = API + "/api/voice";
    body = { email: email, voiceOwner: document.getElementById("voiceOwner").value, hasPermission: document.getElementById("perm").checked, textToSpeak: q };
  }
  try{
    let r = await fetch(url, { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(body) });
    let d = await r.json();
    document.getElementById("messages").innerText += "\n\n✨ Eva: " + JSON.stringify(d, null, 2);
    document.getElementById("q").value = "";
  }catch(e){ document.getElementById("messages").innerText += "\n\n❌ Server vul! - " + e.message; }
}

async function payRequest(){
  let method = document.getElementById("payMethod").value;
  let trxId = document.getElementById("trx").value.trim();
  let senderNumber = document.getElementById("sender").value.trim();
  if(!email){ alert("Age Login!"); return; }
  if(!trxId){ alert("TrxID din!"); return; }
  let r = await fetch(API + "/api/payment-request", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ email: email, method: method, trxId: trxId, senderNumber: senderNumber }) });
  let d = await r.json();
  alert(d.success ? d.message : d.error);
}