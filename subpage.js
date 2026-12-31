/* DAD subpage enhancer (cart / checkout / thank-you / contact-us / product details).
   Loaded site-wide from each page's Footer Tracking code. Valid standalone JS (no HTML tags). */
(function(){
  if(window.__dadSub) return; window.__dadSub=1;
  function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn);}
  var P=(location.pathname||'/').replace(/\/+$/,'')||'/';
  var isCart=/\/cart$/i.test(P), isCheckout=/\/checkout$/i.test(P), isThanks=/thank/i.test(P),
      /* Exact product routes only: /product-details/product/<id> or /product/<id>.
         Must NOT match /products-list (that page needs the hero + filter engine). */
      isContact=/contact/i.test(P), isProduct=/\/product-details\/|\/product\//i.test(P);
  if(!(isCart||isCheckout||isThanks||isContact||isProduct)) return;
  window.__dadNoFilter=1;

  var SHEET_HOOK='https://script.google.com/macros/s/AKfycbyMe0VjtzKgLm6WdtiagdPnFygp0E9c8tY0bLv69syEpiyIu-IpgjrM7q74BNltPFfc/exec';
  var LOGO_URL='https://raw.githubusercontent.com/HHS604/dad-site/main/logo.png';

  var CSS=':root{--d-navy:#09153E;--d-blue:#143299;--d-blue2:#1E44C8;--d-gold:#FBC815;--d-gold-h:#FFD646;--d-bg:#F8FAFC;--d-ink:#0F172A;--d-mut:#475569;--d-line:#E2E8F0;--d-fh:"Plus Jakarta Sans",Inter,system-ui,-apple-system,sans-serif;--d-fb:Inter,system-ui,-apple-system,sans-serif}'+
  'html,body{background:var(--d-bg)!important;font-family:var(--d-fb)!important;color:var(--d-ink)}'+
  'body.dad-sub #section-pbRFnNx2ez,body.dad-sub #section-rXHjMJysW,body.dad-sub #section-XaYU6EW7oT,body.dad-sub #section-230yKN4SEl{display:none!important}'+
  'body.dad-sub #dad-mount-hero .dad-hero,body.dad-sub #dad-mount-hero .dad-sec-h{display:none!important}'+
  '.dad-ban{background:linear-gradient(135deg,var(--d-blue) 0%,var(--d-blue2) 100%);color:#fff;text-align:center;padding:30px 20px 28px}'+
  '.dad-ban .eyebrow{display:inline-flex;align-items:center;gap:8px;background:var(--d-gold);color:var(--d-navy);font-family:var(--d-fh);font-weight:800;font-size:12px;letter-spacing:.06em;text-transform:uppercase;border-radius:999px;padding:6px 14px;margin-bottom:10px}'+
  '.dad-ban h1{font-family:var(--d-fh);font-weight:800;font-size:clamp(24px,3.2vw,38px);margin:0;letter-spacing:-.02em}'+
  '.dad-ban p{max-width:720px;margin:8px auto 0;color:rgba(255,255,255,.86);font-size:15.5px;line-height:1.58}'+
  '.dad-card{max-width:1100px;margin:22px auto;background:#fff;border:1px solid var(--d-line);border-radius:16px;padding:24px 26px;box-shadow:0 6px 24px rgba(9,21,62,.06);font-family:var(--d-fb)}'+
  '.dad-card h2{font-family:var(--d-fh);font-weight:800;font-size:21px;color:var(--d-navy);margin:0 0 8px;letter-spacing:-.01em}'+
  '.dad-card p{color:var(--d-mut);font-size:15px;line-height:1.65;margin:0 0 10px}'+
  '.dad-card ol{margin:10px 0 0;padding-left:22px;color:var(--d-ink);font-size:15px;line-height:1.7}'+
  '.dad-card ol b{color:var(--d-navy)}'+
  '.dad-card .et{display:inline-flex;align-items:center;gap:8px;background:#EAF0FF;color:var(--d-blue);border:1px solid #CBD8FF;border-radius:10px;padding:8px 12px;font-weight:700;font-size:15px;margin:6px 0;word-break:break-all}'+
  '.dad-card .cta,.dad-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:var(--d-gold);color:var(--d-navy)!important;border:0;border-radius:10px;padding:11px 18px;font-family:var(--d-fh);font-weight:800;font-size:14px;cursor:pointer;text-decoration:none!important;margin-top:6px}'+
  '.dad-card .cta:hover,.dad-btn:hover{background:var(--d-gold-h)}'+
  '.dad-btn.navy{background:var(--d-navy)!important;color:#fff!important}.dad-btn.navy:hover{background:var(--d-blue2)!important}'+
  '.dad-btn.gold{background:var(--d-gold)!important;color:var(--d-navy)!important;font-weight:800}.dad-btn.gold:hover{background:var(--d-gold-h)!important}'+
  '.dad-btn.blue{background:var(--d-blue2)!important;color:#fff!important}.dad-btn.blue:hover{background:var(--d-blue)!important}'+
  '.dad-btn.out{background:#F1F5F9!important;color:var(--d-navy)!important;border:1px solid #CBD5E1!important}.dad-btn.out:hover{background:#E2E8F0!important}'+
  '.dad-item-acts{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 4px}'+
  '.dad-item-loc{display:inline-flex;align-items:center;gap:7px;background:#EFF6FF;border:1px solid #BFDBFE;color:var(--d-blue);font-family:var(--d-fh);font-size:13px;font-weight:700;padding:6px 12px;border-radius:999px;margin-bottom:10px}'+
  '.dad-locs{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:12px}'+
  '.dad-loc{border:1px solid var(--d-line);border-radius:12px;padding:14px 16px;background:#FBFCFE}'+
  '.dad-loc.feat{background:#EFF6FF;border-color:#93C5FD}'+
  '.dad-loc h3{font-family:var(--d-fh);font-size:15.5px;font-weight:800;color:var(--d-navy);margin:0 0 4px}'+
  '.dad-loc p,.dad-loc li{font-size:13.8px;line-height:1.52;color:var(--d-mut);margin:0 0 6px}'+
  '.dad-loc ul{margin:4px 0 8px;padding-left:18px}'+
  '.dad-loc a{color:var(--d-blue);font-weight:700;font-size:13.5px;text-decoration:none}'+
  '.dad-loc a:hover{text-decoration:underline}'+
  '.dad-form{display:grid;gap:12px;max-width:640px}'+
  '.dad-form label{font-family:var(--d-fh);font-weight:700;font-size:13.5px;color:var(--d-navy);display:grid;gap:6px}'+
  '.dad-form input,.dad-form select,.dad-form textarea{border:1px solid #CBD5E1;border-radius:10px;padding:11px 13px;font:inherit;font-size:15px;background:#fff;color:var(--d-ink)}'+
  '.dad-ok{display:none;background:#E8FBF0;border:1px solid #9FE6BE;color:#11623A;border-radius:12px;padding:14px 16px;font-weight:600;margin-top:10px}'+
  'body.dad-sub section[id^="section-"] h1,body.dad-sub section[id^="section-"] h2,body.dad-sub section[id^="section-"] h3{font-family:var(--d-fh)!important;color:var(--d-navy)!important}'+
  'body.dad-sub section[id^="section-"] button:not(.dad-btn):not(.dad-mod2-x):not(.dad-qchip):not(.dad-lnk){font-family:var(--d-fh)!important;font-weight:800!important;border-radius:10px!important;background:var(--d-gold)!important;color:var(--d-navy)!important;border:0!important}'+
  'body.dad-sub section[id^="section-"] input,body.dad-sub section[id^="section-"] select,body.dad-sub section[id^="section-"] textarea{border-radius:10px!important;border:1px solid #CBD5E1!important;font-family:var(--d-fb)!important}'+
  '.dad-sfoot{background:var(--d-navy);color:#fff;padding:40px 24px 30px;margin-top:32px;font-family:var(--d-fb)}'+
  '.dad-sfoot-in{max-width:1240px;margin:0 auto;display:flex;flex-wrap:wrap;gap:24px;justify-content:space-between;align-items:flex-start}'+
  '.dad-sfoot img{height:52px;width:auto;display:block;margin-bottom:10px}'+
  '.dad-sfoot p{color:rgba(255,255,255,.75);font-size:14px;line-height:1.6;margin:0;max-width:420px}'+
  '.dad-sfoot .links{display:flex;flex-wrap:wrap;gap:18px}'+
  '.dad-sfoot a,.dad-sfoot button.dad-lnk{color:rgba(255,255,255,.85);background:none;border:0;font:inherit;font-size:14px;cursor:pointer;text-decoration:none}'+
  '.dad-sfoot a:hover,.dad-sfoot button.dad-lnk:hover{color:var(--d-gold)}'+
  '.dad-sfoot .bar{max-width:1240px;margin:24px auto 0;padding-top:16px;border-top:1px solid rgba(255,255,255,.12);color:rgba(255,255,255,.55);font-size:13px}'+
  /* Modals with sticky gold X top-right */
  '.dad-mod2{position:fixed;inset:0;background:rgba(9,21,62,.68);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;z-index:2147483002;padding:16px}'+
  '.dad-mod2.open{display:flex}'+
  '.dad-mod2-box{background:#fff;border-radius:18px;max-width:740px;width:100%;max-height:90vh;overflow:auto;padding:0 24px 24px;position:relative;font-family:var(--d-fb);box-shadow:0 24px 60px rgba(0,0,0,.35)}'+
  '.dad-mod2-hd{position:sticky;top:0;z-index:10;background:#fff;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 0 12px;margin-bottom:10px;border-bottom:1px solid var(--d-line)}'+
  '.dad-mod2-hd h2{font-family:var(--d-fh);color:var(--d-navy);margin:0;font-size:22px;font-weight:800}'+
  '.dad-mod2-x{flex-shrink:0;background:var(--d-gold);color:var(--d-navy);border:0;border-radius:10px;width:38px;height:38px;font-size:22px;line-height:1;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(9,21,62,.16)}'+
  /* Product Quick-Chat Widget */
  '.dad-chat-fab{position:fixed;right:18px;bottom:18px;z-index:2147482999;background:var(--d-navy);color:#fff;border:2px solid var(--d-gold);border-radius:999px;padding:12px 18px;font-family:var(--d-fh);font-weight:800;font-size:14px;display:inline-flex;align-items:center;gap:8px;cursor:pointer;box-shadow:0 10px 28px rgba(9,21,62,.35)}'+
  '.dad-chat-fab:hover{background:var(--d-blue2)}'+
  '.dad-chat-item{display:flex;align-items:center;gap:12px;background:#F8FAFC;border:1px solid var(--d-line);border-radius:12px;padding:10px 12px;margin-bottom:12px}'+
  '.dad-chat-item img{width:56px;height:56px;border-radius:8px;object-fit:cover;background:#E2E8F0;flex-shrink:0}'+
  '.dad-chat-item b{display:block;font-family:var(--d-fh);font-size:14.5px;color:var(--d-navy);line-height:1.25}'+
  '.dad-chat-item span{display:block;font-size:13px;color:var(--d-blue);font-weight:700;margin-top:2px}'+
  '.dad-qchips{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 12px}'+
  '.dad-pk-here{background:#EFF6FF;border:2px solid var(--d-blue);border-radius:14px;padding:12px 14px;margin:0 0 10px}'+
  '.dad-pk-here .tag{display:inline-block;background:var(--d-blue);color:#fff;font:800 11px/1 var(--d-fh);letter-spacing:.06em;text-transform:uppercase;border-radius:999px;padding:5px 9px;margin-bottom:6px}'+
  '.dad-pk-here b{display:block;font-family:var(--d-fh);font-size:16px;color:var(--d-navy)}'+
  '.dad-pk-here span:not(.tag){display:block;font-size:13px;color:var(--d-mut);margin-top:2px}'+
  '.dad-pk-other{background:#F1F5F9;border:1px solid #E2E8F0;border-radius:12px;padding:10px 12px;margin:0 0 8px;color:#64748B}'+
  '.dad-pk-other summary{cursor:pointer;font:700 13.5px var(--d-fh);color:#64748B;list-style:none}'+
  '.dad-pk-other summary::-webkit-details-marker{display:none}.dad-pk-other summary:before{content:"+ ";font-weight:800}'+
  '.dad-pk-other[open] summary:before{content:"\2212  "}'+
  '.dad-pk-other p{margin:8px 0 0;font-size:13px;line-height:1.55;color:#64748B}'+
  '.dad-pk-note{margin:0 0 14px!important;font-size:12.5px;color:var(--d-mut)}'+
  '.dad-qchip{background:#EFF6FF;border:1px solid #BFDBFE;color:var(--d-blue);border-radius:999px;padding:6px 11px;font-family:var(--d-fb);font-size:12.5px;font-weight:600;cursor:pointer}'+
  '.dad-qchip:hover{background:var(--d-gold);border-color:var(--d-gold);color:var(--d-navy)}'+
  '.dad-row2{display:grid;grid-template-columns:1fr 1fr;gap:10px}'+
  '@media(max-width:640px){.dad-card{margin:16px 12px;padding:18px}.dad-ban{padding:24px 16px}.dad-row2{grid-template-columns:1fr}.dad-chat-fab{right:12px;bottom:14px;padding:10px 15px;font-size:13px}.dad-mod2-box{padding:0 16px 18px}}';
  CSS+='body.dad-sub #col-2n6aAHbWPT{display:none!important}';

  var T=isCart?['Your Cart','Review your items, then continue to checkout. Pickup is free by appointment. Delivery is extra, with Lower Mainland fee waivers (Langley to the North Shore): free delivery for small items over $200 by car, and free delivery for large item loads over $500 by cube truck.']
    :isCheckout?['Secure Checkout','Online payment or Interac e-Transfer. We confirm pickup or delivery by email after your order.']
    :isThanks?['Order Received','Thank you for shopping with Deals and Delivery!']
    :isContact?['Contact Us','Questions about an item, pickup, delivery, shipping, or removals? Send us a message and we will get right back to you.']
    :['Item Details','Book pickup, get a delivery quote, ask about shipping, or send us a quick question below.'];

  var RCSS='.dad-rev{max-width:1200px;margin:26px auto 8px;background:var(--d-navy);color:#fff;border-radius:16px;overflow:hidden;padding:18px 0;position:relative;box-shadow:0 10px 30px rgba(9,21,62,.14)}'+
    '.dad-rev .rh{text-align:center;font:700 13px/1 var(--d-fh);letter-spacing:.12em;text-transform:uppercase;color:var(--d-gold);margin-bottom:12px}'+
    '.dad-rev .tr{display:flex;gap:14px;width:max-content;padding:0 7px;animation:dadRev 85s linear infinite}'+
    '.dad-rev:hover .tr,.dad-rvw .tr:hover{animation-play-state:paused}'+
    '.dad-rv{flex:0 0 auto;width:250px;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer;position:relative}'+
    '.dad-rv img{display:block;width:100%!important;height:230px!important;max-height:none!important;object-fit:contain!important;object-position:top center!important;background:#fff!important;margin:0!important;border-radius:0!important}'+
    '.dad-rv:after{content:"Facebook review";position:absolute;right:8px;top:8px;background:var(--d-gold);color:var(--d-navy);font:700 10px/1 var(--d-fh);padding:5px 7px;border-radius:20px;letter-spacing:.05em;text-transform:uppercase}'+
    '.dad-rev .more{display:flex;justify-content:center;margin-top:14px}'+
    '.dad-cta2{background:var(--d-gold);color:var(--d-navy);border:0;border-radius:999px;padding:11px 22px;font:800 14.5px var(--d-fh);cursor:pointer}.dad-cta2:hover{background:var(--d-gold-h)}'+
    '.dad-rvw{position:fixed;inset:0;z-index:2147483005;background:var(--d-navy);overflow:auto;padding:18px 0 40px;display:none}'+
    '.dad-rvw.on{display:block}body.dad-lock{overflow:hidden}'+
    '.dad-rvw .hd{position:sticky;top:0;z-index:10;background:rgba(9,21,62,.96);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:space-between;max-width:1200px;margin:0 auto 8px;padding:12px 16px;color:#fff;border-bottom:1px solid rgba(255,255,255,.12)}'+
    '.dad-rvw .hd h2{margin:0;font:800 24px var(--d-fh);color:#fff}.dad-rvw .hd h2 span{color:var(--d-gold)}'+
    '.dad-rvw .hd button{background:var(--d-gold);color:var(--d-navy);border:0;border-radius:10px;width:40px;height:40px;font:800 22px/1 var(--d-fh);cursor:pointer;display:inline-flex;align-items:center;justify-content:center}'+
    '.dad-rvw .sb{max-width:1200px;margin:0 auto 18px;padding:0 16px;color:#CBD5E1;font:400 15px var(--d-fb)}'+
    '.dad-rvw .tr{display:flex;gap:14px;width:max-content;padding:10px 7px;animation:dadRev 95s linear infinite}'+
    '.dad-rvw .tr.rev{animation-direction:reverse}.dad-rvw .dad-rv{width:290px}.dad-rvw .dad-rv img{height:260px!important}'+
    '@keyframes dadRev{from{transform:translateX(0)}to{transform:translateX(-50%)}}'+
    '@media(max-width:1024px){.dad-rev .tr{animation-duration:145s!important}.dad-rvw .tr{animation-duration:165s!important}}'+
    '@media(prefers-reduced-motion:reduce){.tr{animation:none!important}}';

  function style(){if(document.getElementById('dadSubCss'))return;var s=document.createElement('style');s.id='dadSubCss';s.textContent=CSS+RCSS;(document.head||document.documentElement).appendChild(s);}
  function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

  /* Reviews: text cards rendered by reviews/reviews.js (Facebook Marketplace written reviews) */
  window.dadRevsOpen=function(e){return window.dadRevsAllOpen?window.dadRevsAllOpen(e):false;};
  window.dadRevsClose=function(){return window.dadRevsAllClose?window.dadRevsAllClose():false;};
  function loadRevJs(){if(window.__dadRvText)return;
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
  function go(){style();fetch(SRC,{cache:'no-cache'}).then(function(r){return r.json();}).then(function(j){R=j;buildModal();buildHome();}).catch(function(){});}
  if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);
  window.addEventListener('load',function(){setTimeout(buildHome,1500);setTimeout(buildHome,4000);});
  })();
  
  }
  function revBanner(){loadRevJs();if(/reviews/.test(location.hash)&&window.dadRevsAllOpen)setTimeout(function(){window.dadRevsAllOpen();},900);}
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){window.dadCloseLocations&&window.dadCloseLocations();window.dadCloseItemChat&&window.dadCloseItemChat();}});

  function fixRelated(){
    if(!isProduct)return;
    if(!document.getElementById('dadRelCss')){var st=document.createElement('style');st.id='dadRelCss';
      st.textContent='[id^="store-pdp-v2-related-products"] .pdp-v2-related-products__heading{font-size:18px!important;margin:0 0 10px!important}'+
      '[id^="store-pdp-v2-related-products"] img{height:140px!important;max-height:140px!important;width:100%!important;object-fit:cover!important}'+
      '[id^="store-pdp-v2-related-products"] a,[id^="store-pdp-v2-related-products"] p,[id^="store-pdp-v2-related-products"] span{font-size:13px!important;line-height:1.35!important}';
      (document.head||document.documentElement).appendChild(st);}
    var rp=document.querySelector('[id^="store-pdp-v2-related-products"]');if(!rp)return;
    var row=rp.closest('div[id^="row-"]')||rp;
    var rev=document.getElementById('dadRevs');
    if(rev&&rev.parentNode&&rev.nextSibling!==row){rev.parentNode.insertBefore(row,rev.nextSibling);}
  }
  function hideProdRevs(){
    if(!isProduct)return;
    [].forEach.call(document.querySelectorAll('div[id^="row-"]'),function(r){
      if(/Average Ratings/i.test(r.innerText||'')&&!/You may also like/i.test(r.innerText||'')){
        var s=r.closest('section');
        if(s&&s.id!=='section-XaYU6EW7oT'&&s.querySelectorAll('img').length<=1) s.style.setProperty('display','none','important');
        else r.style.setProperty('display','none','important');
      }
    });
  }
  function banner(){
    if(document.getElementById('dadBan')) return;
    var head=document.querySelector('#dad-mount-hero .dad-head'); if(!head) return;
    var b=document.createElement('div'); b.className='dad-ban'; b.id='dadBan';
    b.innerHTML='<div class="eyebrow">Once-in-a-Lifetime Deals &bull; Delivered</div><h1>'+T[0]+'</h1><p>'+T[1]+'</p>';
    head.parentNode.insertBefore(b,head.nextSibling);
  }

  var locCardsHtml='<div class="dad-locs">'+
    '<div class="dad-loc feat"><h3>1. Delivery (Priced by Item)</h3><p>Most deliveries are handled by <a href="https://herculeshelpers.ca" target="_blank" rel="noopener">HerculesHelpers.ca</a> at a <strong>special discounted rate exclusive to DealsAndDelivery.ca shoppers</strong>. Anywhere across the Lower Mainland, Vancouver Island, the BC Interior, Sunshine Coast &amp; more.</p><p><strong>Lower Mainland fee waivers (Langley to the North Shore):</strong> the delivery fee is waived on <strong>small items over $200</strong> (by car) and on <strong>large item loads over $500</strong> (by cube truck).<br>Eligible household items only. Oversized, overweight or fragile items may not apply. Curbside delivery only.</p></div>'+
    '<div class="dad-loc"><h3>2. North East Richmond Pickup</h3><p><strong>See your item for exact location.</strong></p>'+
      '<p><b>16020 River Road, Richmond</b> (North Fraser Storage) &mdash; private yard, by appointment only. Park on the left side of the entrance (do not block the gate). 10 km/h speed limit inside. <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=16020+River+Road+Richmond+BC+V6V+1L6">Open in Google Maps &rarr;</a></p>'+
      '<p><b>1231 Burdette St, Richmond</b> (private processing office) &mdash; by appointment only. Bring a vehicle that fits your item plus protection (blankets, tie-downs, or cardboard). Depending on who meets you, we\'ll be glad to help you load. Park at the drive under the balcony at the event hall or close by, let us know which vehicle you\'re in, and we\'ll come right out to you. <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=1231+Burdette+St+Richmond+BC">Open in Google Maps &rarr;</a></p></div>'+
    '<div class="dad-loc"><h3>3. Transit Users &amp; Shipping</h3><p><strong>Transit users:</strong> Bridgeport Station meet-ups available for small, easy-to-carry items.<br><strong>Shipping:</strong> Yes! We ship smaller items and help long-distance buyers grab our deals.</p></div>'+
    '</div>';

  function modals(){
    if(!document.getElementById('dadLocMod2')){
      var m=document.createElement('div'); m.className='dad-mod2'; m.id='dadLocMod2';
      m.innerHTML='<div class="dad-mod2-box"><div class="dad-mod2-hd"><h2>Delivery, Pickup &amp; Shipping</h2><button class="dad-mod2-x" type="button" onclick="dadCloseLocations()" aria-label="Close">&times;</button></div>'+
        '<p style="color:#475569;line-height:1.6;margin:0 0 8px">We run online from two Richmond storage locations to keep prices low. <strong>Each listing tells you where your item is located</strong> &mdash; both are by appointment only, so please book in advance.</p>'+
        locCardsHtml+'</div>';
      m.addEventListener('click',function(e){if(e.target===m)dadCloseLocations();});
      document.body.appendChild(m);
    }
  }

  /* ---------- Product Page Item Quick-Chat / Inquiry Modal ---------- */
  /* ---------- live chat engine (same widget as homepage) ---------- */
  var CHAT_WID='6b3630c028a4f33f23b6a51e', chatTyped=false;
  function chatLoad(){
    if(window.__dadChatScript) return; window.__dadChatScript=1;
    var s=document.createElement('script'); s.id='dadLcWidget';
    s.src='https://widgets.leadconnectorhq.com/loader.js';
    s.setAttribute('data-resources-url','https://widgets.leadconnectorhq.com/chat-widget/loader.js');
    s.setAttribute('data-widget-id',CHAT_WID);
    s.setAttribute('source','custom-code');
    (document.body||document.documentElement).appendChild(s);
  }
  function chatSetVal(ta,v){
    var d=Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype,'value');
    if(d&&d.set){d.set.call(ta,v);}else{ta.value=v;}
    ta.dispatchEvent(new Event('input',{bubbles:true}));
    ta.dispatchEvent(new Event('change',{bubbles:true}));
  }
  function dadFindMsgBox(){
    try{
      var w=document.querySelector('chat-widget'); if(!w) return null;
      var roots=[w.shadowRoot];
      for(var i=0;i<roots.length;i++){
        var r=roots[i]; if(!r) continue;
        var t=r.getElementById?r.getElementById('msgsndr_4'):r.querySelector('#msgsndr_4');
        if(t) return t;
        var els=r.querySelectorAll('*');
        for(var j=0;j<els.length;j++){ if(els[j].shadowRoot) roots.push(els[j].shadowRoot); }
      }
    }catch(e){}
    return document.getElementById('msgsndr_4');
  }
  function chatPrefill(msg){
    var n=0;
    (function tick(){
      var ta=dadFindMsgBox();
      if(ta){
        if(!ta.__dadListen){ta.__dadListen=1;ta.addEventListener('input',function(){chatTyped=true;});}
        var v=(ta.value||'').trim();
        if(!chatTyped && (v==='' || v==='I want to know more') && ta.value!==msg){
          chatSetVal(ta,msg);
          if(n++<6) setTimeout(tick,400);
          return;
        }
        return;
      }
      if(n++<30) setTimeout(tick,300);
    })();
  }
  if(typeof window.dadChatOpen!=='function'){
    window.dadChatOpen=function(msg,fallback){
      if(!window.__dadChatScript) chatLoad();
      var tries=0;
      (function open(){
        var lc=window.leadConnector&&window.leadConnector.chatWidget;
        if(lc&&typeof lc.openWidget==='function'){
          try{ lc.openWidget(); }catch(e){ if(fallback) fallback(); return; }
          if(msg) setTimeout(function(){chatPrefill(msg);},700);
          return;
        }
        if(++tries>24){ if(fallback) fallback(); return; }
        setTimeout(open,250);
      })();
    };
  }
  ready(function(){ if(!window.__dadChatScript) chatLoad(); if(isProduct) loadSkuMap(); });

  /* ---------- item info for chat + forms ---------- */
  var SKU_MAP=null, SKU_REQ=null, ID_SKU={};
  function loadSkuMap(){
    if(SKU_REQ) return SKU_REQ;
    var BUST='?b='+Math.floor(Date.now()/300000); var url1='https://raw.githubusercontent.com/HHS604/dad-site/main/sku_map.json'+BUST;
    var url2='https://raw.githubusercontent.com/HHS604/dad-site/main/age.json'+BUST;
    SKU_REQ=fetch(url1,{cache:'no-store'}).then(function(r){return r.json();})
      .then(function(d){ID_SKU=(d&&d.map)||{};return fetch(url2,{cache:'no-store'}).then(function(r){return r.json();}).catch(function(){return {};});})
      .then(function(d){SKU_MAP=(d&&d.items)||{};return SKU_MAP;})
      .catch(function(){SKU_MAP={};return SKU_MAP;});
    return SKU_REQ;
  }
  function skuFromMap(){
    if(SKU_MAP===null&&!ID_SKU) return '';
    var segs=(location.pathname||'').split('/').filter(Boolean);
    var last=(segs[segs.length-1]||'').toLowerCase();
    if(ID_SKU[last]) return ID_SKU[last];
    if(!SKU_MAP) return '';
    if(SKU_MAP[last]&&SKU_MAP[last].sku) return SKU_MAP[last].sku;
    var best='', bestLen=0;
    for(var k in SKU_MAP){
      if(!Object.prototype.hasOwnProperty.call(SKU_MAP,k)) continue;
      if(k.length>8 && (last.indexOf(k)>=0 || k.indexOf(last)>=0) && k.length>bestLen){best=SKU_MAP[k].sku;bestLen=k.length;}
    }
    return best||'';
  }
  function readItemInfo(){
    var titleEl=document.querySelector('.product-title, .hl-product-detail-product-name, section[id^="section-"] h1, section[id^="section-"] h2');
    var title=(titleEl && titleEl.innerText ? titleEl.innerText.trim() : document.title.replace(/\s*[-|].*$/,'').trim()) || 'This Item';
    var secTxt=(document.querySelector('section[id^="section-"]')||document.body).innerText||'';
    var bodyTxt=secTxt;
    var pm=bodyTxt.match(/CA\$\s*[\d,.]+|\$\s*[\d,.]+/);
    var price=pm?pm[0]:'';
    var imgEl=document.querySelector('section[id^="section-"] img[src*="http"]:not([src*="logo"])');
    var img=imgEl?imgEl.src:'';
    var skuM=((title+' '+secTxt).match(/\bDAD-?\s?\d{4}\b/i)||[])[0];
    var sku=skuM?('DAD-'+skuM.replace(/\D/g,'')):skuFromMap();
    var loc='Richmond (check item description)';
    if(/1231\s+burdette|#?b\d{2}/i.test(title+' '+bodyTxt)) loc='1231 Burdette St, Richmond (by appointment)';
    else if(/16020\s+river|16020\s+rover|north\s+fraser/i.test(bodyTxt)) loc='16020 River Road, Richmond — North Fraser Storage (by appointment)';
    return {title:title, price:price, img:img, loc:loc, url:location.href, sku:sku};
  }
  function ensureItemChatModal(){
    if(document.getElementById('dadItemChatMod')) return;
    var m=document.createElement('div'); m.className='dad-mod2'; m.id='dadItemChatMod';
    m.innerHTML='<div class="dad-mod2-box" style="max-width:560px">'+
      '<div class="dad-mod2-hd"><h2 id="dadICTitle">Ask About This Item</h2><button class="dad-mod2-x" type="button" onclick="dadCloseItemChat()" aria-label="Close">&times;</button></div>'+
      '<div class="dad-chat-item" id="dadICPreview"></div>'+
      '<div class="dad-qchips">'+
        '<button type="button" class="dad-qchip" onclick="dadICChip(\'Hi! Is this item still available?\')">Still available?</button>'+
        '<button type="button" class="dad-qchip" onclick="dadICChip(\'I would like to book a pickup appointment for this item. What times work?\')">Book pickup</button>'+
        '<button type="button" class="dad-qchip" onclick="dadICChip(\'Could I get a delivery quote for this item to my city: \')">Delivery quote</button>'+
        '<button type="button" class="dad-qchip" onclick="dadICChip(\'Could you ship this item? My postal code is: \')">Shipping quote</button>'+
      '</div>'+
      '<form class="dad-form" id="dadICForm" onsubmit="return dadSendItemChat(event)" style="max-width:none">'+
        '<input type="text" name="website_url" style="display:none" tabindex="-1" autocomplete="off">'+
        '<label>Request Type<select id="dadICTopic"><option>Quick Question</option><option>Book Pickup</option><option>Delivery Quote</option><option>Shipping Question</option></select></label>'+
        '<label>Your Name *<input id="dadICName" required placeholder="First &amp; last name" autocomplete="name"></label>'+
        '<div class="dad-row2">'+
          '<label>Email (for email reply)<input id="dadICEmail" type="email" placeholder="you@example.com" autocomplete="email"></label>'+
          '<label>Phone (for faster text reply)<input id="dadICPhone" type="tel" placeholder="(604) 555-0123" autocomplete="tel"></label>'+
        '</div>'+
        '<label>Message *<textarea id="dadICMsg" rows="3" required placeholder="Ask anything about this item, preferred pickup time, or your city for delivery..."></textarea></label>'+
        '<button type="submit" class="dad-btn" style="width:100%;padding:13px;font-size:15px">Send Message</button>'+
        '<p style="font-size:12.5px;color:#64748B;margin:0">We automatically attach this item\'s name and link so we know exactly what you\'re asking about. Leave your email or phone so we can reply right back.</p>'+
      '</form>'+
      '<div class="dad-ok" id="dadICOk"><strong>Message sent!</strong> We received your note about this item and will reply directly to your email or phone shortly.</div>'+
    '</div>';
    m.addEventListener('click',function(e){if(e.target===m)dadCloseItemChat();});
    document.body.appendChild(m);
  }
  window.dadICChip=function(txt){
    var ta=document.getElementById('dadICMsg');
    if(ta){ta.value=txt;ta.focus();}
  };
  window.dadOpenItemChat=function(topic, presetMsg){
    function compose(){
      var inf=readItemInfo();
      var m=(presetMsg||(topic?topic+':':''))||'Hi! I have a question about this item.';
      m+='\n\n';
      if(inf.sku) m+='Item #: '+inf.sku+'\n';
      m+='Title: '+inf.title+'\n';
      if(inf.price) m+='Price: '+inf.price+'\n';
      m+='Link: '+inf.url;
      return m;
    }
    var go=function(){
      if(typeof window.dadChatOpen==='function'){window.dadChatOpen(compose(),function(){openItemChatModal(topic,presetMsg);});}
      else openItemChatModal(topic,presetMsg);
    };
    if(!readItemInfo().sku && !SKU_MAP){ loadSkuMap().then(function(){setTimeout(go,60);}); return; }
    go();
  };
  function openItemChatModal(topic, presetMsg){
    ensureItemChatModal();
    var info=readItemInfo();
    var prev=document.getElementById('dadICPreview');
    if(prev){
      prev.innerHTML=(info.img?'<img src="'+esc(info.img)+'" alt="">':'')+
        '<div><b>'+esc(info.title)+'</b><span>'+(info.price?esc(info.price)+' &bull; ':'')+esc(info.loc)+'</span></div>';
    }
    var h2=document.getElementById('dadICTitle');
    if(h2) h2.textContent=topic||'Ask About This Item';
    var sel=document.getElementById('dadICTopic');
    if(sel && topic){
      for(var i=0;i<sel.options.length;i++){if(sel.options[i].text===topic){sel.selectedIndex=i;break;}}
    }
    var f=document.getElementById('dadICForm'), ok=document.getElementById('dadICOk');
    if(f){f.style.display='grid';}
    if(ok){ok.style.display='none';}
    var ta=document.getElementById('dadICMsg');
    if(ta && presetMsg) ta.value=presetMsg;
    document.getElementById('dadItemChatMod').classList.add('open');
  };
  window.dadCloseItemChat=function(){var m=document.getElementById('dadItemChatMod');if(m)m.classList.remove('open');};
  window.dadSendItemChat=function(ev){
    if(ev) ev.preventDefault();
    var f=document.getElementById('dadICForm');
    if(f&&f.website_url&&f.website_url.value) return false;
    var email=(document.getElementById('dadICEmail')||{}).value.trim();
    var phone=(document.getElementById('dadICPhone')||{}).value.trim();
    if(!email && !phone){
      alert('Please enter your email address or phone number so we can reply to you.');
      return false;
    }
    var info=readItemInfo();
    var topic=(document.getElementById('dadICTopic')||{}).value||'Item Question';
    var name=(document.getElementById('dadICName')||{}).value.trim();
    var msg=(document.getElementById('dadICMsg')||{}).value.trim();
    var full='[ITEM: '+info.title+(info.price?' | '+info.price:'')+' | '+info.loc+']\nLink: '+info.url+'\n'+(phone?'Phone: '+phone+'\n':'')+(email?'Email: '+email+'\n':'')+'\n'+msg;
    var payload={form:'contact',topic:topic+' - '+info.title,name:name,email:email||phone,phone:phone,message:full,source:info.url};
    fetch(SHEET_HOOK,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)})['catch'](function(){});
    f.reset(); f.style.display='none';
    document.getElementById('dadICOk').style.display='block';
    return false;
  };

  function installFallbacks(){
    if(!window.dadCart) window.dadCart=function(){location.href='/cart';};
    if(!window.dadLocations) window.dadLocations=function(){modals();document.getElementById('dadLocMod2').classList.add('open');};
    if(!window.dadCloseLocations) window.dadCloseLocations=function(){var m=document.getElementById('dadLocMod2');if(m)m.classList.remove('open');};
    if(!window.dadContact) window.dadContact=function(topic){
      if(isProduct){window.dadOpenItemChat(topic||'Quick Question');return;}
      var goForm=function(){location.href='/contact-us'+(topic?('#topic='+encodeURIComponent(topic)):'');};
      /* General/contact + footer "Message Deals & Delivery" -> email form page (lands in GHL). Topic buttons -> live chat. */
      if(!topic||/general|contact/i.test(String(topic))){goForm();return;}
      if(typeof window.dadChatOpen==='function'){window.dadChatOpen((typeof window.dadChatMsg==='function')?window.dadChatMsg(topic):topic,goForm);}
      else goForm();
    };
  }
  function fixNav(){
    document.querySelectorAll('#dad-mount-hero #dadBurg .dad-navl a').forEach(function(a){
      var h=a.getAttribute('href')||'';
      if(h.indexOf('#')===0) a.setAttribute('href','/products-list'+h);
    });
  }
  function burgerMenu(){
    var box=document.getElementById('dadBurgTags'); if(!box || box.getAttribute('data-built')) return; box.setAttribute('data-built','1');
    box.addEventListener('click',function(ev){
      var tg=ev.target.closest?ev.target.closest('[data-toggle]'):null;
      if(tg){ var gp=tg.closest('.dad-grp')||tg.closest('.dad-bg'); if(gp) gp.classList.toggle('open'); return; }
      var g=ev.target.closest?ev.target.closest('.dad-bg-h'):null;
      if(g){ g.parentNode.classList.toggle('open'); return; }
      var t=ev.target.closest?ev.target.closest('[data-tf]'):null; if(t) location.href='/products-list#'+t.getAttribute('data-tf');
    });
    fetch('https://raw.githubusercontent.com/HHS604/dad-site/main/tags.json?b='+Math.floor(Date.now()/300000)).then(function(r){return r.json();}).then(function(d){
      var h='';
      d.groups.forEach(function(g,gi){
        var key=g.slug||(''+gi);
        var pills=g.tags.map(function(t){return '<button type="button" class="dad-tg" data-tf="tag:'+t[0]+'">'+esc(t[1])+' <em>'+t[2]+'</em></button>';}).join('');
        if(g.all===false||g.name==='More Tags'){
          h+='<div class="dad-grp dad-grp-plain"><button type="button" class="dad-grp-hh" data-toggle="1">'+esc(g.name)+'<i>+</i></button><div class="dad-grp-sub">'+pills+'</div></div>';
        }else{
          h+='<div class="dad-grp'+(gi===0?' open':'')+'" data-key="'+esc(key)+'"><div class="dad-grp-h">'+
             '<button type="button" class="dad-grp-all" data-tf="grp:'+esc(key)+'" aria-label="See all '+esc(g.name)+'"><span class="gtag">ALL</span><span class="gn">'+esc(g.name)+'</span><span class="gmeta"><span class="gn-n">'+(g.n||'')+'</span><span class="garr">&rarr;</span></span></button>'+
             '<button type="button" class="dad-grp-t" data-toggle="1" aria-label="Show '+esc(g.name)+' types"><i>+</i><span>Types</span></button>'+
             '</div><div class="dad-grp-sub">'+pills+'</div></div>';
        }
      });
      box.innerHTML=h;
    })['catch'](function(){ box.innerHTML='<div style="color:rgba(255,255,255,.7);font-size:14px;padding:8px 6px">Tags are unavailable right now.</div>'; });
  }
  function syncSubCart(){
    var b=document.querySelector('#section-rXHjMJysW button.nav-cart-button, button.nav-cart-button');
    var n=document.getElementById('dadCartN'), fn=document.getElementById('dadFCartN');
    if(b){
      var m=(b.innerText||'').match(/\d+/);
      var cnt=m?parseInt(m[0],10):0;
      if(n){n.textContent=cnt;n.style.display=cnt>0?'inline-flex':'none';}
      if(fn){fn.textContent=cnt;fn.style.display=cnt>0?'inline-flex':'none';}
    }
  }
  function footer(){
    if(document.getElementById('dadSFoot')) return;
    var f=document.createElement('div'); f.className='dad-sfoot'; f.id='dadSFoot';
    f.innerHTML='<div class="dad-sfoot-in"><div><img src="'+LOGO_URL+'" alt="Deals and Delivery"><p><strong>DealsAndDelivery.ca</strong> &mdash; Your online deals store for quality secondhand furniture, household finds and treasures. Serving Metro Vancouver and the Lower Mainland.</p></div>'+
      '<div class="links"><a href="/products-list">Shop All Deals</a><a href="/products-list#week">Deals of the Week</a><a href="/products-list#free">Free Giveaways</a><button class="dad-lnk" type="button" onclick="dadLocations()">Delivery, Pickup &amp; Shipping</button><button class="dad-lnk" type="button" onclick="dadContact()">Contact Us</button><a href="/privacy-policy">Privacy Policy</a></div></div>'+
      '<div class="bar">&copy; '+new Date().getFullYear()+' Deals and Delivery (DealsAndDelivery.ca) &ndash; Serving the Lower Mainland</div>';
    document.body.appendChild(f);
  }
  function card(html,sel,before){
    var c=document.createElement('div'); c.className='dad-card'; c.innerHTML=html;
    var t=sel?document.querySelector(sel):null;
    if(t&&before) t.parentNode.insertBefore(c,t);
    else {
      var foot=document.getElementById('dadSFoot');
      if(foot&&foot.parentNode) foot.parentNode.insertBefore(c,foot);
      else document.body.appendChild(c);
    }
    return c;
  }

  window.dadSendPageContact=function(ev){
    if(ev) ev.preventDefault();
    var f=document.getElementById('dadCForm2'); if(f&&f.website_url&&f.website_url.value) return false;
    var ph=(document.getElementById('dadPC2Phone')||{}).value||'';
    var msg=document.getElementById('dadPC2Msg').value.trim();
    var d={form:'contact',topic:document.getElementById('dadPC2Topic').value,name:document.getElementById('dadPC2Name').value.trim(),email:document.getElementById('dadPC2Email').value.trim(),phone:ph.trim(),message:(ph.trim()?('Phone: '+ph.trim()+'\n'):'')+msg,source:location.href};
    fetch(SHEET_HOOK,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)})['catch'](function(){});
    if(f) f.style.display='none'; document.getElementById('dadPC2Ok').style.display='block';
    return false;
  };

  function pages(){
    if(isCart){
      card('<h2>How pickup, delivery &amp; payment work</h2><p>Pickup is free by appointment at either Richmond location (each item lists its spot). Delivery is available across the Lower Mainland, Vancouver Island, Interior and Sunshine Coast with our partner <strong>Hercules Helpers</strong> at an exclusive DealsAndDelivery.ca customer rate. Prefer Interac e-Transfer? Complete checkout and we\'ll confirm everything by email.</p><button class="cta" type="button" onclick="dadLocations()">Delivery, pickup &amp; shipping details</button>');
    }
    if(isCheckout){
      var html='<h2>Payment, pickup &amp; delivery</h2><ol><li><b>Pay by card</b> in the secure form below, or by <b>Interac e-Transfer</b> to <span class="et">info@dealsanddelivery.ca</span> with your order number in the message.</li><li><b>We message you within 24 hours</b> to confirm your pickup appointment, delivery quote &amp; time, or shipping.</li><li><b>Delivery is extra.</b> Pickup is free by appointment at the location shown on your listing. Lower Mainland fee waivers (Langley to the North Shore): free delivery for small items over $200 by car, and free delivery for large item loads over $500 by cube truck. Eligible household items only.</li></ol><button class="cta" type="button" onclick="dadLocations()">Delivery, pickup &amp; shipping details</button>';
      var tries=0;(function place(){
        if(document.getElementById('dadCoCard')) return;
        var t=document.getElementById('section-pRuAypC9AkN')||document.querySelector('section[id^="section-"]:not(#section-XaYU6EW7oT):not(#section-rXHjMJysW)');
        if(t){var c=card(html);c.id='dadCoCard';t.parentNode.insertBefore(c,t);setCountry();
          setTimeout(function(){
            var hasCard=!!document.querySelector('iframe[title*="Secure"],iframe[name*="__private"],input[autocomplete="cc-number"],input[placeholder*="Card number"],input[placeholder*="card number"]');
            if(!hasCard){var w=document.createElement('div');w.style.cssText='margin-top:12px;background:#FFF7D6;border:1px solid #F3DF8B;color:#5B4700;border-radius:10px;padding:12px 14px;font-weight:600';w.innerHTML='Online card payment is being activated. For now, you can complete your order and pay by Interac e-Transfer to <b>info@dealsanddelivery.ca</b> &mdash; include your name and order number in the message.';c.appendChild(w);}
          },7000);
          return;}
        if(tries++<30) setTimeout(place,500);
      })();
    }
    function setCountry(){
      var n=0;(function sc(){
        var sels=document.querySelectorAll('select');
        for(var i=0;i<sels.length;i++){var s=sels[i];
          for(var j=0;j<s.options.length;j++){if(/^canada$/i.test((s.options[j].text||'').trim())){if(s.selectedIndex!==j){s.selectedIndex=j;s.dispatchEvent(new Event('change',{bubbles:true}));}break;}}
        }
        if(n++<12) setTimeout(sc,700);
      })();
    }
    if(isThanks){
      card('<h2>What happens next</h2><ol><li>We review your order and send a confirmation with your pickup appointment or delivery quote.</li><li>Paying by Interac e-Transfer? Send it to <span class="et">info@dealsanddelivery.ca</span> with your order number in the message.</li><li>Delivery is extra and quoted before we schedule. <button class="dad-lnk" style="color:var(--d-blue);font-weight:700;background:none;border:0;cursor:pointer;padding:0" type="button" onclick="dadLocations()">Delivery &amp; pickup details</button></li></ol>');
    }
    if(isProduct){
      setTimeout(function(){
        if(document.querySelector('.dad-prodnote')) return;
        var info=readItemInfo();
        var isB=/1231\s+Burdette/i.test(info.loc);
        var locPanel='<div class="dad-pk-here"><span class="tag">&#128205; Your item is here</span><b>'+(isB?'1231 Burdette St, Richmond':'16020 River Road, Richmond')+'</b><span>By appointment only. Book a time with us before you come.</span></div>'+
          '<details class="dad-pk-other"><summary>'+(isB?'Also our North Fraser Storage yard: 16020 River Road':'Also our processing office: 1231 Burdette St')+'</summary><p>'+(isB?'Private yard, by appointment only. Park on the left side of the entrance (do not block the gate).':'Private processing office, by appointment only. Park at the drive under the balcony at the event hall or close by, and let us know which vehicle you\'re in.')+' Bring a vehicle that fits your item plus protection (blankets, tie-downs, or cardboard). Depending on who meets you, we\'ll be glad to help you load.</p></details>'+
          '<p class="dad-pk-note">Items sometimes move between our spots, so if you see two addresses, check this line: your item is at the highlighted one.</p>';
        var actHtml=locPanel+
          '<h2>Interested in this item?</h2>'+
          '<p>Ready to grab it or have a quick question? Tap below to open our live chat &mdash; we\'ll automatically see which item you\'re asking about and reply right here.</p>'+
          '<div class="dad-item-acts">'+
            '<button type="button" class="dad-btn gold" onclick="dadOpenItemChat(\'Availability\',\'Hi! Is this still available?\')">Is this still available?</button>'+
            '<button type="button" class="dad-btn" onclick="dadOpenItemChat(\'Book Pickup\',\'Hi! I would like to book a pickup appointment for this item.\')">Book Pickup</button>'+
            '<button type="button" class="dad-btn navy" onclick="dadOpenItemChat(\'Delivery Quote\',\'Hi! Could I get a delivery quote for this item? My city is: \')">Get Delivery Quote</button>'+
            '<button type="button" class="dad-btn out" onclick="dadOpenItemChat(\'Shipping Question\',\'Hi! Can you ship this item? My postal code is: \')">Shipping Question</button>'+
            '<button type="button" class="dad-btn blue" onclick="dadOpenItemChat(\'Quick Question\',\'\')">Ask a Question</button>'+
          '</div>'+
          '<hr style="border:0;border-top:1px solid #E2E8F0;margin:20px 0 16px">'+
          '<h2 style="font-size:18px">Delivery, Pickup &amp; Shipping Details</h2>'+
          locCardsHtml;
        var c=card(actHtml);
        c.classList.add('dad-prodnote');
        var s=document.querySelector('section[id^="section-"]');
        if(s) s.appendChild(c);
        revBanner();
      },1000);
      var hk=0; var hki=setInterval(function(){hideProdRevs();fixRelated();revBanner();if(++hk>20)clearInterval(hki);},600);
    }
    if(isContact){
      card('<h2>Send us a message</h2><p>We usually reply within one business day &mdash; leave your email and optionally your phone number for a faster text reply.</p>'+
        '<form class="dad-form" id="dadCForm2" onsubmit="return dadSendPageContact(event)">'+
        '<label>Topic<select id="dadPC2Topic"><option>General Inquiry</option><option>Book Pickup</option><option>Delivery Quote</option><option>Shipping Question</option><option>Donations &amp; Removals</option><option>Local Shelter / Charity Donation</option><option>Lawn Aeration Quote</option><option>Deals Forum - Submit a Deal</option><option>Report a Problem</option></select></label>'+
        '<label>Your Name *<input id="dadPC2Name" required autocomplete="name"></label>'+
        '<div class="dad-row2"><label>Email *<input id="dadPC2Email" type="email" required autocomplete="email"></label><label>Phone (optional)<input id="dadPC2Phone" type="tel" autocomplete="tel" placeholder="(604) 555-0123"></label></div>'+
        '<label>Message *<textarea id="dadPC2Msg" rows="5" required></textarea></label>'+
        '<input type="text" name="website_url" style="display:none" tabindex="-1" autocomplete="off">'+
        '<div><button class="cta" type="submit">Send Message</button></div></form>'+
        '<div class="dad-ok" id="dadPC2Ok">Thank you! Your message was received. We will reply shortly.</div>');
      var tm=location.hash.match(/topic=([^&]+)/);
      if(tm){
        var tv=decodeURIComponent(tm[1]);
        var sel=document.getElementById('dadPC2Topic');
        if(sel){for(var i=0;i<sel.options.length;i++){if(sel.options[i].text===tv){sel.selectedIndex=i;break;}}}
      }
    }
  }
  function loadHeader(){
    if(document.getElementById('dad-mount-hero')) return;
    var host=document.createElement('div'); host.id='dad-mount-hero';
    if(document.body.firstChild) document.body.insertBefore(host,document.body.firstChild); else document.body.appendChild(host);
    var URL='https://raw.githubusercontent.com/HHS604/dad-site/main/hero.html?t='+Date.now()+'-'+Math.floor(Math.random()*1e6);
    fetch(URL,{cache:'no-cache'}).then(function(r){return r.text()}).then(function(t){
      var tpl=document.createElement('template'); tpl.innerHTML=t; host.appendChild(tpl.content);
      Array.prototype.forEach.call(host.querySelectorAll('script'),function(s){var x=document.createElement('script');x.textContent=s.textContent;s.parentNode.replaceChild(x,s);});
      setTimeout(function(){banner();fixNav();burgerMenu();syncSubCart();},60);
    })['catch'](function(){});
    setInterval(function(){if(host.parentNode!==document.body||document.body.firstChild!==host){try{document.body.insertBefore(host,document.body.firstChild);}catch(e){}}syncSubCart();},2000);
  }
  ready(function(){
    document.body.classList.add('dad-sub');
    style(); installFallbacks(); modals(); footer(); pages(); loadHeader();
    if(isCart){revBanner();var hk2=0;var hki2=setInterval(function(){revBanner();if(++hk2>15)clearInterval(hki2);},700);}
  });
})();
