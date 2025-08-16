// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener("click",e=>{
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({behavior:"smooth"});
  });
});

// Rotating hero text
const roles=["Web Developer","AI Enthusiast","Problem Solver"];
let roleIndex=0;
setInterval(()=>{
  document.querySelector('.rotating-text').textContent=roles[roleIndex];
  roleIndex=(roleIndex+1)%roles.length;
},2000);

// Fade-in reveal
const obs=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add('visible');
  });
},{threshold:0.2});
document.querySelectorAll('.section, .project-item').forEach(el=>obs.observe(el));

// Back to top
const btn=document.getElementById("backToTop");
window.addEventListener("scroll",()=>{btn.style.display=window.scrollY>300?"block":"none";});
btn.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

// Background gradient drift
let idleX=50,idleY=50,targetX=50,targetY=50,last=Date.now();
document.addEventListener('mousemove',e=>{
  targetX=(e.clientX/window.innerWidth)*100;
  targetY=(e.clientY/window.innerHeight)*100;
  last=Date.now();
});
(function animate(){
  const now=Date.now(), idle=now-last>1500;
  if(idle){
    targetX=50+Math.sin(now/3000)*6;
    targetY=50+Math.cos(now/4000)*6;
  }
  idleX+=(targetX-idleX)*0.06;
  idleY+=(targetY-idleY)*0.06;
  document.body.style.setProperty('--x',`${idleX}%`);
  document.body.style.setProperty('--y',`${idleY}%`);
  requestAnimationFrame(animate);
})();

// Modal popup for project details
const modal=document.getElementById('projectModal');
const modalDetails=document.getElementById('modal-details');
const closeModal=document.querySelector('.modal-close');

const projectData=[
  {content:`<strong>Garbage Classification using EfficientNetV2B2</strong><br>Built an AI-powered waste segregation system using transfer learning with EfficientNetV2B2, improving recycling efficiency despite dataset imbalance. Implemented in TensorFlow/Keras with image preprocessing via OpenCV/PIL on Kaggle data.`},
  {content:`<strong>Plant Disease Detection – Kethi Raksha</strong><br>Developed a Flutter app to detect plant diseases for Potato, Corn, Cotton, and Grapes using deep learning. Integrated TensorFlow models for real-time leaf analysis, earning Best Mini Project recognition.`},
  {content:`<strong>Janani Aarogya – Maternal Wellness Platform</strong><br>Created a full-stack web platform offering personalized prenatal care, nutrition advice, and mental health support using NLP. Features include a community chat hub and expert consultations.`}
];

document.querySelectorAll('.btn-secondary').forEach((btn,i)=>{
  btn.onclick=function(e){
    e.preventDefault();
    modalDetails.innerHTML=projectData[i].content;
    modal.style.display='flex';
    document.body.style.overflow='hidden';
  };
});

closeModal.onclick=function(){
  modal.style.display='none';
  document.body.style.overflow='';
};
window.onclick=function(e){
  if(e.target==modal){
    modal.style.display='none';
    document.body.style.overflow='';
  }
};
