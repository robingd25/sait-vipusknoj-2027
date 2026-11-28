const state={kids:"",program:"",location:"",date:""};
let step=1;
const steps=[...document.querySelectorAll(".step")];
const bar=document.getElementById("progressBar");

function showStep(n){
  step=n;
  steps.forEach(s=>s.classList.toggle("active",Number(s.dataset.step)===n));
  bar.style.width=(Math.min(n,4)*25)+"%";
  if(n===5) finish();
  document.getElementById("calc").scrollIntoView({behavior:"smooth",block:"start"});
}
document.querySelectorAll(".options button").forEach(btn=>{
  btn.addEventListener("click",()=>{
    state[btn.dataset.field]=btn.dataset.value;
    showStep(step+1);
  });
});
document.querySelectorAll(".choose-program").forEach(btn=>{
  btn.addEventListener("click",()=>{
    state.program=btn.dataset.value;
    showStep(1);
    document.getElementById("calc").scrollIntoView({behavior:"smooth"});
  });
});
function finish(){
  const msg=`Здравствуйте! Хочу подобрать выпускной 2027.%0AКоличество детей: ${encodeURIComponent(state.kids)}%0AПрограмма: ${encodeURIComponent(state.program||"нужна рекомендация")}%0AЛокация: ${encodeURIComponent(state.location)}%0AДата: ${encodeURIComponent(state.date)}%0AПодскажите, пожалуйста, подходящий пакет и стоимость на ребёнка.`;
  document.getElementById("waResult").href="https://wa.me/79941100751?text="+msg;
  document.getElementById("resultText").textContent=`${state.kids}; ${state.program||"нужна рекомендация"}; ${state.location}; ${state.date}.`;
}
document.getElementById("restartQuiz").addEventListener("click",()=>{
  Object.keys(state).forEach(k=>state[k]="");
  showStep(1);
});