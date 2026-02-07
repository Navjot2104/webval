const emojis=["💖","💕","💗","💓","💞","✨","🌸","🌷","🫶","💘","💝","🌹"];

function createEmoji(){
const emoji=document.createElement("div");
emoji.className="emoji";
emoji.innerText=emojis[Math.floor(Math.random()*emojis.length)];

emoji.style.left=Math.random()*100+"vw";
emoji.style.fontSize=(20+Math.random()*30)+"px";
emoji.style.animationDuration=(5+Math.random()*5)+"s";

document.body.appendChild(emoji);

setTimeout(()=>{emoji.remove();},8000);
}
setInterval(createEmoji,500);
