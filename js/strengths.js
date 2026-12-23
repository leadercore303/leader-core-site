/* Optional CliftonStrengths question for the 12 Styles of Leading assessment.
   Adds a Yes/No question and five drop-down menus to the "Submit your results" box on the results page.
   Nothing is required. Whatever the person picks is sent with their results:
   They are sent in their own Google Form question, "Top five strengths" (entry.397321960). */
(function(){
var LIST=["Achiever","Activator","Adaptability","Analytical","Arranger","Belief","Command","Communication","Competition","Connectedness","Consistency","Context","Deliberative","Developer","Discipline","Empathy","Focus","Futuristic","Harmony","Ideation","Includer","Individualization","Input","Intellection","Learner","Maximizer","Positivity","Relator","Responsibility","Restorative","Self-Assurance","Significance","Strategic","Woo"];
var app=document.getElementById('app');if(!app)return;
var have='no',picks=['','','','',''];
var st=document.createElement('style');
st.textContent='.lcstr .yn{display:flex;gap:1.4rem;flex-wrap:wrap;margin:.2rem 0 .4rem}.lcstr .yn label{display:flex;gap:.45rem;align-items:center;cursor:pointer;font-weight:600}'+
'.lcstr .sel{display:grid;gap:.6rem;margin-top:.7rem}.lcstr .sel label{display:block;font-weight:600;font-size:.92rem;margin-bottom:.2rem}'+
'.lcstr select{width:100%;font:inherit;padding:.65rem .8rem;border-radius:10px;border:1px solid rgba(10,10,10,.28);background:#fff;color:var(--ink,#1B2B3B)}.lcstr .sel[hidden]{display:none}';
document.head.appendChild(st);
function chosen(){return picks.filter(function(x){return x})}
function dupes(){var c=chosen();return c.some(function(x,i){return c.indexOf(x)!==i})}
function value(){return have==='yes'?chosen().join('; '):''}
function build(){
  var snd=document.getElementById('snd');if(!snd||document.getElementById('lcStr'))return;
  var gold=snd.closest('.panel');if(!gold)return;have='no';picks=['','','','',''];
  var row=snd.parentNode;
  var opts='<option value="">Choose a strength</option>'+LIST.map(function(s){return '<option>'+s+'</option>'}).join('');
  var sels=[1,2,3,4,5].map(function(n){return '<div><label for="lcS'+n+'">'+(n===1?'Strength 1 (your top strength)':'Strength '+n)+'</label><select id="lcS'+n+'" data-i="'+(n-1)+'">'+opts+'</select></div>'}).join('');
  var box=document.createElement('div');box.id='lcStr';box.className='panel lcstr';box.setAttribute('role','group');box.setAttribute('aria-labelledby','lcStrH');
  box.innerHTML='<h2 id="lcStrH">Optional: your CliftonStrengths</h2>'+
  '<p>This is separate from your style results and is not part of the assessment. If you know your top five strengths from the CliftonStrengths assessment, list them here in order. It is a bonus for your Leader Profile. If you do not know them, leave it on No.</p>'+
  '<div class="yn"><label><input type="radio" name="lcHave" value="yes"> Yes, I know them</label><label><input type="radio" name="lcHave" value="no" checked> No or not sure</label></div>'+
  '<div class="sel" id="lcSel" hidden>'+sels+'<p class="muted" style="margin:.1rem 0 0">List your top five in order, with your number one strength first.</p></div>'+
  '<p class="err" id="lcErr" role="alert"></p>';
  gold.parentNode.insertBefore(box,gold);
  [].forEach.call(box.querySelectorAll('input[name=lcHave]'),function(r){
    r.onchange=function(){have=r.value;document.getElementById('lcSel').hidden=(have!=='yes');document.getElementById('lcErr').textContent=''}});
  [].forEach.call(box.querySelectorAll('select'),function(s){
    s.onchange=function(){picks[+s.getAttribute('data-i')]=s.value;document.getElementById('lcErr').textContent=''}});
}
new MutationObserver(build).observe(app,{childList:true,subtree:true});build();
/* Block the send if the same strength is chosen twice */
document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest&&e.target.closest('#snd');
  var short=chosen().length<5;
  if(b&&have==='yes'&&(short||dupes())){e.preventDefault();e.stopImmediatePropagation();
    var m=document.getElementById('lcErr');if(m)m.style.color='';if(m)m.textContent=short?'Please choose all five strengths, in order, or choose No.':'Each strength can be chosen only once. Please change the repeated strength, or choose No.';
    var x=document.getElementById('lcStr');if(x)x.scrollIntoView({behavior:'smooth',block:'center'})}
  if(b&&have==='yes'&&!short&&!dupes()){show('Submitting with your strengths: '+value());attached=false;setTimeout(sendOwn,2500)}
},true);
/* Add the strengths to the message that goes to the Google Form.
   They go in their own question, "Top five strengths" (SC below). */
var SC='entry.397321960',attached=false;
function show(t,bad){var e=document.getElementById('lcErr');if(e){e.style.color=bad?'#B3261E':'#0F6F7D';e.textContent=t}}
var oa=URLSearchParams.prototype.append;
URLSearchParams.prototype.append=function(k,v){
  try{
    var f=((window.LEADERCORE||{}).assessment||{}).fields||{},fk=f.followup||'entry.1733452719',val=value();
    if(k===SC&&val){v=val;attached=true}
    else if(val&&k===fk&&!this.has(SC)){oa.call(this,SC,val);attached=true;show('Sent with your results: '+val)}
  }catch(err){}
  return oa.call(this,k,v)};
var of=window.fetch;
window.fetch=function(u,o){
  try{
    var v=value();
    if(v&&String(u).indexOf('docs.google.com/forms')>-1&&o&&typeof o.body==='string'){
      var p=new URLSearchParams(o.body);
      if(!p.get(SC)){attached=true;p.set(SC,v);o=Object.assign({},o,{body:p.toString()});show('Sent with your results: '+v)}
    }
  }catch(err){}
  return of.call(this,u,o);
};
/* Safety net: if the strengths were not attached to the main submission, send them on their own, matched by name. */
function sendOwn(){
  try{
    if(attached)return;
    var w=document.querySelector('.rh .who b'),nm=w?w.textContent:'',v=value();
    if(!v)return;
    var f=((window.LEADERCORE||{}).assessment||{}),fl=f.fields||{};
    var act=f.action||'https://docs.google.com/forms/d/e/1FAIpQLSf76wBBJvo8DddftceKuWwz69mL4X_8Qoc235GHACJyptGgiw/formResponse';
    var parts=[[fl.check||'entry.1413087157','lc-ok-4719'],[fl.name||'entry.694788266',nm],[fl.primary||'entry.1848135814','See main row'],[fl.secondary||'entry.1478260205','See main row'],[fl.scores||'entry.750174938','Strengths only. See main row.'],[fl.followup||'entry.1733452719','Strengths sent on their own. See the Top five strengths column.'],[SC,v]];
    var body=parts.map(function(x){return encodeURIComponent(x[0])+'='+encodeURIComponent(x[1])}).join('&');
    of.call(window,act,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body});
    show('Strengths sent on their own: '+v);
  }catch(err){}
}
/* Test shortcut: open the assessment page with #test on the end of the address.
   It enters the name "Test Run", answers all 72 statements with 4, settles any tie by taking the first choice,
   and stops on the results page so the strengths box can be tried. Submitting from there sends a real response
   named Test Run, so delete that row from the response sheet afterward. */
if(location.hash==='#test'){
  var go=function(n){
    if(n>400)return;
    var nm=document.getElementById('nm'),nx=document.getElementById('nx'),pk=app.querySelector('.pick');
    if(nm&&!nm.value){nm.value='Test Run';document.getElementById('go').click();return setTimeout(function(){go(n+1)},40)}
    if(nx){
      [].forEach.call(app.querySelectorAll('fieldset.q'),function(f){
        var r=f.querySelector('input[type=radio][value="4"]');
        if(r&&!f.querySelector('input:checked')){r.checked=true;r.dispatchEvent(new Event('change'))}});
      nx.click();return setTimeout(function(){go(n+1)},40)}
    if(pk){pk.click();return setTimeout(function(){go(n+1)},40)}
  };
  setTimeout(function(){go(0)},400);
}
})();
