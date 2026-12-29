/* 사장마케팅 관리자 메뉴 — 바닥글 "관리자"를 누르거나 맨 위 로고를 빠르게 5번, 또는 주소 끝에 #admin.
   덕산뒷고기와 따로 집계(GoatCounter 사이트 sajangmarketing). 비밀번호는 SHA-256 값만 들어 있음. */
(function(){
const GC=window.SM_GC;
const HASH="ae2ea65d5baadfc14e93b0f8baf724dc33f648baf44302165dca728cfe00c98d";
const KEY="smAdminOk";
const ROWS=[["홈페이지 방문","/"],["상담 신청 접수","lead"],["카카오톡 상담 누름","kakao"],["인스타 DM 누름","dm"],["무료 진단 누름","diag"],["요금 단계 상담 누름","plan"]];
const AD=[["광고 보고 들어옴","ad"],["광고 손님 상담 신청","ad-lead"],["광고 손님 카톡 누름","ad-kakao"],["광고 손님 DM 누름","ad-dm"]];
const SRC=[["메타 광고","meta"],["인스타그램","ig"],["페이스북","fb"],["네이버","naver"],["구글","google"],["카카오톡·다음","kakao"],["다른 사이트","etc"],["주소 직접·기타","direct"]];
const CMP=[["잠재고객(홈페이지 문의) 광고",["120252288782960185","sajang_lead"]],["메시지 상담 광고",["120252273008590185","sajang_msg"]]];
const SEE=[["강조 칸","wake"],["하는 일","doing"],["누가 하나요","who"],["영상","shorts"],["광고 링크","direct"],["요금","plans"],["자주 묻는 질문","faq"],["무료 진단","diag"],["상담 문의","contact"]];
const PER=[["오늘","today"],["7일","week"],["30일","month"],["전체",""]];
const css=`
.adm{position:fixed;inset:0;z-index:200;background:rgba(15,13,13,.72);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:24px 12px}
.adm .bx{background:#fff;color:#1c1817;border-radius:18px;width:100%;max-width:520px;padding:22px 20px 24px;box-shadow:0 20px 60px rgba(0,0,0,.4)}
.adm h2{font-size:26px;margin:0 0 4px}
.adm p.s{color:#6d6461;font-size:14px;margin:0 0 16px}
.adm .x{float:right;border:0;background:#f6f2ef;border-radius:999px;width:36px;height:36px;font-size:18px;cursor:pointer}
.adm form{display:flex;gap:8px}
.adm input{flex:1;font:inherit;font-size:22px;letter-spacing:6px;padding:10px 14px;border:2px solid #e7dfda;border-radius:12px;text-align:center}
.adm .go{border:0;background:#FF7A1A;color:#fff;font:inherit;font-weight:700;border-radius:12px;padding:0 18px;cursor:pointer}
.adm .err{color:#FF7A1A;font-size:14px;min-height:20px;margin-top:6px}
.adm .tabs{display:flex;gap:6px;margin:4px 0 12px}
.adm .tabs button{flex:1;border:1px solid #e7dfda;background:#fff;border-radius:999px;padding:8px 0;font:inherit;font-size:14px;cursor:pointer}
.adm .tabs button[aria-pressed=true]{background:#151313;color:#fff;border-color:#151313}
.adm table{width:100%;border-collapse:collapse;font-size:15px}
.adm td{padding:10px 4px;border-bottom:1px solid #eee}
.adm td.n{text-align:right;font-weight:900;font-size:20px;font-variant-numeric:tabular-nums}
.adm tr.big td{font-size:17px}.adm tr.big td.n{font-size:26px;color:#FF7A1A}
.adm .btn{display:block;text-align:center;text-decoration:none;background:#FF7A1A;color:#fff;font-weight:700;border-radius:14px;padding:14px;margin-top:16px}
.adm .btn.g{background:#f6f2ef;color:#1c1817;border:0;width:100%;font:inherit;font-weight:700;cursor:pointer}
.adm .h3{font-size:16px;margin:18px 0 4px;color:#6d6461}
.adm tr.sub td{font-size:14px;color:#4a4341}.adm tr.sub td.n{font-size:16px}
.adm .note{font-size:13px;color:#6d6461;margin-top:14px;line-height:1.55}
`;
let root,period="today";
function open(){
  if(root)return;
  const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  root=document.createElement("div");root.className="adm";root.setAttribute("role","dialog");root.setAttribute("aria-label","관리자 메뉴");
  document.body.appendChild(root);
  root.addEventListener("click",e=>{if(e.target===root||e.target.closest(".x"))close()});
  addEventListener("keydown",esc);
  let ok=false;try{ok=sessionStorage.getItem(KEY)==="1"}catch(e){}
  ok?panel():lock();
}
function esc(e){if(e.key==="Escape")close()}
function close(){if(!root)return;root.remove();root=null;removeEventListener("keydown",esc);if(location.hash==="#admin")history.replaceState(null,"",location.pathname)}
async function sha(t){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
function lock(){
  root.innerHTML=`<div class="bx"><button class="x" type="button" aria-label="닫기">✕</button><h2>관리자</h2><p class="s">비밀번호를 넣어 주세요.</p>
  <form><input type="password" inputmode="numeric" autocomplete="off" maxlength="12" aria-label="비밀번호"><button class="go">확인</button></form><div class="err" aria-live="polite"></div></div>`;
  const f=root.querySelector("form"),i=root.querySelector("input");i.focus();
  f.addEventListener("submit",async e=>{e.preventDefault();
    if(await sha("sajang-admin:"+i.value.trim())===HASH){try{sessionStorage.setItem(KEY,"1")}catch(_){}panel()}
    else{root.querySelector(".err").textContent="비밀번호가 다릅니다.";i.select()}});
}
function today(){return new Date(Date.now()+9*36e5).toISOString().slice(0,10)}
function since(){if(period==="today")return today();const d=period==="week"?7:period==="month"?30:0;return d?new Date(Date.now()+9*36e5-d*864e5).toISOString().slice(0,10):""}
async function count(path){
  const st=since(),q=st?"?start="+st:"";
  try{const r=await fetch(`https://${GC}.goatcounter.com/counter/${encodeURIComponent(path)}.json${q}`);
    if(r.status===404)return "0";if(!r.ok)return "?";const j=await r.json();return j.count||"0"}
  catch(e){return "?"}
}
const tb=(rs)=>rs.map((r,i)=>`<tr${i?"":' class="big"'}><td>${r[0]}</td><td class="n" data-c="${r[1]}">…</td></tr>`).join("");
function panel(){
  let skip=false;try{skip=localStorage.getItem("skipgc")==="t"}catch(e){}
  root.innerHTML=`<div class="bx"><button class="x" type="button" aria-label="닫기">✕</button><h2>사장마케팅 방문자 집계</h2>
  <p class="s">사장마케팅 홈페이지만 셉니다. 덕산뒷고기 홈페이지 숫자는 들어가지 않습니다.</p>
  <div class="tabs">${PER.map(p=>`<button type="button" data-p="${p[1]}" aria-pressed="${p[1]===period}">${p[0]}</button>`).join("")}</div>
  <table><tbody>${tb(ROWS)}</tbody></table>
  <h3 class="h3">어디까지 내려 봤나 (방문 중 몇 %)</h3>
  <table><tbody id="admSee">${SEE.map(r=>`<tr class="sub"><td>${r[0]}까지</td><td class="n">…</td></tr>`).join("")}</tbody></table>
  <h3 class="h3">그중 메타 광고로 온 손님</h3>
  <table><tbody>${tb(AD)}</tbody></table>
  <h3 class="h3">어디서 들어왔나 (유입처)</h3>
  <table><tbody id="admSrc">${SRC.map(r=>`<tr><td>${r[0]}</td><td class="n">…</td></tr>`).join("")}</tbody></table>
  <h3 class="h3">어떤 광고에서 (캠페인)</h3>
  <table><tbody id="admCmp">${CMP.map(r=>`<tr data-k="${r[1].join(",")}"><td>${r[0]}</td><td class="n">…</td></tr>`).join("")}</tbody></table>
  <a class="btn" href="https://${GC}.goatcounter.com/" target="_blank" rel="noopener">자세히 보기 (어디서 들어왔는지 · 시간대)</a>
  <button class="btn g" type="button" id="admSkip">${skip?"이 기기 다시 집계에 넣기":"이 기기는 집계에서 빼기"}</button>
  <p class="note">· 숫자는 최대 4시간 늦게 바뀝니다.<br>· "자세히 보기"는 GoatCounter에 사장님 이메일로 로그인해야 보입니다.<br>· "메타 광고로 온 손님"은 페이스북·인스타 링크로 들어온 손님(광고 표시가 붙은 주소)입니다. 캠페인 칸은 광고 링크에 캠페인 표시를 붙인 뒤부터 셉니다.<br>· 상담 신청 접수는 메타 광고 관리자에도 "잠재 고객"으로 전달됩니다.<br>· 사장님 휴대폰·PC는 "이 기기는 집계에서 빼기"를 눌러 두시면 숫자가 섞이지 않습니다.</p></div>`;
  root.querySelectorAll("[data-p]").forEach(b=>b.addEventListener("click",()=>{period=b.dataset.p;panel()}));
  root.querySelector("#admSkip").addEventListener("click",()=>{try{skip?localStorage.removeItem("skipgc"):localStorage.setItem("skipgc","t")}catch(e){}panel()});
  root.querySelectorAll("[data-c]").forEach(async td=>{td.textContent=await count(td.dataset.c)});
  const num=v=>+String(v).replace(/[^0-9]/g,"")||0;
  Promise.all(SRC.map(r=>count("src-"+r[1]))).then(vs=>{const n=vs.map(num),t=n.reduce((a,b)=>a+b,0);
    root&&root.querySelectorAll("#admSrc tr").forEach((tr,i)=>{tr.querySelector(".n").textContent=vs[i]==="?"?"?":n[i]+(t?` (${Math.round(n[i]/t*100)}%)`:"");if(!n[i]&&vs[i]!=="?")tr.style.opacity=".45"})});
  Promise.all([count("/"),...SEE.map(r=>count("see-"+r[1]))]).then(vs=>{const v0=num(vs[0]);
    root&&root.querySelectorAll("#admSee tr").forEach((tr,i)=>{const v=vs[i+1];tr.querySelector(".n").textContent=v==="?"?"?":num(v)+(v0?` (${Math.round(num(v)/v0*100)}%)`:"")})});
  root.querySelectorAll("#admCmp tr").forEach(async tr=>{const vs=await Promise.all(tr.dataset.k.split(",").map(c=>count("cmp-"+c)));
    const t=vs.map(num).reduce((a,b)=>a+b,0);tr.querySelector(".n").textContent=vs.includes("?")?"?":t;if(!t&&!vs.includes("?"))tr.style.opacity=".45"});
}
window.smAdminOpen=open;
open();
})();
