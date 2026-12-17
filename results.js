(()=>{
const app=window.NursingApp,root=document.getElementById("results");
function render(){const rows=app.get("nursing_exam_results",[]);if(!rows.length){root.innerHTML='<p class="muted">No assessment has been recorded on this browser yet.</p>';return}
root.innerHTML='<div style="overflow-x:auto"><table><thead><tr><th>Date</th><th>Assessment</th><th>Candidate / Subject</th><th>Score</th><th>Outcome</th></tr></thead><tbody>'+rows.map(r=>`<tr><td>${app.escape(app.formatDate(r.date))}</td><td>${app.escape(r.type)}</td><td>${app.escape(r.candidate||r.title||"")}</td><td>${r.type==="CBT"?r.correct+"/"+r.total:r.completed+"/"+r.total} (${r.percent}%)</td><td class="${r.passed?'result-good':'result-bad'}">${r.passed?'PASS':'NOT PASSED'}</td></tr>`).join("")+'</tbody></table></div>'}
document.getElementById("clearResults").onclick=()=>{if(confirm("Permanently clear all locally saved assessment history on this browser?")){app.set("nursing_exam_results",[]);render()}};render();
})();