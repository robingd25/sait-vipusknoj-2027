const state={kids:"",program:"",location:"",date:""};
let step=1;
const steps=[...document.querySelectorAll(".step")];
const bar=document.getElementById("progressBar");
const maxMessage = document.getElementById("maxMessage");
const maxDetails = document.getElementById("maxMessageDetails");
const maxStatus = document.getElementById("maxCopyStatus");
const maxInstructions = maxStatus.textContent;

document.getElementById("maxResult").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(maxMessage.value);
    maxStatus.textContent = "Заявка скопирована. Вставьте её в чат с менеджером в MAX и отправьте.";
  } catch {
    maxDetails.open = true;
    maxStatus.textContent = "Скопируйте текст заявки ниже, затем вставьте его в чат с менеджером в MAX.";
  }
});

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
  const message = [
    "Здравствуйте! Хочу подобрать выпускной 2027.",
    `Количество детей: ${state.kids}`,
    `Программа: ${state.program || "нужна рекомендация"}`,
    `Локация: ${state.location}`,
    `Дата: ${state.date}`,
    "Подскажите, пожалуйста, подходящий пакет и стоимость на ребёнка."
  ].join("\n");
  const text = encodeURIComponent(message);
  document.getElementById("waResult").href = "https://wa.me/79941100751?text=" + text;
  document.getElementById("tgResult").href = "https://t.me/robin_show?text=" + text;
  maxMessage.value = message;
  maxDetails.open = false;
  maxStatus.textContent = maxInstructions;
  document.getElementById("resultText").textContent=`${state.kids}; ${state.program||"нужна рекомендация"}; ${state.location}; ${state.date}.`;
}
document.getElementById("restartQuiz").addEventListener("click",()=>{
  Object.keys(state).forEach(k=>state[k]="");
  showStep(1);
});
