// JS Eva - by JS SignalCraft - AI Voice + Anime Video - Copyright Safe - Sob Vasha!
let chatList=[];
function newChat(u,t){ const c={id:"chat_"+Date.now(),userId:u,title:t||"New Chat",messages:[],created:new Date().toISOString()}; chatList.push(c); return c; }
function getChats(u){ return chatList.filter(c=>c.userId===u); }
function makeMusic(p){ return {success:true,type:"music",music:{title:"JS Eva Gazal - "+(p||"").slice(0,30),style:"Gazal",instruments:["Harmonium","Tabla","Flute","Guitar","Daf","Piano"],note:"Nijer banano - Copy na - JS SignalCraft"}}; }
function cloneVoice(d){
  if(!d.hasPermission) return {success:false,error:"Onumoti chara Voice nokol kora jabe na!"};
  if(!d.myOwn) return {success:false,error:"Copyright Safe - Shudhu Nijer Gan!"};
  const low=(d.lyrics||d.textToSpeak||"").toLowerCase();
  const bad=["doraemon","tom and jerry","shinchan","motu patlu"];
  for(const b of bad){ if(low.includes(b)) return {success:false,error:"Onner Cartoon / Gan - Copy kora jabe na!"}; }
  const inst=d.instruments||["Harmonium","Tabla","Flute"];
  return {success:true,type:"voice",owner:d.voiceOwner||"Ami",text:d.textToSpeak||d.lyrics,instruments:inst,audio:"voice_"+Date.now()+".mp3",message:"Apnar Gan er Sure - "+inst.join(" + ")+" - Music bosano hoise! Record thakle - Oi surei!"};
}
function makeVideo(p){
  const txt=p||""; const low=txt.toLowerCase();
  if(low.includes("doraemon")||low.includes("tom and jerry")||low.includes("shinchan")) return {success:false,error:"Onner Cartoon Copy kora jabe na! Nijer Character din!"};
  if(low.includes("real manush")) return {success:false,error:"Shudhu Anime Video!"};
  const scenes=txt.split(/scene|sin|-|,/i).filter(s=>s.trim().length>3);
  let style="Anime"; if(low.includes("funny")||low.includes("mojar")||low.includes("hasi")) style="Anime Funny"; if(low.includes("sad")||low.includes("dukho")) style="Anime Sad - Gazal Style"; if(low.includes("mosjid")||low.includes("masjid")||low.includes("azan")) style="Anime Islamic - Gazal Style";
  return {success:true,type:"video",style,prompt:txt,scenes:scenes.length||1,video:"video_"+Date.now()+".mp4",message:"Script moto - "+(scenes.length||1)+" ta Scene diye - Anime Video banano hoise!"};
}
function askEva(q,history){
  const low=(q||"").toLowerCase();
  if(low.includes("music")||low.includes("gaan")||low.includes("gan")||low.includes("gazal")) return makeMusic(q);
  if(low.includes("video")||low.includes("anime")||low.includes("script")) return makeVideo(q);
  if(low.includes("voice")) return {success:true,answer:"Voice er jonno - Gan likhen / Record koren - Ami oi sure Music banay dibo!"};
  if(low.includes("golpo")||low.includes("story")) return {success:true,answer:"Ekdin ekta gram e ekta chele chilo... Se JS Eva ke pelo - Tar jibon bodle gelo! Aro boro golpo sunben?"};
  if(low.includes("jokes")||low.includes("mojar")||low.includes("hasi")) return {success:true,answer:"😂 Teacher: Homework koro nai keno? Student: Sir, JS Eva ke bolsilam, o bolse kalke korbo!"};
  if(low.includes("code")||low.includes("html")||low.includes("website")) return {success:true,answer:"💻 Code er jonno ami achi! Bolen - Ki banate chan? HTML Website? Ami pura code diye dibo!"};
  if(low.includes("kemon acho")||low.includes("hi")||low.includes("hello")||low.includes("assalam")) return {success:true,answer:"Ami valo achi! Apni kemon achen? Ki help korbo - Voice, Video, Gazal Music - Jekono!"};
  if(low.includes("ke tumi")||low.includes("tumi ke")) return {success:true,answer:"Ami JS Eva! JS SignalCraft er AI! Ami 2ta kaj pari - 1. AI Voice + Gazal Music 2. AI Anime Video - Nijer Script Moto!"};
  // Sob Vasha!
  if(low.includes("namaste")||low.includes("kaise ho")) return {success:true,answer:"Namaste! Main JS Eva hoon! Aap kaise hain? Main Hindi mein bhi baat kar sakta hoon!"};
  if(low.includes("assalamu alaikum")) return {success:true,answer:"Wa Alaikum Assalam! Ami JS Eva! Apni kemon achen?"};
  return {success:true,answer:"Bujhlam! Apni bolsen - \""+q+"\" - Eta niye ami apnake help korte parbo! Aro bolen - Ami puro uttor dibo - Voice / Video / Music - Ja chan!"};
}
module.exports={newChat,getChats,makeMusic,cloneVoice,makeVideo,askEva,chatList};