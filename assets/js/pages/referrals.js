(() => {
"use strict";
const KEY="shifaaReferrals", FLASH="shifaa-flash", toast=document.getElementById("toast"), dialog=document.getElementById("detailDialog");
let timer;
function notify(m){if(!toast)return;toast.textContent=m;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),2600);}
function flash(m){try{sessionStorage.setItem(FLASH,m);}catch(e){}}
const seed=[
["REF-00124","SH-00124","Ahmed Benali","Dr. Nadia Saidi","Specialist assessment","2026-10-22","Awaiting response"],
["REF-00125","SH-00125","Lina Haddad","Dr. Nadia Saidi","Cardiology review","2026-10-23","Accepted"],
["REF-00126","SH-00126","Yacine Karim","Dr. Amine Khelifi","Imaging request","2026-10-24","In progress"],
["REF-00127","SH-00127","Meriem Ali","Dr. Samir Bensaid","Follow-up review","2026-10-25","Completed"],
["REF-00128","SH-00128","Sara Mansouri","Dr. Nadia Saidi","Clinical assessment","2026-10-26","Unable to complete"],
["REF-00119","SH-00124","Ahmed Benali","Dr. Nadia Saidi","Clinical review","2026-10-18","In progress"],
["REF-00107","SH-00124","Ahmed Benali","Dr. Samir Bensaid","Follow-up review","2026-10-05","Completed"]
].map(([id,patientId,patient,doctor,reason,date,status])=>({id,patientId,patient,doctor,reason,date,status,notes:""}));
function load(){try{const v=JSON.parse(localStorage.getItem(KEY)||"null");if(Array.isArray(v))return v;localStorage.setItem(KEY,JSON.stringify(seed));}catch(e){}return seed.slice();}
let list=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(list));return true;}catch(e){notify("Could not save referral in this browser.");return false;}}
function publishReferralNotification(r) {
  try {
    const key = "shifaaNotifications";
    const events = JSON.parse(localStorage.getItem(key) || "[]");
    events.push({ id: "REF-EVENT-" + r.id, audience: "patient", patientName: r.patient, icon: "referral", title: "New referral received", text: "A referral (" + r.id + ") for " + r.reason + " was sent by " + r.doctor + ".", time: "Just now", createdAt: Date.now(), read: false, eventNotification: true });
    events.push({ id: "REF-DOCTOR-" + r.id, audience: "doctor", icon: "referral", title: "Referral sent successfully", text: "Referral " + r.id + " for " + r.patient + " is now available in the referral workspace.", time: "Just now", createdAt: Date.now(), read: false, eventNotification: true });
    localStorage.setItem(key, JSON.stringify(events));
  } catch (error) {}
}
function node(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function dateText(v){return new Date(v+"T12:00:00").toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"});}
function tone(s){return ["Accepted","Completed"].includes(s)?"green":s==="Unable to complete"?"neutral":"blue";}
function patientId(){let s=null;try{s=JSON.parse(localStorage.getItem("shifaaSession")||"null");}catch(e){}if(!s||s.role!=="patient")return "";if(s.accountId===3)return "SH-00125";return "SH-00124";}
const dr=document.getElementById("doctorReferralRows"), pr=document.getElementById("patientReferralRows");
function doctorRow(r){const x=node("div","doctor-row table-grid");x.dataset.status=r.status;x.dataset.search=[r.patient,r.id,r.doctor,r.reason].join(" ").toLowerCase();x.append(node("strong","",r.patient+" · "+r.id),node("span","",r.doctor),node("span","",dateText(r.date)));const sc=node("span"),pill=node("i","status-pill "+tone(r.status));pill.append(node("b"),document.createTextNode(r.status));sc.append(pill);x.append(sc);const b=node("button","table-action","Open →");b.type="button";b.dataset.ref=r.id;x.append(b);return x;}
function renderDoctor(){if(!dr)return;const q=(document.getElementById("doctorSearch")?.value||"").trim().toLowerCase(),s=document.getElementById("doctorStatus")?.value||"all",sort=document.getElementById("doctorSort")?.value||"newest";const rows=list.slice().sort((a,b)=>sort==="oldest"?a.date.localeCompare(b.date):b.date.localeCompare(a.date)).filter(r=>(!q||[r.patient,r.id,r.doctor,r.reason].join(" ").toLowerCase().includes(q))&&(s==="all"||s===r.status));dr.replaceChildren(...rows.map(doctorRow));const c=document.getElementById("doctorShowing");if(c)c.textContent="Showing "+rows.length+" referrals";}
function patientRow(r){const x=node("div","patient-row");x.dataset.status=r.status==="Accepted"?"In progress":r.status;x.dataset.search=[r.id,r.patient,r.patientId,r.doctor,r.reason,r.status].join(" ").toLowerCase();const id=node("div","referral-id");id.append(node("strong","",r.id),node("small","",r.patient+" · "+r.patientId));x.append(id,node("span","sent-by",r.doctor),node("span","",r.reason),node("span","date-cell",dateText(r.date)));const st=node("span");st.append(node("i","patient-status "+tone(r.status),r.status));x.append(st);const b=node("button","details-action","View details →");b.type="button";b.dataset.ref=r.id;x.append(b);return x;}
function renderPatient(){if(!pr)return;const mine=list.filter(r=>r.patientId===patientId()),q=(document.getElementById("patientSearch")?.value||"").trim().toLowerCase(),f=document.querySelector("#patientFilters button.selected")?.dataset.filter||"All";const rows=mine.filter(r=>(!q||[r.id,r.patient,r.patientId,r.doctor,r.reason,r.status].join(" ").toLowerCase().includes(q))&&(f==="All"||f===(r.status==="Accepted"?"In progress":r.status))).sort((a,b)=>b.date.localeCompare(a.date));pr.replaceChildren(...rows.map(patientRow));if(!rows.length)pr.append(node("p","referral-empty","No referrals are available for this patient yet."));const c=document.getElementById("patientCount");if(c)c.textContent=rows.length+" referrals";}
document.getElementById("doctorSearch")?.addEventListener("input",renderDoctor);document.getElementById("doctorStatus")?.addEventListener("change",renderDoctor);document.getElementById("doctorSort")?.addEventListener("change",renderDoctor);document.getElementById("patientSearch")?.addEventListener("input",renderPatient);
document.querySelectorAll("#patientFilters button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("#patientFilters button").forEach(x=>x.classList.toggle("selected",x===b));renderPatient();}));
const form=document.getElementById("referralForm");if(form){const file=document.getElementById("refFile");file?.addEventListener("change",()=>{const n=document.getElementById("fileName");if(n)n.textContent=file.files[0]?.name||"Attach a report or related document";});document.getElementById("saveDraft")?.addEventListener("click",()=>notify("Draft saved locally in this demo."));form.addEventListener("submit",e=>{e.preventDefault();const selected=document.getElementById("refPatient").value,match=selected.match(/(SH-\d+)/),pid=match?match[1]:selected,patient=selected.split(" · ")[0].trim(),doctor=document.getElementById("receivingDoctor").value.trim(),reason=document.getElementById("refReason").value.trim(),notes=document.getElementById("clinicalNotes")?.value.trim()||"";if(!pid||!patient||!doctor||!reason){notify("Complete the patient, receiving doctor, and reason fields.");return;}const max=list.reduce((m,r)=>Math.max(m,Number((r.id.match(/\d+$/)||["0"])[0])),0),r={id:"REF-"+String(max+1).padStart(5,"0"),patientId:pid,patient,doctor:doctor.split(" — ")[0],reason,notes,date:new Date().toISOString().slice(0,10),status:"Awaiting response"};list.push(r);if(!save()){list.pop();return;}publishReferralNotification(r);flash("Referral "+r.id+" sent. It is now visible in the patient workspace.");location.assign("referrals.html");});}
function openReferral(id){const r=list.find(x=>x.id===id);if(!r)return;if(!dialog){notify(id+" · "+r.status);return;}const values={dialogRef:r.id,dialogTitle:r.reason,dialogDescription:(r.notes||"No additional clinical notes.")+" Sent to "+r.doctor+" on "+dateText(r.date)+".",dialogStatus:r.status};Object.entries(values).forEach(([k,v])=>{const n=document.getElementById(k);if(n)n.textContent=v;});if(dialog.showModal)dialog.showModal();}
document.addEventListener("click",e=>{const b=e.target.closest("[data-ref]");if(b)openReferral(b.dataset.ref);if(e.target.closest("#helpButton"))notify("Shifaa care coordination workspace.");});
document.getElementById("dialogDone")?.addEventListener("click",()=>dialog?.close());dialog?.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
document.getElementById("doctorProfileForm")?.addEventListener("submit",e=>{e.preventDefault();notify("Profile changes saved in this demo.");});document.getElementById("patientProfileForm")?.addEventListener("submit",e=>{e.preventDefault();notify("Profile changes saved in this demo.");});
document.querySelectorAll("[data-password]").forEach(b=>b.addEventListener("click",()=>{const p=prompt("Enter a new password (at least 8 characters):");if(p!==null)notify(p.trim().length>=8?"Password updated in this demo.":"Use at least 8 characters.");}));
document.querySelectorAll(".preference-row input").forEach(i=>i.addEventListener("change",()=>notify(i.closest(".preference-row").querySelector("span").textContent+(i.checked?" enabled.":" disabled."))));
try{const m=sessionStorage.getItem(FLASH);if(m){sessionStorage.removeItem(FLASH);notify(m);}}catch(e){}
renderDoctor();renderPatient();
})();
