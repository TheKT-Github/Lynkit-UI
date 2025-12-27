
const canvas=document.getElementById("spaceCanvas");
const ctx=canvas.getContext("2d");
let w,h,particles=[];

function resize(){
  w=canvas.width=window.innerWidth;
  h=canvas.height=window.innerHeight;
}
resize();
window.addEventListener("resize",resize);

function createParticles(){
  particles=[];
  for(let i=0;i<130;i++){
    particles.push({
      x:Math.random()*w,
      y:Math.random()*h,
      r:Math.random()*1.6+0.4,
      s:Math.random()*0.6+0.2
    });
  }
}
createParticles();

function draw(){
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle="white";
  particles.forEach(p=>{
    ctx.globalAlpha=0.25+Math.random()*0.25;
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fill();
    p.y+=p.s;
    if(p.y>h) p.y=0;
  });
  requestAnimationFrame(draw);
}
draw();

const circles=document.querySelectorAll('.circle');
circles.forEach(circle=>{
  let angle=0;
  function rotate(){
    angle+=0.5; // speed
    circle.style.setProperty('--rotate',angle+'deg');
    requestAnimationFrame(rotate);
  }
  rotate();
});
