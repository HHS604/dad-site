/* DAD subpage enhancer (cart / checkout / thank-you / contact-us / product details).
   Loaded site-wide from each page's Footer Tracking code. Valid standalone JS (no HTML tags). */
(function(){
  if(window.__dadSub) return; window.__dadSub=1;
  function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn);}
  var P=(location.pathname||'/').replace(/\/+$/,'')||'/';
  var isCart=/\/cart$/i.test(P), isCheckout=/\/checkout$/i.test(P), isThanks=/thank/i.test(P),
      isContact=/contact/i.test(P), isProduct=/\/product/i.test(P);
  if(!(isCart||isCheckout||isThanks||isContact||isProduct)) return;
  window.__dadNoFilter=1;

  var CSS=':root{--d-navy:#09153E;--d-blue:#143299;--d-blue2:#1E44C8;--d-gold:#FBC815;--d-gold-h:#FFD646;--d-bg:#F8FAFC;--d-ink:#0F172A;--d-mut:#475569;--d-line:#E2E8F0;--d-fh:"Plus Jakarta Sans",Inter,system-ui,-apple-system,sans-serif;--d-fb:Inter,system-ui,-apple-system,sans-serif}'+
  'html,body{background:var(--d-bg)!important;font-family:var(--d-fb)!important;color:var(--d-ink)}'+
  'body.dad-sub #section-pbRFnNx2ez,body.dad-sub #section-rXHjMJysW,body.dad-sub #section-XaYU6EW7oT,body.dad-sub #section-230yKN4SEl{display:none!important}'+
  'body.dad-sub #dad-mount-hero .dad-hero,body.dad-sub #dad-mount-hero .dad-sec-h{display:none!important}'+
  '.dad-ban{background:linear-gradient(135deg,var(--d-blue) 0%,var(--d-blue2) 100%);color:#fff;text-align:center;padding:34px 20px 32px}'+
  '.dad-ban .eyebrow{display:inline-flex;align-items:center;gap:8px;background:var(--d-gold);color:var(--d-navy);font-family:var(--d-fh);font-weight:800;font-size:12px;letter-spacing:.06em;text-transform:uppercase;border-radius:999px;padding:6px 14px;margin-bottom:12px}'+
  '.dad-ban h1{font-family:var(--d-fh);font-weight:800;font-size:clamp(26px,3.4vw,40px);margin:0;letter-spacing:-.02em}'+
  '.dad-ban p{max-width:720px;margin:10px auto 0;color:rgba(255,255,255,.85);font-size:16px;line-height:1.6}'+
  '.dad-card{max-width:1100px;margin:26px auto;background:#fff;border:1px solid var(--d-line);border-radius:16px;padding:24px 26px;box-shadow:0 6px 24px rgba(9,21,62,.06);font-family:var(--d-fb)}'+
  '.dad-card h2{font-family:var(--d-fh);font-weight:800;font-size:21px;color:var(--d-navy);margin:0 0 8px;letter-spacing:-.01em}'+
  '.dad-card p{color:var(--d-mut);font-size:15px;line-height:1.65;margin:0 0 8px}'+
  '.dad-card ol{margin:10px 0 0;padding-left:22px;color:var(--d-ink);font-size:15px;line-height:1.7}'+
  '.dad-card ol b{color:var(--d-navy)}'+
  '.dad-card .et{display:inline-flex;align-items:center;gap:8px;background:#EAF0FF;color:var(--d-blue);border:1px solid #CBD8FF;border-radius:10px;padding:8px 12px;font-weight:700;font-size:15px;margin:6px 0;word-break:break-all}'+
  '.dad-card .cta,.dad-btn{display:inline-flex;align-items:center;gap:8px;background:var(--d-gold);color:var(--d-navy)!important;border:0;border-radius:10px;padding:11px 18px;font-family:var(--d-fh);font-weight:800;font-size:14px;cursor:pointer;text-decoration:none!important;margin-top:8px}'+
  '.dad-card .cta:hover,.dad-btn:hover{background:var(--d-gold-h)}'+
  '.dad-locs{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:12px}'+
  '.dad-loc{border:1px solid var(--d-line);border-radius:12px;padding:14px 16px;background:#FBFCFE}'+
  '.dad-loc h3{font-family:var(--d-fh);font-size:16px;font-weight:800;color:var(--d-navy);margin:0 0 4px}'+
  '.dad-loc p{font-size:14px;margin:0 0 8px}'+
  '.dad-loc a{color:var(--d-blue);font-weight:700;font-size:13.5px}'+
  '.dad-form{display:grid;gap:12px;max-width:640px}'+
  '.dad-form label{font-family:var(--d-fh);font-weight:700;font-size:13.5px;color:var(--d-navy);display:grid;gap:6px}'+
  '.dad-form input,.dad-form select,.dad-form textarea{border:1px solid #CBD5E1;border-radius:10px;padding:11px 13px;font:inherit;font-size:15px;background:#fff;color:var(--d-ink)}'+
  '.dad-ok{display:none;background:#E8FBF0;border:1px solid #9FE6BE;color:#11623A;border-radius:12px;padding:14px 16px;font-weight:600;margin-top:10px}'+
  'body.dad-sub section[id^="section-"] h1,body.dad-sub section[id^="section-"] h2,body.dad-sub section[id^="section-"] h3{font-family:var(--d-fh)!important;color:var(--d-navy)!important}'+
  'body.dad-sub section[id^="section-"] button{font-family:var(--d-fh)!important;font-weight:800!important;border-radius:10px!important;background:var(--d-gold)!important;color:var(--d-navy)!important;border:0!important}'+
  'body.dad-sub section[id^="section-"] input,body.dad-sub section[id^="section-"] select,body.dad-sub section[id^="section-"] textarea{border-radius:10px!important;border:1px solid #CBD5E1!important;font-family:var(--d-fb)!important}'+
  '.dad-sfoot{background:var(--d-navy);color:#fff;padding:40px 24px 30px;margin-top:40px;font-family:var(--d-fb)}'+
  '.dad-sfoot-in{max-width:1240px;margin:0 auto;display:flex;flex-wrap:wrap;gap:24px;justify-content:space-between;align-items:flex-start}'+
  '.dad-sfoot img{height:52px;width:auto;display:block;margin-bottom:10px}'+
  '.dad-sfoot p{color:rgba(255,255,255,.75);font-size:14px;line-height:1.6;margin:0;max-width:420px}'+
  '.dad-sfoot .links{display:flex;flex-wrap:wrap;gap:18px}'+
  '.dad-sfoot a,.dad-sfoot button.dad-lnk{color:rgba(255,255,255,.85);background:none;border:0;font:inherit;font-size:14px;cursor:pointer;text-decoration:none}'+
  '.dad-sfoot a:hover,.dad-sfoot button.dad-lnk:hover{color:var(--d-gold)}'+
  '.dad-sfoot .bar{max-width:1240px;margin:24px auto 0;padding-top:16px;border-top:1px solid rgba(255,255,255,.12);color:rgba(255,255,255,.55);font-size:13px}'+
  '.dad-mod2{position:fixed;inset:0;background:rgba(9,21,62,.6);display:none;align-items:center;justify-content:center;z-index:99999;padding:20px}'+
  '.dad-mod2.open{display:flex}'+
  '.dad-mod2-box{background:#fff;border-radius:18px;max-width:860px;width:100%;max-height:88vh;overflow:auto;padding:26px;position:relative;font-family:var(--d-fb)}'+
  '.dad-mod2-box h2{font-family:var(--d-fh);color:var(--d-navy);margin:0 0 6px;font-size:24px}'+
  '.dad-mod2-box .x{position:absolute;top:14px;right:14px;background:#F1F5F9;border:0;border-radius:9px;width:36px;height:36px;font-size:18px;cursor:pointer;color:var(--d-navy)}'+
  '@media(max-width:640px){.dad-card{margin:16px 12px;padding:18px}.dad-ban{padding:26px 16px}}';
  CSS+='body.dad-sub #col-2n6aAHbWPT{display:none!important}';

  var T=isCart?['Your Cart','Review your items, then continue to checkout. Pickup is free by appointment; delivery is extra.']
    :isCheckout?['Secure Checkout','Online payment or Interac e-Transfer. We confirm pickup or delivery by email after your order.']
    :isThanks?['Order Received','Thank you for shopping with Deals and Delivery!']
    :isContact?['Contact Us','Questions about an item, delivery, or donations? Send us a message and we will reply by email.']
    :['Item Details','Pickup and delivery details are shown below the listing.'];

  var RCSS='.dad-rev{max-width:1200px;margin:26px auto 8px;background:var(--d-navy);color:#fff;border-radius:16px;overflow:hidden;padding:16px 0 16px;position:relative}'+
    '.dad-rev .rh{text-align:center;font:700 13px/1 var(--d-fh);letter-spacing:.12em;text-transform:uppercase;color:var(--d-gold);margin-bottom:12px}'+
    '.dad-rev .tr{display:flex;gap:14px;width:max-content;padding:0 7px;animation:dadRev 70s linear infinite}'+
    '.dad-rev:hover .tr,.dad-rvw .tr:hover{animation-play-state:paused}'+
    '.dad-rv{flex:0 0 auto;width:250px;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer;position:relative}'+
    '.dad-rv img{display:block;width:100%!important;height:230px!important;max-height:none!important;object-fit:contain!important;object-position:top center!important;background:#fff!important;margin:0!important;border-radius:0!important}'+
    '.dad-rv:after{content:"Facebook review";position:absolute;right:8px;top:8px;background:var(--d-gold);color:var(--d-navy);font:700 10px/1 var(--d-fh);padding:5px 7px;border-radius:20px;letter-spacing:.05em;text-transform:uppercase}'+
    '.dad-rev .more{display:flex;justify-content:center;margin-top:14px}'+
    '.dad-cta2{background:var(--d-gold);color:var(--d-navy);border:0;border-radius:999px;padding:11px 22px;font:700 15px var(--d-fh);cursor:pointer}.dad-cta2:hover{background:var(--d-gold-h)}'+
    '.dad-rvw{position:fixed;inset:0;z-index:2147483000;background:var(--d-navy);overflow:auto;padding:18px 0 40px;display:none}'+
    '.dad-rvw.on{display:block}body.dad-lock{overflow:hidden}'+
    '.dad-rvw .hd{display:flex;align-items:center;justify-content:space-between;max-width:1200px;margin:0 auto 6px;padding:0 16px;color:#fff}'+
    '.dad-rvw .hd h2{margin:0;font:800 26px var(--d-fh);color:#fff}.dad-rvw .hd h2 span{color:var(--d-gold)}'+
    '.dad-rvw .hd button{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:9px 16px;font:700 14px var(--d-fh);cursor:pointer}'+
    '.dad-rvw .sb{max-width:1200px;margin:0 auto 18px;padding:0 16px;color:#CBD5E1;font:400 15px var(--d-fb)}'+
    '.dad-rvw .tr{display:flex;gap:14px;width:max-content;padding:10px 7px;animation:dadRev 90s linear infinite}'+
    '.dad-rvw .tr.rev{animation-direction:reverse}.dad-rvw .dad-rv{width:300px}.dad-rvw .dad-rv img{height:auto;max-height:none;object-fit:unset}'+
    '@keyframes dadRev{to{transform:translateX(-50%)}}@media(prefers-reduced-motion:reduce){.tr{animation:none!important}}';
  function style(){if(document.getElementById('dadSubCss'))return;var s=document.createElement('style');s.id='dadSubCss';s.textContent=CSS+RCSS;(document.head||document.documentElement).appendChild(s);}
  /* STORE REVIEWS: real Facebook screenshots from the Kev Deals account (reviews/r01..r23.jpg in the GitHub repo). */
  var RIMG=[];for(var ri=1;ri<=23;ri++) RIMG.push('https://raw.githubusercontent.com/HHS604/dad-site/main/reviews/r'+(ri<10?'0':'')+ri+'.jpg');
  function revCard(i){return '<div class="dad-rv" onclick="window.open(\''+RIMG[i]+'\',\'_blank\')"><img loading="lazy" src="'+RIMG[i]+'" alt="Facebook review"></div>';}
  function row(cls){var h='';for(var i=0;i<RIMG.length;i++) h+=revCard(i);return '<div class="tr'+(cls||'')+'">'+h+h+'</div>';}
  window.dadRevsOpen=function(e){if(e)e.preventDefault();var m=document.getElementById('dadRevAll');if(!m)return false;
    m.classList.add('on');document.body.classList.add('dad-lock');if(history.replaceState)history.replaceState(null,'','#reviews');return false;};
  window.dadRevsClose=function(){var m=document.getElementById('dadRevAll');if(m){m.classList.remove('on');document.body.classList.remove('dad-lock');}if(history.replaceState)history.replaceState(null,'',location.pathname+location.search);};
  function revBanner(){
    if(document.getElementById('dadRevs'))return;
    var d=document.createElement('div');d.id='dadRevs';d.className='dad-rev';
    d.innerHTML='<div class="rh">&#9733; '+RIMG.length+' five-star reviews on Facebook</div>'+row()+'<div class="more"><button type="button" class="dad-cta2" onclick="dadRevsOpen(event)">See all '+RIMG.length+' reviews &rarr;</button></div>';
    var rel=null,ss=document.querySelectorAll('section');
    for(var j=0;j<ss.length;j++){if(/You may also like/i.test(ss[j].innerText||'')&&ss[j].id!=='section-XaYU6EW7oT'){rel=ss[j];break;}}
    var ft=document.getElementById('section-XaYU6EW7oT');
    document.body.appendChild(d);
    if(!document.getElementById('dadRevAll')){
      var m=document.createElement('div');m.id='dadRevAll';m.className='dad-rvw';
      m.innerHTML='<div class="hd"><h2>Buyer reviews <span>&#9733;</span></h2><button type="button" onclick="dadRevsClose()">&#10005; Close</button></div>'+
        '<div class="sb">'+RIMG.length+' verified Facebook reviews from Kev Deals. Click any review to open it full size. Serving Richmond and the Lower Mainland.</div>'+
        row()+row(' rev')+'<div class="more" style="text-align:center;margin-top:24px"><button type="button" class="dad-cta2" onclick="dadRevsClose()">Back to shopping</button></div>';
      document.body.appendChild(m);
      if(/reviews/.test(location.hash)) window.dadRevsOpen();
    }
  }
  document.addEventListener('keydown',function(e){if(e.key==='Escape')window.dadRevsClose&&window.dadRevsClose();});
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
  function modals(){
    if(document.getElementById('dadLocMod2')) return;
    var m=document.createElement('div'); m.className='dad-mod2'; m.id='dadLocMod2';
    m.innerHTML='<div class="dad-mod2-box"><button class="x" type="button" onclick="dadCloseLocations()" aria-label="Close">&times;</button>'+
      '<h2>Pickup &amp; Delivery</h2>'+
      '<p style="color:#475569;line-height:1.6;margin:0 0 6px">We keep costs low by running online from multiple storage locations instead of an expensive storefront. Each listing shows its own pickup location.</p>'+
      '<div class="dad-locs">'+
      '<div class="dad-loc"><h3>Pickup 1 &middot; North East Richmond</h3><p>1231 Burdette St, Richmond, BC. By appointment only.</p><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=1231+Burdette+St+Richmond+BC">Open in Google Maps &rarr;</a></div>'+
      '<div class="dad-loc"><h3>Pickup 2 &middot; Rover Rd</h3><p>16020 Rover Rd, Richmond, BC. By appointment only.</p><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=16020+Rover+Rd+Richmond+BC">Open in Google Maps &rarr;</a></div>'+
      '<div class="dad-loc"><h3>Transit riders</h3><p>Small, easy-to-carry items can be met at Bridgeport SkyTrain Station at no extra charge.</p></div>'+
      '<div class="dad-loc"><h3>Delivery</h3><p>Available across the Lower Mainland. Delivery is extra and quoted after your order.</p></div>'+
      '</div></div>';
    m.addEventListener('click',function(e){if(e.target===m)dadCloseLocations();});
    document.body.appendChild(m);
  }
  function installFallbacks(){
    if(!window.dadCart) window.dadCart=function(){location.href='/cart';};
    if(!window.dadLocations) window.dadLocations=function(){modals();document.getElementById('dadLocMod2').classList.add('open');};
    if(!window.dadCloseLocations) window.dadCloseLocations=function(){var m=document.getElementById('dadLocMod2');if(m)m.classList.remove('open');};
    if(!window.dadContact) window.dadContact=function(){location.href='/contact-us';};
  }
  function fixNav(){
    document.querySelectorAll('#dad-mount-hero .dad-nav a,#dad-mount-hero .dad-dd-m a').forEach(function(a){
      var h=a.getAttribute('href')||'';
      if(h.indexOf('#')===0) a.setAttribute('href','/products-list'+h);
    });
  }
  function burgerMenu(){
    var box=document.getElementById('dadBurgBody'); if(!box || box.getAttribute('data-built')) return; box.setAttribute('data-built','1');
    function link(f,label,count){return '<button type="button" class="dad-tg" data-tf="'+f+'" style="width:100%;justify-content:space-between">'+label+' <em>'+(count||'')+'</em></button>';}
    box.innerHTML='<a href="/products-list" class="dad-burg-all" style="text-decoration:none">All Deals <span>&rarr;</span></a>'+
      '<a href="/products-list#free" class="dad-tg" style="width:100%;justify-content:center;margin-bottom:4px;background:#DCFCE7;color:#14532D;border-color:#86EFAC;font-weight:800;text-decoration:none">Free Giveaways</a>'+
      '<div class="dad-burg-lbl">Browse by tag</div><div id="dadBurgTags"><div style="color:rgba(255,255,255,.7);font-size:14px;padding:12px 6px">Loading tags\u2026</div></div>';
    box.addEventListener('click',function(ev){
      var g=ev.target.closest?ev.target.closest('.dad-bg-h'):null;
      if(g){ g.parentNode.classList.toggle('open'); return; }
      var b=ev.target.closest?ev.target.closest('[data-tf]'):null; if(!b) return;
      location.href='/products-list#'+b.getAttribute('data-tf');
    });
    fetch('https://raw.githubusercontent.com/HHS604/dad-site/main/tags.json?b='+Math.floor(Date.now()/300000)).then(function(r){return r.json();}).then(function(d){
      var h='';
      d.groups.forEach(function(g){
        h+='<div class="dad-bg"><button type="button" class="dad-bg-h">'+g.name.replace(/&/g,'&amp;')+'<i>+</i></button><div class="dad-bg-t">'+
           g.tags.map(function(t){return '<button type="button" class="dad-tg" data-tf="tag:'+t[0]+'">'+t[1].replace(/&/g,'&amp;').replace(/</g,'&lt;')+' <em>'+t[2]+'</em></button>';}).join('')+'</div></div>';
      });
      var el=document.getElementById('dadBurgTags'); if(el) el.innerHTML=h;
    })['catch'](function(){ var el=document.getElementById('dadBurgTags'); if(el) el.innerHTML='<div style="color:rgba(255,255,255,.7);font-size:14px;padding:12px 6px">Tags are unavailable right now.</div>'; });
  }
  function footer(){
    if(document.getElementById('dadSFoot')) return;
    var f=document.createElement('div'); f.className='dad-sfoot'; f.id='dadSFoot';
    f.innerHTML='<div class="dad-sfoot-in"><div><img src="https://files.catbox.moe/f9gnuv.png" alt="Deals and Delivery"><p>Your online deals store for quality secondhand furniture, household finds and treasures. Serving Metro Vancouver and the Lower Mainland.</p></div>'+
      '<div class="links"><a href="/products-list">Shop All Deals</a><button class="dad-lnk" type="button" onclick="dadLocations()">Pickup &amp; Delivery</button><button class="dad-lnk" type="button" onclick="dadContact()">Contact Us</button><a href="/privacy-policy">Privacy Policy</a></div></div>'+
      '<div class="bar">&copy; '+new Date().getFullYear()+' Deals and Delivery &ndash; Serving the Lower Mainland</div>';
    document.body.appendChild(f);
  }
  function card(html,sel,before){
    var c=document.createElement('div'); c.className='dad-card'; c.innerHTML=html;
    var t=sel?document.querySelector(sel):null;
    if(t&&before) t.parentNode.insertBefore(c,t); else document.body.appendChild(c);
    return c;
  }
  var locHtml='<div class="dad-locs"><div class="dad-loc"><h3>Pickup 1 &middot; Richmond</h3><p>1231 Burdette St. By appointment.</p><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=1231+Burdette+St+Richmond+BC">Google Maps &rarr;</a></div>'+
    '<div class="dad-loc"><h3>Pickup 2 &middot; Rover Rd</h3><p>16020 Rover Rd. By appointment.</p><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=16020+Rover+Rd+Richmond+BC">Google Maps &rarr;</a></div>'+
    '<div class="dad-loc"><h3>Bridgeport Station</h3><p>Free meetup for small items.</p></div>'+
    '<div class="dad-loc"><h3>Delivery</h3><p>Lower Mainland wide. Extra cost, quoted after order.</p></div></div>';

  window.dadSendPageContact=function(ev){
    if(ev) ev.preventDefault();
    var f=document.getElementById('dadCForm2'); if(f&&f.website_url&&f.website_url.value) return false;
    var d={form:'contact',topic:document.getElementById('dadPC2Topic').value,name:document.getElementById('dadPC2Name').value.trim(),email:document.getElementById('dadPC2Email').value.trim(),message:document.getElementById('dadPC2Msg').value.trim(),source:location.href};
    fetch('https://script.google.com/macros/s/AKfycbyMe0VjtzKgLm6WdtiagdPnFygp0E9c8tY0bLv69syEpiyIu-IpgjrM7q74BNltPFfc/exec',{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)})['catch'](function(){});
    if(f) f.style.display='none'; document.getElementById('dadPC2Ok').style.display='block';
    return false;
  };

  function pages(){
    if(isCart){
      card('<h2>How pickup &amp; payment work</h2><p>Pickup is free by appointment; delivery is available across the Lower Mainland at an extra cost. Prefer Interac e-Transfer? Email us your order and we will confirm the total and pickup details.</p><button class="cta" type="button" onclick="dadLocations()">See pickup locations</button>');
    }
    if(isCheckout){
      var html='<h2>Payment, pickup &amp; delivery</h2><ol><li><b>Pay by card</b> in the secure form below, or by <b>Interac e-Transfer</b> to <span class="et">info@dealsanddelivery.ca</span> with your order number in the message.</li><li><b>We email you within 24 hours</b> to confirm an appointment for pickup, or a delivery time and quote.</li><li><b>Delivery is extra.</b> Pickup is free by appointment at the location shown on each listing.</li></ol><button class="cta" type="button" onclick="dadLocations()">Pickup &amp; delivery details</button>';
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
      card('<h2>What happens next</h2><ol><li>We review your order and email a confirmation with pickup or delivery details.</li><li>Paying by Interac e-Transfer? Send it to <span class="et">info@dealsanddelivery.ca</span> with your order number in the message.</li><li>Delivery is extra and quoted before we schedule. <button class="dad-lnk" style="color:var(--d-blue);font-weight:700;background:none;border:0;cursor:pointer;padding:0" type="button" onclick="dadLocations()">Pickup locations</button></li></ol>');
    }
    if(isProduct){
      setTimeout(function(){
        if(document.querySelector('.dad-prodnote')) return;
        var c=card('<h2>Pickup &amp; Delivery</h2><p>Pickup location for this item is listed above. Pickup is free by appointment; transit riders can meet us at Bridgeport Station for small items. Delivery is available across the Lower Mainland at an extra cost.</p>'+locHtml);
        c.classList.add('dad-prodnote');
        var s=document.querySelector('section[id^="section-"]'); if(s) s.appendChild(c);
        revBanner();
      },1000);
      var hk=0; hk=setInterval(function(){hideProdRevs();revBanner();if(++hk>20)clearInterval(hk);},600);
    }
    if(isContact){
      card('<h2>Send us a message</h2><p>We usually reply within one business day. We do not publish a plain email address to protect our inbox from spam &mdash; this form reaches us directly.</p>'+
        '<form class="dad-form" id="dadCForm2" onsubmit="return dadSendPageContact(event)">'+
        '<label>Topic<select id="dadPC2Topic"><option>General Inquiry</option><option>Delivery Quote</option><option>Pickup Question</option><option>Donations</option><option>Community Deal Submission</option><option>Report a Problem</option></select></label>'+
        '<label>Your name<input id="dadPC2Name" required autocomplete="name"></label>'+
        '<label>Email<input id="dadPC2Email" type="email" required autocomplete="email"></label>'+
        '<label>Message<textarea id="dadPC2Msg" rows="5" required></textarea></label>'+
        '<input type="text" name="website_url" style="display:none" tabindex="-1" autocomplete="off">'+
        '<div><button class="cta" type="submit">Send Message</button></div></form>'+
        '<div class="dad-ok" id="dadPC2Ok">Thank you! Your message was received. We will reply by email within one business day.</div>');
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
      setTimeout(function(){banner();fixNav();burgerMenu();},50);
    })['catch'](function(){});
    setInterval(function(){if(host.parentNode!==document.body||document.body.firstChild!==host){try{document.body.insertBefore(host,document.body.firstChild);}catch(e){}}},2000);
  }
  ready(function(){
    document.body.classList.add('dad-sub');
    style(); installFallbacks(); modals(); pages(); footer(); loadHeader();
    if(isCart){revBanner();var hk2=0;hk2=setInterval(function(){revBanner();if(++hk2>15)clearInterval(hk2);},700);}
  });
})();
