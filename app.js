// JS Eva - Frontend JS - Server + AI - Ekhanei Jukto!
// REST - Relative URL - Alada kore jukto korte hobe na!
let mode="chat"; let email=""; let chatId="";
function setMode(m){ mode=m; document.getElementById("voiceBox").style.display=(m==="voice")?"block":"none"; alert("Mode: "+m); }
function showPay(){ let b=document.getElementById("payBox"); b.style.display=b.style.display==="none"?"block":"none"; loadPayInfo(); }
async function loadPayInfo(){
  let s=await (await fetch("/api/admin-settings")).json();
  document.getElementById("payInfo").innerText="Paid: "+s.settings.paidPriceMonthly+" Taka / Month - Unlimited!\nbKash: "+(s.settings.paymentBkash||"Admin bosabe")+"\nNagad: "+(s.settings.paymentNagad||"Admin bosabe")+"\nBank: "+(s.settings.paymentBankName||"")+" - "+(s.settings.paymentBankAccount||"");
}
async function login(){
  email=document.getElementById("email").value;
  if(!email) return alert("Email din!");
  let r=await fetch("/api/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})});
  let d=await r.json(); document.getElementById("left").innerText=d.success?("Baki: "+d.leftToday+" ta - Paid: "+(d.isPaid?"Yes Unlimited":"No")):d.error;
  loadChats();
}
async function newChat(){
  if(!email) return alert("Age Login!");
  let r=await fetch("/api/chat-new",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,title:"New Chat"})});
  let d=await r.json(); chatId=d.chat.id; loadChats();
}
async function loadChats(){
  let r=await fetch("/api/chats?email="+email); let d=await r.json();
  document.getElementById("chatList").innerHTML=d.chats.map(c=>"<div onclick=\"chatId='"+c.id+"';showChat('"+c.id+"')\">💬 "+c.title+"</div>").join("");
}
function showChat(id){ chatId=id; document.getElementById("messages").innerText="Chat: "+id+" - Ekhon proshno koren!"; }
async function ask(){
  let q=document.getElementById("q").value; if(!q||!email) return alert("Login + Proshno lagbe!");
  document.getElementById("messages").innerText+="\n\n👤 You: "+q+"\n⏳ Eva likhtese...";
  let url="/api/eva-ask"; let body={email,question:q,chatId};
  if(mode==="music"){ url="/api/music"; body={email,prompt:q}; }
  if(mode==="video"){ url="/api/video"; body={email,prompt:q}; }
  if(mode==="voice"){ url="/api/voice"; body={email,voiceOwner:document.getElementById("voiceOwner").value,hasPermission:document.getElementById("perm").checked,textToSpeak:q}; }
  let r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  let d=await r.json();
  document.getElementById("messages").innerText+="\n\n✨ Eva: "+JSON.stringify(d,null,2);
  document.getElementById("q").value="";
}
async function payRequest(){
  let method=document.getElementById("payMethod").value;
  let trxId=document.getElementById("trx").value;
  let senderNumber=document.getElementById("sender").value;
  let r=await fetch("/api/payment-request",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,method,trxId,senderNumber})});
  let d=await r.json(); alert(d.success?d.message:d.error);
}