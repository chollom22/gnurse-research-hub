(()=>{
const $=id=>document.getElementById(id), app=window.NursingApp;
let questions=[],answers={},index=0,seconds=1800,timer=null,submitted=false,subjectLabel="";
const yearSelect=$("yearSelect"),subjectSelect=$("subjectSelect");
function fillSubjects(){
 const y=yearSelect.value, list=window.NURSING_SUBJECTS.filter(s=>y==="all"||s.year===y);
 subjectSelect.innerHTML='<option value="all">All subjects in selected year</option>'+list.map(s=>`<option value="${s.slug}">${app.escape(s.title)}</option>`).join("");
}
yearSelect.addEventListener("change",fillSubjects);fillSubjects();
function buildQuestions(){
 const y=yearSelect.value,slug=subjectSelect.value;
 const selected=window.NURSING_SUBJECTS.filter(s=>(y==="all"||s.year===y)&&(slug==="all"||s.slug===slug));
 let all=[];selected.forEach(s=>{const bank=window.NURSING_BANKS[s.slug];if(bank)bank.questions.forEach(q=>all.push({...q,subject:s.title,year:s.year}))});
 for(let i=all.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[all[i],all[j]]=[all[j],all[i]]}
 all.forEach(q=>{const pairs=q.options.map((v,i)=>({v,correct:i===q.answer}));for(let i=pairs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pairs[i],pairs[j]]=[pairs[j],pairs[i]]}q.options=pairs.map(p=>p.v);q.answer=q.options.findIndex(v=>pairs.find(p=>p.v===v).correct)});
 return all;
}
function start(){
 questions=buildQuestions();if(!questions.length){alert("No questions are available for this selection.");return}
 subjectLabel=subjectSelect.value==="all"?"Selected year: "+yearSelect.options[yearSelect.selectedIndex].text:subjectSelect.options[subjectSelect.selectedIndex].text;
 answers={};index=0;seconds=1800;submitted=false;$("setup").hidden=true;$("exam").hidden=false;render();timer=setInterval(()=>{seconds--;showTimer();if(seconds<=0)finish(true)},1000);
}
function showTimer(){$("timer").textContent=String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0");}
function render(){
 const q=questions[index];$("counter").textContent=`${index+1} / ${questions.length}`;$("answered").textContent=Object.keys(answers).length;$("progressBar").style.width=(Object.keys(answers).length/questions.length*100)+"%";
 $("questionArea").innerHTML=`<div class="tag">${app.escape(q.subject)} · ${q.year.toUpperCase().replace("-"," ")}</div><p class="question">${index+1}. ${app.escape(q.question)}</p>`+q.options.map((o,i)=>`<label class="option"><input type="radio" name="answer" value="${i}" ${answers[index]===i?"checked":""}><span><b>${String.fromCharCode(65+i)}.</b> ${app.escape(o)}</span></label>`).join("");
 $("questionArea").querySelectorAll('input').forEach(el=>el.addEventListener("change",e=>{answers[index]=Number(e.target.value);renderPalette();$("answered").textContent=Object.keys(answers).length;$("progressBar").style.width=(Object.keys(answers).length/questions.length*100)+"%"}));
 $("prevBtn").disabled=index===0;$("nextBtn").textContent=index===questions.length-1?"Finish navigation":"Next";renderPalette();
}
function renderPalette(){$("palette").innerHTML=questions.map((q,i)=>`<button class="${i===index?'current':''} ${answers[i]!==undefined?'answered':''}" data-i="${i}" aria-label="Go to question ${i+1}">${i+1}</button>`).join("");$("palette").querySelectorAll("button").forEach(b=>b.onclick=()=>{index=Number(b.dataset.i);render()})}
function finish(auto=false){
 if(submitted)return;const unanswered=questions.length-Object.keys(answers).length;
 if(!auto&&unanswered>0&&!confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`))return;
 submitted=true;clearInterval(timer);
 const correct=questions.reduce((n,q,i)=>n+(answers[i]===q.answer?1:0),0),percent=Math.round(correct/questions.length*100),passed=percent>=50;
 const result={type:"CBT",date:new Date().toISOString(),title:subjectLabel,total:questions.length,correct,percent,passed,autoSubmitted:auto};
 app.saveResult(result);$("exam").hidden=true;$("review").hidden=false;
 $("resultSummary").innerHTML=`<div class="statrow"><div class="stat"><strong>${correct}/${questions.length}</strong><span>Correct answers</span></div><div class="stat"><strong>${percent}%</strong><span>Score</span></div><div class="stat"><strong class="${passed?'result-good':'result-bad'}">${passed?'PASS':'NOT PASSED'}</strong><span>50% pass mark</span></div></div><p>${auto?'The test was automatically submitted when time expired.':'Test submitted successfully.'} ${unanswered?unanswered+' question(s) were unanswered.':''}</p>`;
 $("answerReview").innerHTML="<h3>Answer review</h3>"+questions.map((q,i)=>`<article class="card" style="margin:10px 0"><b>${i+1}. ${app.escape(q.question)}</b><p>Your answer: ${answers[i]===undefined?'<i>Not answered</i>':app.escape(q.options[answers[i]])}</p><p>Correct answer: <b>${app.escape(q.options[q.answer])}</b></p><p class="muted">${app.escape(q.explanation)}</p><span class="${answers[i]===q.answer?'result-good':'result-bad'}">${answers[i]===q.answer?'Correct':'Incorrect'}</span></article>`).join("");
}
$("startBtn").addEventListener("click",start);$("prevBtn").addEventListener("click",()=>{if(index>0){index--;render()}});$("nextBtn").addEventListener("click",()=>{if(index<questions.length-1){index++;render()}});$("submitBtn").addEventListener("click",()=>finish(false));
})();