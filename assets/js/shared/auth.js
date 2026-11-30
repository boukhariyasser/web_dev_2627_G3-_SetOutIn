"use strict";
const SHIFAA_SESSION_KEY="shifaaSession";
function readShifaaSession(){try{const s=JSON.parse(localStorage.getItem(SHIFAA_SESSION_KEY)||"null");return s&&Number.isInteger(Number(s.accountId))&&["doctor","patient"].includes(s.role)?{accountId:Number(s.accountId),role:s.role,name:String(s.name||"")}:null;}catch(e){return null;}}
function readShifaaPasswordOverrides(){try{return JSON.parse(localStorage.getItem("shifaaPasswordOverrides")||"{}");}catch(e){return {};}}\nfunction findAccount(username,password){if(typeof siteData==="undefined"||!Array.isArray(siteData.accounts))return null;const overrides=readShifaaPasswordOverrides();return siteData.accounts.find(a=>a.username===username&&(overrides[a.id]||a.password)===password)||null;}
function simulateLogin(username,password){const a=findAccount(username,password);return a?{success:true,name:a.name,role:a.role,accountId:a.id}:{success:false,message:"Invalid username or password."};}
function getCurrentShifaaAccount(){const s=readShifaaSession();return s&&typeof siteData!=="undefined"?siteData.accounts.find(a=>a.id===s.accountId)||null:null;}
function clearShifaaSession(){try{localStorage.removeItem(SHIFAA_SESSION_KEY);}catch(e){}}
document.addEventListener("click",e=>{if(e.target.closest("[data-shifaa-logout]"))clearShifaaSession();});

function getCurrentPatientProfile() {
  const account = getCurrentShifaaAccount();
  if (!account || account.role !== "patient" || typeof siteData === "undefined") return null;
  const patient = siteData.patients.find(function (item) { return item.name === account.name; });
  return patient ? Object.assign({}, patient, { email: account.email || "", address: account.address || "" }) : null;
}
function getCurrentPatientId() {
  const patient = getCurrentPatientProfile();
  return patient ? patient.id : "";
}

function saveCurrentShifaaPassword(password){const account=getCurrentShifaaAccount();if(!account||typeof password!=="string"||password.length<8)return false;try{const overrides=readShifaaPasswordOverrides();overrides[account.id]=password;localStorage.setItem("shifaaPasswordOverrides",JSON.stringify(overrides));return true;}catch(e){return false;}}
