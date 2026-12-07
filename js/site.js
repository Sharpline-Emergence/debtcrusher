/* DebtCrusher.ca — shared script */
(function(){
  var t=document.querySelector('.nav-toggle'),n=document.querySelector('.main-nav');
  if(t&&n)t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o);});
  document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear();});
})();
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

/* ---------- Option cards ---------- */
(function(){
  var grid=document.getElementById('offerGrid');
  if(!grid||!window.OFFERS)return;
  var LABELS={'consolidation':'Consolidation','fair-credit':'Fair or poor credit','counselling':'Credit counselling','car-loan':'Car loans'};
  function card(o){
    var has=o.url&&o.url.trim()!=='';
    var fine=o.affiliate?'Opens '+esc(o.name)+"'s site · affiliate link":'Opens in a new tab · not an affiliate link';
    var btn=has
      ?'<a class="btn" href="'+esc(o.url)+'" target="_blank" rel="'+(o.affiliate?'sponsored noopener':'noopener')+'">'+esc(o.cta||'Learn more')+' →</a><p class="fine">'+fine+'</p>'
      :'<span class="btn" aria-disabled="true">Coming soon</span>';
    return '<article class="lender'+(o.placeholder?' placeholder':'')+'">'+
      '<div class="lender-top"><h3>'+esc(o.name)+'</h3><span class="type">'+esc(o.type)+'</span></div>'+
      '<div class="tags">'+(o.bestFor||[]).map(function(b){return '<span class="tag">'+esc(LABELS[b]||b)+'</span>';}).join('')+'</div>'+
      '<ul>'+(o.highlights||[]).map(function(h){return '<li>'+esc(h)+'</li>';}).join('')+'</ul>'+
      (o.note?'<p class="note">“'+esc(o.note)+'”</p>':'')+btn+'</article>';
  }
  function render(f){
    // Placeholder cards with no link yet stay in offers.js but aren't shown on the live page
    var list=window.OFFERS.filter(function(o){return !(o.placeholder&&!(o.url&&o.url.trim()));}).filter(function(o){return f==='all'||(o.bestFor||[]).indexOf(f)>-1;});
    grid.innerHTML=list.length?list.map(card).join(''):'<p>Nothing listed for this yet.</p>';
  }
  document.querySelectorAll('.chip').forEach(function(c){
    c.addEventListener('click',function(){
      document.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed','false');});
      c.setAttribute('aria-pressed','true');render(c.dataset.filter);
    });
  });
  render('all');
})();

/* ---------- Debt payoff calculator ---------- */
(function(){
  var body=document.getElementById('debtRows');
  if(!body)return;
  var START=[
    {name:'Credit card',bal:9800,apr:20.99,min:295},
    {name:'Line of credit',bal:7000,apr:9.95,min:140},
    {name:'Car loan',bal:4500,apr:7.49,min:300}
  ];
  function row(d){
    var tr=document.createElement('tr');
    tr.innerHTML='<td data-l="Debt"><input type="text" class="d-name" value="'+esc(d.name)+'" aria-label="Debt name"></td>'+
      '<td data-l="Balance ($)"><input type="number" class="d-bal" min="0" step="100" inputmode="decimal" value="'+d.bal+'" aria-label="Balance"></td>'+
      '<td data-l="Interest (%)"><input type="number" class="d-apr" min="0" max="60" step="0.01" inputmode="decimal" value="'+d.apr+'" aria-label="Interest rate"></td>'+
      '<td data-l="Min. payment ($)"><input type="number" class="d-min" min="0" step="5" inputmode="decimal" value="'+d.min+'" aria-label="Minimum payment"></td>'+
      '<td><button type="button" class="rm" aria-label="Remove this debt">×</button></td>';
    tr.querySelector('.rm').addEventListener('click',function(){if(body.children.length>1){tr.remove();calc();}});
    tr.querySelectorAll('input').forEach(function(i){i.addEventListener('input',calc);});
    body.appendChild(tr);
  }
  START.forEach(row);
  document.getElementById('addDebt').addEventListener('click',function(){if(body.children.length<10){row({name:'Debt '+(body.children.length+1),bal:'',apr:'',min:''});}});
  document.getElementById('extra').addEventListener('input',calc);

  function read(){
    return Array.prototype.map.call(body.children,function(tr){
      return {name:tr.querySelector('.d-name').value||'Debt',bal:parseFloat(tr.querySelector('.d-bal').value)||0,apr:parseFloat(tr.querySelector('.d-apr').value)||0,min:parseFloat(tr.querySelector('.d-min').value)||0};
    }).filter(function(d){return d.bal>0;});
  }
  // method: 'snowball' | 'avalanche' | 'minimum'
  function simulate(debts,extra,method){
    var ds=debts.map(function(d){return {name:d.name,bal:d.bal,r:d.apr/100/12,min:d.min,done:0};});
    var budget=ds.reduce(function(s,d){return s+d.min;},0)+(method==='minimum'?0:extra);
    var interest=0,m=0,order=[];
    while(ds.some(function(d){return d.bal>0.005;})&&m<600){
      m++;
      ds.forEach(function(d){if(d.bal>0){var i=d.bal*d.r;d.bal+=i;interest+=i;}});
      var left=budget;
      if(method==='minimum'){
        ds.forEach(function(d){if(d.bal>0){var p=Math.min(d.min,d.bal);d.bal-=p;}});
      }else{
        ds.forEach(function(d){if(d.bal>0){var p=Math.min(d.min,d.bal);d.bal-=p;left-=p;}});
        var open=ds.filter(function(d){return d.bal>0.005;});
        open.sort(method==='snowball'?function(a,b){return a.bal-b.bal;}:function(a,b){return b.r-a.r;});
        for(var k=0;k<open.length&&left>0.005;k++){var p=Math.min(left,open[k].bal);open[k].bal-=p;left-=p;}
      }
      ds.forEach(function(d){if(d.bal<=0.005&&!d.done){d.bal=0;d.done=m;order.push(d.name);}});
    }
    var stuck=ds.some(function(d){return d.bal>0.005;});
    return {months:m,interest:interest,order:order,stuck:stuck};
  }
  function money(n){return '$'+Math.round(n).toLocaleString('en-CA');}
  function span(m){var y=Math.floor(m/12),mo=m%12;return (y?y+' yr'+(y>1?'s':'')+' ':'')+(mo||!y?mo+' mo':'');}
  function date(m){var d=new Date();d.setMonth(d.getMonth()+m);return d.toLocaleDateString('en-CA',{month:'long',year:'numeric'});}
  function fill(id,r,best){
    var el=document.getElementById(id);
    el.classList.toggle('best',!!best);
    if(r.stuck){el.querySelector('.rbig').textContent='50+ yrs';el.querySelector('.rsub').textContent='Payments don\'t keep up with the interest.';el.querySelector('.order').textContent='';return;}
    el.querySelector('.rbig').textContent=span(r.months);
    el.querySelector('.rsub').textContent='Debt-free by '+date(r.months)+' · '+money(r.interest)+' interest';
    el.querySelector('.order').textContent=r.order.length>1?'Order paid off: '+r.order.join(' → '):'';
  }
  // Next-step box under the results (settings live in js/offers.js → window.NEXT_STEP)
  function nextStep(debts,mode){
    var box=document.getElementById('nextStep'),cfg=window.NEXT_STEP;
    if(!box)return;
    if(!cfg||mode==='none'){box.hidden=true;box.innerHTML='';return;}
    var counsel='<a class="btn'+(mode==='loan'?' btn-ghost':'')+'" href="'+esc(cfg.counsellingUrl)+'" target="_blank" rel="noopener">Talk to a non-profit counsellor</a>';
    if(mode==='counsel'){
      box.innerHTML='<p class="ns-title">Start with a free non-profit counsellor</p>'+
        '<p>When payments don\'t keep up with the interest, a new loan usually just moves the problem. An accredited non-profit credit counsellor can review your budget for free and may set up a debt management plan with your creditors.</p>'+
        '<div class="ns-actions">'+counsel+'</div><p class="fine">Not an affiliate link. We don\'t earn anything from it.</p>';
      box.hidden=false;return;
    }
    if(!cfg.loanUrl){box.hidden=true;box.innerHTML='';return;}
    var top=debts.slice().sort(function(x,y){return y.apr-x.apr;})[0];
    box.innerHTML='<p class="ns-title">Paying '+esc(top.apr)+'% on your '+esc(top.name.toLowerCase())+'?</p>'+
      '<p>A consolidation loan can cut your interest, but only if its APR is clearly lower than that, and you keep the paid-off cards at zero. Compare the total cost, not just the monthly payment.</p>'+
      '<div class="ns-actions"><a class="btn" href="'+esc(cfg.loanUrl)+'" target="_blank" rel="sponsored noopener">'+esc(cfg.loanCta||'Check loan options')+' →</a>'+counsel+'</div>'+
      '<p class="fine">"'+esc(cfg.loanCta||'Check loan options')+'" opens '+esc(cfg.loanName)+'\'s site · affiliate link, <a href="disclosure.html">how we earn money</a>. The counsellor link isn\'t an affiliate link.</p>';
    box.hidden=false;
  }
  function calc(){
    var debts=read(),extra=parseFloat(document.getElementById('extra').value)||0,note=document.getElementById('debtNote');
    note.className='calc-note';
    if(!debts.length){note.textContent='Add at least one debt with a balance.';nextStep(debts,'none');return;}
    var low=debts.filter(function(d){return d.min<=d.bal*d.apr/100/12;});
    var s=simulate(debts,extra,'snowball'),a=simulate(debts,extra,'avalanche'),mi=simulate(debts,0,'minimum');
    var aBest=!a.stuck&&a.interest<=s.interest+0.5;
    fill('rSnow',s,!aBest&&!s.stuck);fill('rAval',a,aBest);fill('rMin',mi,false);
    if(low.length){note.className='calc-note warn';note.textContent='The minimum on '+low.map(function(d){return d.name;}).join(', ')+' doesn\'t cover its monthly interest. That balance will only grow until you pay more. Check the minimums against your statements.';nextStep(debts,'counsel');return;}
    if(s.stuck||a.stuck){note.className='calc-note warn';note.textContent='At these payments, the debt isn\'t paid off within 50 years. Talking to a non-profit credit counsellor is a good next step.';nextStep(debts,'counsel');return;}
    var minApr=(window.NEXT_STEP&&window.NEXT_STEP.minApr)||15;
    nextStep(debts,debts.some(function(d){return d.apr>=minApr;})?'loan':'none');
    var saved=mi.stuck?null:mi.interest-Math.min(s.interest,a.interest);
    var diff=Math.abs(s.interest-a.interest);
    note.textContent=(diff<1?'Snowball and avalanche cost about the same here. Pick the one you\'ll stick with.':'Avalanche saves '+money(diff)+' in interest over snowball. Snowball targets your smallest balances first for quicker wins, which keeps some people motivated.')+(saved&&saved>0&&extra>0?' Paying '+money(extra)+' extra a month and rolling each freed-up payment onto the next debt saves about '+money(saved)+' compared with minimums only.':'');
  }
  calc();
})();
