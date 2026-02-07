window.onload = function(){

const canvas = document.createElement("canvas");
document.body.appendChild(canvas);
const ctx = canvas.getContext("2d");

canvas.style.position="fixed";
canvas.style.top="0";
canvas.style.left="0";
canvas.style.zIndex="-1";
canvas.style.pointerEvents="none";

function resize(){
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
}
window.addEventListener("resize",resize);
resize();

let particles=[];

function createFirework(){
let x=Math.random()*canvas.width;
let y=Math.random()*canvas.height/2;

for(let i=0;i<40;i++){
particles.push({
x:x,
y:y,
vx:(Math.random()-0.5)*8,
vy:(Math.random()-0.5)*8,
life:80
});
}
}

function animate(){
ctx.clearRect(0,0,canvas.width,canvas.height);

if(Math.random()<0.05){
createFirework();
}

particles.forEach(p=>{
p.x+=p.vx;
p.y+=p.vy;
p.life--;
ctx.fillStyle="pink";
ctx.fillRect(p.x,p.y,2,2);
});

particles=particles.filter(p=>p.life>0);

requestAnimationFrame(animate);
}

animate();
};
