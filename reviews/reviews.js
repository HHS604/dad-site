/* Deals and Delivery: buyer reviews slider (text cards from Facebook Marketplace reviews). */
(function(){
if(window.__dadRvText)return;window.__dadRvText=1;
var TOTAL='200+';
var SRC='https://raw.githubusercontent.com/HHS604/dad-site/main/reviews/reviews.json?v=20261230';
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
var CSS=
'@keyframes dRvMove{from{transform:translateX(0)}to{transform:translateX(-50%)}}'+
'.dRvBox{max-width:1240px;margin:14px auto 8px;background:#09153E;color:#fff;border-radius:16px;overflow:hidden;padding:18px 0;box-shadow:0 10px 30px rgba(9,21,62,.14);position:relative}'+
'.dRvBox .dRvH{text-align:center;margin:0 16px 4px}'+
'.dRvBox .dRvH b{display:block;font:800 15px/1.3 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#FBC815}'+
'.dRvBox .dRvH span{display:block;margin-top:6px;font:400 13.5px Inter,sans-serif;color:#CBD5E1}'+
'.dRvRow{display:flex;gap:14px;width:max-content;padding:12px 7px 2px;animation:dRvMove 120s linear infinite}'+
'.dRvBox:hover .dRvRow{animation-play-state:paused}'+
'.dRvC{flex:0 0 auto;width:270px;min-height:190px;background:#fff;color:#0F172A;border-radius:12px;padding:14px 16px 12px;display:flex;flex-direction:column;box-shadow:0 6px 18px rgba(0,0,0,.22)}'+
'.dRvC .s{color:#F5A623;font-size:15px;letter-spacing:2px;line-height:1}'+
'.dRvC p{margin:9px 0 10px;font:500 14px/1.45 Inter,sans-serif;flex:1;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden}'+
'.dRvC .m{display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid #E2E8F0;padding-top:9px;font:400 12.5px Inter,sans-serif;color:#64748B}'+
'.dRvC .m b{color:#09153E;font-weight:700}.dRvC .m i{font-style:normal;background:#EEF2FF;color:#1D4ED8;border-radius:999px;padding:2px 8px;font-size:11px;font-weight:600}'+
'.dRvBox .dRvMore{display:flex;justify-content:center;margin-top:14px}'+
'.dRvBtn{background:#FBC815;color:#09153E;border:0;border-radius:999px;padding:11px 22px;font:800 14.5px "Plus Jakarta Sans",Inter,sans-serif;cursor:pointer}.dRvBtn:hover{background:#FFD646}'+
'#dRvAll{position:fixed;inset:0;z-index:2147483005;background:#09153E;overflow:auto;padding:0 0 44px;display:none}#dRvAll.on{display:block}'+
'#dRvAll .hd{position:sticky;top:0;z-index:10;background:rgba(9,21,62,.96);backdrop-filter:blur(8px);display:flex;justify-content:space-between;align-items:center;max-width:1240px;margin:0 auto 8px;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,.12)}'+
'#dRvAll h2{margin:0;font:800 24px "Plus Jakarta Sans",Inter,sans-serif;color:#fff}#dRvAll h2 span{color:#FBC815}'+
'#dRvAll .hd button{background:#FBC815;color:#09153E;border:0;border-radius:10px;width:40px;height:40px;font:800 22px/1 "Plus Jakarta Sans",Inter,sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;position:relative;z-index:11}'+
'#dRvAll .sb{max-width:1240px;margin:0 auto 16px;padding:0 16px;color:#CBD5E1;font:400 15px Inter,sans-serif}'+
'#dRvAll .grid{max-width:1240px;margin:0 auto;padding:0 16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px}'+
'#dRvAll .dRvC{width:auto;min-height:0}#dRvAll .dRvC p{-webkit-line-clamp:unset;overflow:visible;display:block}'+
'@media(max-width:1024px){.dRvRow{animation-duration:180s}}'+
'@media(max-width:600px){.dRvC{width:240px;min-height:170px}.dRvBox .dRvH b{font-size:13.5px}}'+
'@media(prefers-reduced-motion:reduce){.dRvRow{animation:none!important}}';
function style(){if(document.getElementById('dRvCss'))return;var s=document.createElement('style');s.id='dRvCss';s.textContent=CSS;(document.head||document.documentElement).appendChild(s);}
function card(r){return '<div class="dRvC"><span class="s">&#9733;&#9733;&#9733;&#9733;&#9733;</span><p>'+esc(r.t)+'</p><div class="m"><span><b>'+esc(r.n)+'</b> &middot; '+esc(r.d)+'</span><i>Facebook</i></div></div>';}
function row(){var h='';for(var i=0;i<R.length;i++)h+=card(R[i]);return '<div class="dRvRow">'+h+h+'</div>';}
function sub(){return TOTAL+' five-star reviews on Facebook from our 3 seller accounts. Richmond and the Lower Mainland.';}
function buildHome(){
  var slot=document.getElementById('dadRevsSlot');
  var w=document.getElementById('dadRevsShop');
  if(!w&&slot){w=document.createElement('div');w.id='dadRevsShop';w.className='dRvBox';slot.appendChild(w);}
  if(w){ if(w.dataset.v==='2')return; w.innerHTML='<div class="dRvH"><b>&#9733; '+TOTAL+' five-star reviews on Facebook</b><span>From our 3 seller accounts. Serving Richmond and the Lower Mainland.</span></div>'+row()+'<div class="dRvMore"><button type="button" class="dRvBtn" onclick="dadRevsAllOpen(event)">See all '+R.length+' written reviews &rarr;</button></div>'; w.dataset.v='2'; return; }
  // subpages (cart, product, contact...): mount above footer
  var foot=document.getElementById('dadSFoot'), d=document.getElementById('dadRevs');
  if(!d){d=document.createElement('div');d.id='dadRevs';d.className='dRvBox';
    d.innerHTML='<div class="dRvH"><b>&#9733; '+TOTAL+' five-star reviews on Facebook</b><span>From our 3 seller accounts. Serving Richmond and the Lower Mainland.</span></div>'+row()+'<div class="dRvMore"><button type="button" class="dRvBtn" onclick="dadRevsAllOpen(event)">See all '+R.length+' written reviews &rarr;</button></div>';}
  if(foot&&foot.parentNode){ if(d.nextSibling!==foot) foot.parentNode.insertBefore(d,foot);} else if(!d.parentNode) document.body.appendChild(d);
}
function buildModal(){
  if(document.getElementById('dRvAll'))return;
  var h='';for(var i=0;i<R.length;i++)h+=card(R[i]);
  var m=document.createElement('div');m.id='dRvAll';
  m.innerHTML='<div class="hd"><h2>Buyer Reviews <span>&#9733;</span></h2><button type="button" onclick="dadRevsAllClose()" aria-label="Close">&times;</button></div><div class="sb">'+sub()+' These are the written reviews; most buyers also left a 5-star rating and strength tags.</div><div class="grid">'+h+'</div><div style="text-align:center;margin-top:24px"><button type="button" class="dRvBtn" onclick="dadRevsAllClose()">Back to shopping</button></div>';
  document.body.appendChild(m);
}
window.dadRevsAllOpen=function(e){if(e)e.preventDefault();var m=document.getElementById('dRvAll');if(!m)return false;m.classList.add('on');document.body.style.overflow='hidden';if(history.replaceState)history.replaceState(null,'','#reviews');return false;};
window.dadRevsAllClose=function(){var m=document.getElementById('dRvAll');if(m){m.classList.remove('on');document.body.style.overflow='';}if(history.replaceState)history.replaceState(null,'',location.pathname+location.search);};
document.addEventListener('keydown',function(e){if(e.key==='Escape')window.dadRevsAllClose();});
var R=[];
function go(){style();buildModal();fetch(SRC,{cache:'no-cache'}).then(function(r){return r.json();}).then(function(j){R=j;buildHome();}).catch(function(){});}
if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);
window.addEventListener('load',function(){setTimeout(buildHome,1500);setTimeout(buildHome,4000);});
})();
