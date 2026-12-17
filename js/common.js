window.NursingApp = {
  get(key, fallback){try{return JSON.parse(localStorage.getItem(key)) ?? fallback}catch(e){return fallback}},
  set(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch(e){console.warn("Local storage unavailable",e)}},
  escape(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))},
  formatDate(value){return new Date(value).toLocaleString()},
  saveResult(result){const list=this.get("nursing_exam_results",[]);list.unshift(result);this.set("nursing_exam_results",list.slice(0,100))}
};
