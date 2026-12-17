(()=>{
const $=id=>document.getElementById(id),app=window.NursingApp;let selected=null;
const stationList=Object.values(window.OSCE_STATIONS||{});
$("stationGrid").innerHTML=stationList.map(s=>`<article class="card"><span class="tag">OSCE STATION</span><h3>${app.escape(s.title)}</h3><p class="muted small">${s.checklist.length} checklist items</p><button data-id="${s.id}">Select Station</button></article>`).join("");
$("stationGrid").querySelectorAll("button").forEach(b=>b.onclick=()=>{selected=window.OSCE_STATIONS[b.dataset.id];$("stationSelection").hidden=true;$("candidatePanel").hidden=false});
$("backStations").onclick=()=>{$("candidatePanel").hidden=true;$("stationSelection").hidden=false};
$("beginStation").onclick=()=>{
 if(!selected)return;$("candidatePanel").hidden=true;$("stationAssessment").hidden=false;$("stationTitle").textContent=selected.title;$("stationObjective").textContent=selected.objective;
 $("checklist").innerHTML=selected.checklist.map((s,i)=>`<label class="checkrow"><input type="checkbox" class="step" value="${i}"><span>${i+1}. ${app.escape(s)}</span></label>`).join("");
 $("criticalList").innerHTML=selected.criticalFailures.map((s,i)=>`<label class="checkrow"><input type="checkbox" class="critical" value="${i}"><span>${app.escape(s)}</span></label>`).join("");
};
$("submitOSCE").onclick=()=>{
 const checks=[...document.querySelectorAll(".step")],done=checks.filter(x=>x.checked).length,total=checks.length,critical=[...document.querySelectorAll(".critical")].filter(x=>x.checked).map(x=>selected.criticalFailures[Number(x.value)]);
 const percent=Math.round(done/total*100),passed=percent>=70&&critical.length===0;
 const result={type:"OSCE",date:new Date().toISOString(),title:selected.title,candidate:$("candidateName").value.trim(),assessor:$("assessorName").value.trim(),total,completed:done,percent,passed,criticalFailures:critical,comments:$("examinerComments").value.trim()};
 app.saveResult(result);$("stationAssessment").hidden=true;$("osceResult").hidden=false;
 $("osceSummary").innerHTML=`<div class="statrow"><div class="stat"><strong>${done}/${total}</strong><span>Checklist completed</span></div><div class="stat"><strong>${percent}%</strong><span>Performance score</span></div><div class="stat"><strong class="${passed?'result-good':'result-bad'}">${passed?'PASS':'NOT PASSED'}</strong><span>70% required; no critical failure</span></div></div><p>${critical.length?'<b class="result-bad">Critical safety failure(s) recorded:</b> '+critical.map(app.escape).join('; '):'No critical safety failure was recorded.'}</p><p><b>Candidate:</b> ${app.escape(result.candidate||'Not entered')} · <b>Assessor:</b> ${app.escape(result.assessor||'Not entered')}</p><p><b>Comments:</b> ${app.escape(result.comments||'None recorded')}</p>`;
};
function reset(){selected=null;$("osceResult").hidden=true;$("stationSelection").hidden=false;$("candidatePanel").hidden=true;$("stationAssessment").hidden=true;$("candidateName").value="";$("assessorName").value="";$("examinerComments").value=""}
$("anotherStation").onclick=reset;$("cancelOSCE").onclick=reset;
})();