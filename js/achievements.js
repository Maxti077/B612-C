window.B612 = window.B612 || {};
(function(ns){
    'use strict';
    const T=ns.TEXTS.wonders, e=ns.escapeText, KEY='b612_wonders_v1';
    const ids=['rose','baobab','hat','fox','volcano','chair','wish','prince'];
    const icons={rose:'❀',baobab:'♧',hat:'◒',fox:'♡',volcano:'♨',chair:'☀',wish:'✦',prince:'♛'};
    let saved={}; try { saved=JSON.parse(localStorage.getItem(KEY))||{}; } catch {}
    const state={found:ids.filter(id=>Array.isArray(saved.found)&&saved.found.includes(id)), sprouts:[1,2,3].filter(i=>Array.isArray(saved.sprouts)&&saved.sprouts.includes(i)), volcanoes:[1,2,3].filter(i=>Array.isArray(saved.volcanoes)&&saved.volcanoes.includes(i)), fox:Math.max(0,Math.min(5,Math.floor(Number(saved.fox)||0))), chair:Math.max(0,Math.min(3,Math.floor(Number(saved.chair)||0)))};
    const svg=document.querySelector('.asteroid-svg'), screen=document.getElementById('planetarium-screen'), star=document.getElementById('wonder-shooting-star');
    const dialogue=document.getElementById('fox-dialogue');
    const progress=()=>T.progress.replace('{count}',state.found.length).replace('{total}',ids.length);
    function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(err){console.warn('[B612] Meraviglie:',err);}}
    function say(text){dialogue.textContent=text;}
    function updateBadge(){document.getElementById('wonders-count').textContent=state.found.length+'/'+ids.length;}
    let queue=[], showing=false;
    function nextToast(){
        if(showing||!queue.length)return;
        showing=true; const item=queue.shift(), el=document.createElement('div'); el.id='wonder-toast'; el.setAttribute('role','status');
        el.innerHTML=`<div class="wonder-icon">${icons[item.id]}</div><div><small>${e(T.unlocked)}</small><strong>${e(T.items[item.id].name)}</strong><small>${e(item.progress)}</small></div>`;
        document.body.append(el); ns.playChime(783.99,.35); setTimeout(()=>{el.remove();showing=false;nextToast();},3000);
    }
    function unlock(id){
        if(state.found.includes(id))return;
        state.found.push(id);persist();updateBadge();queue.push({id,progress:progress()});nextToast();
        if(id!=='prince'&&ids.slice(0,-1).every(x=>state.found.includes(x)))unlock('prince');
        if(document.querySelector('#modal-overlay.open .wonders-modal:not(.wonder-hat-modal)'))openBook();
    }
    function openBook(){
        const complete=state.found.includes('prince');
        ns.openModal(`<section class="wonders-modal"><header class="modal-header"><h2 class="modal-title">${e(T.title)}</h2><button class="close-btn" type="button" aria-label="${e(T.close)}" onclick="window.B612.closeModal()">✕</button></header>
        <div class="wonders-intro"><span class="wonders-eyebrow">${e(T.eyebrow)}</span><p>${e(T.intro)}</p><strong>${e(progress())}</strong><div class="wonders-track" role="progressbar" aria-label="${e(T.progress.replace('{count}',state.found.length).replace('{total}',ids.length))}" aria-valuemin="0" aria-valuemax="${ids.length}" aria-valuenow="${state.found.length}"><span style="width:${100*state.found.length/ids.length}%"></span></div></div>
        ${ids.map(id=>{const found=state.found.includes(id), item=T.items[id];return `<article class="wonder-entry ${found?'found':''}"><div class="wonder-icon" aria-hidden="true">${found?icons[id]:'✧'}</div><div><h3>${e(found?item.name:T.locked)}</h3><p>${e(found?item.description:item.hint)}</p></div></article>`;}).join('')}
        ${complete?`<div class="wonder-reward"><svg viewBox="0 0 180 100" width="145" aria-hidden="true"><circle cx="90" cy="61" r="29" fill="#b58d57"/><path d="M59 58Q90 39 121 58" fill="none" stroke="#ffe2a0"/><path d="M90 28l-13-15 9 4 4-10 5 10 9-4-10 15Z" fill="#f3c669"/><path d="M25 25v12m-6-6h12m118 0v12m-6-6h12" stroke="#f3c669" stroke-width="2"/><path d="M80 50v-9m0 4l-5-3" stroke="#739c61" stroke-width="2"/><circle cx="80" cy="39" r="3" fill="#e98d9d"/></svg><h3>${e(T.completeTitle)}</h3><p>${e(T.completeText)}</p></div>`:''}
        <button class="btn-primary" onclick="window.B612.closeModal()">${e(T.continue)}</button></section>`);
    }
    document.getElementById('btn-wonders').addEventListener('click',openBook);
    document.getElementById('btn-sky-wonders').addEventListener('click',openBook);
    function pulse(el){el.classList.remove('wonder-pulse'); void el.getBoundingClientRect();el.classList.add('wonder-pulse');}
    function drawChair(el){el.setAttribute('transform',`rotate(${[-87,68,178,250][state.chair]} 210 228)`);}
    function sunset(el){
        el.querySelector('.wonder-sunset')?.remove();
        const sun=document.createElementNS('http://www.w3.org/2000/svg','g');sun.setAttribute('class','wonder-sunset');
        sun.innerHTML='<circle cx="239" cy="93" r="14" fill="#ffb36b" opacity=".15"/><circle cx="239" cy="93" r="7" fill="#ffbc78"/>';
        el.append(sun);setTimeout(()=>sun.remove(),1600);
    }
    function restore(){
        updateBadge();
        svg.querySelectorAll('[data-wonder]').forEach(el=>{const id=el.dataset.wonder, [kind,n]=id.split('-');
            if(kind==='baobab'&&state.sprouts.includes(+n)){el.classList.add('wonder-removed');el.setAttribute('tabindex','-1');el.setAttribute('aria-hidden','true');}
            if(kind==='volcano'&&state.volcanoes.includes(+n))el.classList.add('wonder-clean');
            if(id==='chair')drawChair(el);
        });
    }
    function showHat(revealed=false){
        ns.openModal(`<section class="wonders-modal wonder-hat-modal"><header class="modal-header"><h2 class="modal-title">${e(T.hatTitle)}</h2><button class="close-btn" aria-label="${e(T.close)}" onclick="window.B612.closeModal()">✕</button></header><svg class="wonder-hat-art" viewBox="0 0 280 140" aria-hidden="true"><path d="M15 99Q55 92 75 54Q110 4 165 51Q194 92 265 99Q150 126 15 99Z" fill="${revealed?'none':'#ae8764'}" stroke="#796044" stroke-width="2"/>${revealed?'<g fill="#a49b92" stroke="#796f69" stroke-width="2"><ellipse cx="127" cy="71" rx="45" ry="29"/><circle cx="166" cy="64" r="23"/><ellipse cx="151" cy="65" rx="15" ry="19"/><path d="M184 66Q191 94 209 82L214 88Q188 110 175 78Z"/><rect x="99" y="89" width="13" height="19" rx="4"/><rect x="138" y="89" width="13" height="19" rx="4"/><circle cx="176" cy="57" r="2" fill="#322a24"/></g>':''}</svg><p class="wonders-intro">${e(revealed?T.hatResult:T.hatIntro)}</p><button class="btn-primary" id="wonder-hat-action">${e(revealed?T.continue:T.hatReveal)}</button></section>`,true);
        document.getElementById('wonder-hat-action').onclick=()=>{if(revealed)ns.closeModal();else{showHat(true);unlock('hat');}};
    }
    function interact(el){
        const id=el.dataset.wonder, [kind,n]=id.split('-');
        if(kind==='baobab'){
            if(state.sprouts.includes(+n))return;state.sprouts.push(+n);persist();restore();say(T.baobabTalk);if(state.sprouts.length===3)unlock('baobab');
        }else if(kind==='volcano'){
            pulse(el);say(T.volcanoTalk);if(!state.volcanoes.includes(+n)){state.volcanoes.push(+n);persist();restore();}if(state.volcanoes.length===3)unlock('volcano');
        }else if(id==='rose'){pulse(el);say(T.roseTalk);unlock('rose');}
        else if(id==='fox'){pulse(el);if(state.fox<5){state.fox++;persist();say(T.foxTalk[state.fox-1]);}else say(T.foxTalk[Math.floor(Math.random()*T.foxTalk.length)]);if(state.fox===5)unlock('fox');}
        else if(id==='hat'){showHat(state.found.includes('hat'));}
        else if(id==='chair'){if(state.chair<3){state.chair++;persist();}drawChair(el);pulse(el);sunset(el);say(state.chair===3?T.chairEnd:T.chairTalk);if(state.chair===3)unlock('chair');}
    }
    document.querySelectorAll('[data-wonder]').forEach(el=>{
        el.setAttribute('aria-label',T.objects[el.dataset.wonder.split('-')[0]]);
        el.addEventListener('click',()=>interact(el));el.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();interact(el);}});
    });
    // La stella cadente continua a comparire anche dopo la scoperta.
    let flightTimer=null, finishTimer=null;
    function stopFlight(){clearTimeout(flightTimer);clearTimeout(finishTimer);flightTimer=finishTimer=null;star.hidden=true;star.classList.remove('flying');}
    function schedule(delay){clearTimeout(flightTimer);flightTimer=setTimeout(fly,delay);}
    function fly(){
        if(!screen.classList.contains('active'))return;
        if(document.getElementById('modal-overlay').classList.contains('open')||document.hidden){schedule(2000);return;}
        star.hidden=false;star.classList.remove('flying');void star.offsetWidth;star.classList.add('flying');
        finishTimer=setTimeout(()=>{star.hidden=true;star.classList.remove('flying');schedule(9000+Math.random()*8000);},matchMedia('(prefers-reduced-motion: reduce)').matches?9200:5200);
    }
    star.addEventListener('click',()=>{if(star.hidden)return;stopFlight();unlock('wish');schedule(12000);});
    let active=false;
    new MutationObserver(()=>{const now=screen.classList.contains('active');if(now===active)return;active=now;stopFlight();if(active)schedule(3500);}).observe(screen,{attributes:true,attributeFilter:['class']});
    restore();
    if(ids.slice(0,-1).every(id=>state.found.includes(id))&&!state.found.includes('prince'))unlock('prince');
})(window.B612);
