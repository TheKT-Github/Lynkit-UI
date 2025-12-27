const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");
let particlesArray = [];

function resizeCanvas(){ 
  canvas.width = window.innerWidth; 
  canvas.height = window.innerHeight; 
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Particle{
  constructor(){ 
    this.x=Math.random()*canvas.width; 
    this.y=Math.random()*canvas.height; 
    this.size=Math.random()*2+1; 
    this.speedX=(Math.random()-0.5)*0.5; 
    this.speedY=(Math.random()-0.5)*0.5; 
    this.color="rgba(255, 122, 0, 0.7)"; 
  }
  update(){ 
    this.x+=this.speedX; 
    this.y+=this.speedY; 
    if(this.x<0||this.x>canvas.width) this.speedX*=-1; 
    if(this.y<0||this.y>canvas.height) this.speedY*=-1; 
  }
  draw(){ 
    ctx.beginPath(); 
    ctx.arc(this.x,this.y,this.size,0,Math.PI*2); 
    ctx.fillStyle=this.color; 
    ctx.fill(); 
  }
}

function initParticles(){ 
  particlesArray=[]; 
  for(let i=0;i<150;i++){ particlesArray.push(new Particle()); } 
}
initParticles();

function animate(){ 
  ctx.clearRect(0,0,canvas.width,canvas.height); 
  particlesArray.forEach(p=>{p.update();p.draw();}); 
  requestAnimationFrame(animate); 
}
animate();

document.querySelectorAll(".node").forEach(node => {
  node.addEventListener("mouseenter",()=>{ node.style.background="#fff"; node.style.color="#000"; });
  node.addEventListener("mouseleave",()=>{ node.style.background="#ff7a00"; node.style.color="#000"; });
});

const content = [
  { heading: "Orchestrating Efficiency.", subheading: "Digitally transforming the supply chain using IoT, Blockchain, Artificial Intelligence, Machine Learning and AR.", content: "Lynkit enables enterprises to gain real-time visibility, predictive intelligence, and execution control across logistics, transportation, and fulfillment networks." },
  { heading: "Better Visibility, Better Control.", subheading: "We help you track, trace and analyze the movement of vehicles, goods and people.", content: "" },
  { heading: "Lynkit Secures Second Patent for Route and Load Optimisation Solution", subheading: "Deliveries Made Simple.", content: "We help e-commerce businesses ship globally to over 175 countries." }
];

const headingEl = document.getElementById("typing-heading");
const subheadingEl = document.getElementById("typing-subheading");
const contentEl = document.getElementById("typing-content");
let i = 0;

function typeText(){
  if(i >= content.length) { i=0; }
  let {heading, subheading, content: c} = content[i];
  headingEl.textContent = "";
  subheadingEl.textContent = "";
  contentEl.textContent = "";
  function typeLine(text, el, callback){
    let j=0;
    let interval = setInterval(()=>{
      if(j<text.length){ el.textContent += text[j]; j++; } else { clearInterval(interval); callback(); }
    },80);
  }
  typeLine(heading, headingEl, ()=>{
    typeLine(subheading, subheadingEl, ()=>{
      typeLine(c, contentEl, ()=>{
        setTimeout(()=>{ i++; typeText(); },2000);
      });
    });
  });
}
typeText();
