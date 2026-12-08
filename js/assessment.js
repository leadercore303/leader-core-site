/* 12 Styles of Leading Assessment.
   Scoring: each style = sum of 6 ratings (6 to 42). Order by score, then the style's tiebreaker statement (its last number, 61 to 72),
   then a follow-up question if primary or secondary is still tied. Results go to a Google Form (config in site-config.js, key "assessment"). */
(function(){
var Q=[
"I provide clear directives about what needs to be done and how to do it.",
"I inspire people to exceed their own expectations and achieve more than they thought possible.",
"I encourage innovation and creative problem-solving, even if it means changing course.",
"I actively seek out and consider multiple perspectives before making a decision.",
"I regularly monitor the environment for changes that require new approaches.",
"I am patient with the time it takes to gather input and build agreement.",
"I thrive in environments that require flexibility and quick pivots.",
"I provide team members with maximum autonomy to make their own decisions.",
"I trust people to do their work with minimal oversight or direction from me.",
"I build commitment through participation rather than authority.",
"I read situations intuitively to determine the best leadership approach.",
"People often describe me as inspiring, passionate, and persuasive.",
"I can easily shift between different leadership styles as circumstances require.",
"I believe consistency and order create the foundation for organizational stability.",
"I focus on compliance and ensuring that rules are followed properly.",
"I reward initiative and self-direction rather than adherence to my guidance.",
"I believe developing people is more important than accomplishing tasks.",
"I believe a clear chain of command is essential for organizational success.",
"I involve team members in decision-making processes whenever possible.",
"I focus on efficiency and getting tasks completed effectively.",
"I create opportunities for people to stretch and learn new skills.",
"I adjust my leadership approach based on each person's experience and capability.",
"I often work behind the scenes to ensure others can succeed.",
"I value structure, policies, and established procedures in how work gets done.",
"I actively work to build consensus and shared ownership of decisions.",
"I prioritize team cohesion and collective success over individual achievement.",
"I easily adjust my approach when circumstances change unexpectedly.",
"I focus on developing each person's unique potential and strengths.",
"I excel at communicating a compelling vision that gets people excited.",
"I regularly provide feedback and guidance to help others grow.",
"I ensure roles and responsibilities are clearly defined for everyone.",
"I facilitate collaboration by creating an environment where everyone contributes.",
"I believe in a clear exchange: people deliver results and receive appropriate rewards.",
"I create partnerships across teams and break down silos.",
"I am flexible in providing more or less direction, depending on what's needed.",
"I establish clear expectations and hold people accountable to them.",
"I inspire and motivate others primarily through my personality and presence.",
"I create strong emotional connections with the people I lead.",
"I make decisions based on what will achieve the best short-term results.",
"I create a positive organizational culture where people are motivated to grow.",
"I make decisions quickly without needing extensive input from others.",
"I focus on supporting and empowering the people on my team.",
"I build a strong sense of purpose and mission that people want to follow.",
"I focus on creating profound change and innovation, not just maintaining the status quo.",
"I believe the best solutions come from bringing people together to problem-solve.",
"I prefer following established processes rather than creating new approaches.",
"I believe my primary role is to unlock each person's potential.",
"In crisis situations, I take charge and give direct instructions to my team.",
"I believe centralized decision-making leads to more efficient outcomes.",
"I provide constant motivation and feedback to help people transform their performance.",
"I prioritize serving others and meeting their needs above my own agenda.",
"I believe people perform best when given freedom and independence.",
"I use rewards and recognition to motivate high performance.",
"I build trust by modeling ethical, caring behavior. I lead by example.",
"I value resilience and the ability to bounce back from setbacks, more than predictability.",
"I assess team readiness before deciding how directive or supportive to be.",
"I encourage creativity and new ways of thinking about problems.",
"I am patient and invest time in long-term development over quick results.",
"I value inclusivity and ensuring everyone has a voice.",
"I take a hands-off approach and only get involved when specifically asked.",
"When facing unexpected challenges or crises, I naturally experiment with multiple approaches until I find what works, even if it means abandoning my original plan entirely.",
"I make critical decisions and expect my team to execute them exactly as I've outlined, without seeking their input on the direction.",
"I ensure that established policies, procedures, and protocols are consistently followed before considering any alternative approaches.",
"People tell me that my personal presence and passionate communication style inspire them to commit to goals they wouldn't have pursued otherwise.",
"I invest significant one-on-one time helping team members develop their skills and reach their long-term potential, even when immediate results aren't required.",
"I deliberately bring stakeholders together to build solutions through shared input and collective ownership of outcomes.",
"Before making important decisions, I actively seek input and perspectives from team members and incorporate their viewpoints into the final direction.",
"I give my team full autonomy to make decisions and accomplish goals with minimal oversight or intervention from me.",
"My primary leadership focus is identifying and meeting the needs of my team members, even when it means putting their development ahead of immediate organizational goals.",
"I consciously adjust my leadership approach based on each team member's skill level, experience, and the specific demands of each unique situation.",
"I establish clear performance expectations with corresponding rewards for success and consequences for falling short.",
"I challenge my team to reimagine what's possible and fundamentally change how we operate, not just improve current processes."
];

var STYLES=[
{k:"Adaptive",q:[3,5,7,27,55,61],traits:"Adapts quickly, promotes innovation, values resilience, monitors change constantly",str:"Flexibility, responsiveness, innovation-friendly",lim:"Can lack consistency, may feel unnerving to others",best:"In rapidly changing environments, during transitions, when innovation is needed"},
{k:"Autocratic",q:[1,18,41,48,49,62],traits:"Quick decision-making, clear chain of command, directive",str:"Efficient in crisis, clear authority, fast execution",lim:"Can limit employee input, can create resentment, high turnover risk",best:"During crises, when quick decisions are critical, with inexperienced teams"},
{k:"Bureaucratic",q:[14,15,24,31,46,63],traits:"Structure-focused, values order, clearly defined roles",str:"Provides stability, clear responsibilities, consistent processes",lim:"Can stifle innovation, lacks flexibility, slow to adapt",best:"In regulated industries, when consistency is critical, in complex organizations"},
{k:"Charismatic",q:[12,29,37,38,43,64],traits:"Inspiring, passionate, builds strong emotional connections",str:"High motivation, clear mission, strong loyalty",lim:"Over-reliance on personality, can create dependency, may become authoritarian",best:"During change initiatives, when inspiration is needed, building new teams"},
{k:"Coaching",q:[21,28,30,47,58,65],traits:"Develops others, patient, strength-focused, encouraging",str:"Long-term development, unlocks potential, builds skills",lim:"Time-intensive, may sacrifice short-term results",best:"With developing team members, in growth-focused organizations, when time allows"},
{k:"Collaborative",q:[25,26,32,34,45,66],traits:"Builds consensus, values partnerships, team-focused",str:"Strong buy-in, collective wisdom, breaks down silos",lim:"Can be time-consuming, may avoid difficult decisions, may avoid conflicts",best:"When complex problems require diverse input, building cross-functional teams"},
{k:"Democratic",q:[4,6,10,19,59,67],traits:"Inclusive, values multiple perspectives, participative",str:"High commitment, considered decisions, engages team",lim:"Can be time-consuming, may struggle with unpopular decisions",best:"When team expertise is high, decisions affect many people, building engagement"},
{k:"Laissez-Faire",q:[8,9,16,52,60,68],traits:"Hands-off, trusting, empowering, autonomous",str:"Encourages independence, suitable for experts, rewards initiative",lim:"Can lack direction, team may feel unsupported, avoids crisis intervention",best:"With highly skilled and motivated teams, in creative environments"},
{k:"Servant",q:[17,23,42,51,54,69],traits:"Selfless, people-focused, empathetic, supportive",str:"Builds trust, strong relationships, high morale, models ethics",lim:"May be seen as lacking direction, slow decisions, may appear soft",best:"Building high-trust cultures, developing people, in service-oriented organizations"},
{k:"Situational",q:[11,13,22,35,56,70],traits:"Flexible, adaptable, intuitive, reads context well",str:"Adjusts to needs, pragmatic, appropriate to circumstances",lim:"Requires broad skill set, can seem inconsistent",best:"With teams at varying development levels, in diverse situations"},
{k:"Transactional",q:[20,33,36,39,53,71],traits:"Clear expectations, reward-focused, efficient, short-term thinking",str:"Clear accountability, motivates performance, task-efficient",lim:"Can stifle creativity, focus on short-term, can feel transactional",best:"When clear goals and metrics exist, in performance-driven cultures"},
{k:"Transformational",q:[2,40,44,50,57,72],traits:"Inspires excellence, change-focused, motivating, creative",str:"High performance, positive culture, innovation, growth mindset",lim:"Relies on personality, needs constant motivation, may overlook details",best:"During major change, building new cultures, when innovation is critical"}
];
var BANDS=[
{min:36,max:42,name:"Dominant",tag:"Primary",txt:"A core part of how you lead. You use this approach naturally and often, and it likely feels comfortable and effortless."},
{min:30,max:35,name:"Strong tendency",tag:"Secondary",txt:"You use this style regularly and it comes fairly naturally. With some development it could become a primary strength."},
{min:24,max:29,name:"Moderate inclination",tag:"Occasional",txt:"You use this style sometimes, particularly in certain contexts. You can access it when needed, though it takes more conscious effort."},
{min:18,max:23,name:"Developing",tag:"Rare",txt:"Not a natural go-to for you, though you may use elements of it occasionally. Building here expands your versatility."},
{min:6,max:17,name:"Minimal alignment",tag:"Unused",txt:"This style does not reflect your natural approach. If a situation calls for it, you will need to be intentional."}
];
var SCALE=["Never / Almost never","Rarely","Occasionally","Sometimes","Frequently","Very often","Always / Almost always"];
var SHORT=["Never","Rarely","Occasionally","Sometimes","Frequently","Very often","Always"];
var PER=8;

var app=document.getElementById('app');
var order=[],ans={},page=0,name="",sample=false,picks=[],sent=false;
(function(){var a=[];for(var i=1;i<=72;i++)a.push(i);for(var j=a.length-1;j>0;j--){var k=Math.floor(Math.random()*(j+1));var t=a[j];a[j]=a[k];a[k]=t}order=a})();

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function band(s){for(var i=0;i<BANDS.length;i++)if(s>=BANDS[i].min)return BANDS[i];return BANDS[4]}
function pr(x){var i=picks.indexOf(x.st.k);return i<0?99:i}
function scoreAll(){return STYLES.map(function(st){var t=0;st.q.forEach(function(n){t+=ans[n]||0});return{st:st,score:t,sup:ans[st.q[5]]||0}}).sort(function(a,b){return b.score-a.score||b.sup-a.sup||pr(a)-pr(b)})}
function same(a,b){return a.score===b.score&&a.sup===b.sup}
function openTie(){var r=scoreAll();for(var i=0;i<2;i++){if(picks.indexOf(r[i].st.k)>-1)continue;var g=r.slice(i).filter(function(x){return same(x,r[i])});if(g.length>1)return{pos:i,group:g}}return null}
function finish(){var t=openTie();if(t)tiePage(t);else results()}
function list(a){var n=a.map(function(x){return x.st.k});return n.length<3?n.join(' and '):n.slice(0,-1).join(', ')+' and '+n[n.length-1]}

function profileStrip(){return '<div class="profile"><div><b>Strengths</b><span>CliftonStrengths</span></div><div class="here"><b>Style</b><span>12 Styles of Leading</span></div><div><b>Sight</b><span>Reason, Intuition or Values</span></div><div><b>Shade</b><span>Your leader color</span></div></div>'}
function top(){window.scrollTo(0,0)}

function welcome(){
  app.innerHTML=
  '<div class="stack">'+
  '<div class="panel"><h2>Your Leader Profile</h2><p class="muted">Your result becomes one of the four parts of your Leader Profile. Understanding your primary and secondary styles helps you use your natural approach while building the range to adapt to different situations and teams.</p>'+profileStrip()+'</div>'+
  '<div class="panel"><h2>How to take this assessment</h2><p class="muted">72 statements. About 15 to 20 minutes.</p><ol class="how">'+
  '<li>Read each statement and think about how you <b>typically</b> lead, not how you wish you led or think you should lead.</li>'+
  '<li>Answer from your natural tendencies and most common behaviors, even if you can adapt when needed.</li>'+
  '<li>Think across your leading in general, not one role or one situation.</li>'+
  '<li>Be honest. There are no right or wrong answers. Every style has strengths and limitations.</li>'+
  '<li>Go with your first response. First reactions are usually the most accurate.</li>'+
  '<li>Answer all 72 statements. Results are only accurate when none are skipped.</li></ol>'+
  '<div class="legend">'+SCALE.map(function(s,i){return '<div><b>'+(i+1)+'</b>'+esc(s)+'</div>'}).join('')+'</div></div>'+
  '<div class="panel"><label class="field" for="nm">Your full name</label><input type="text" id="nm" autocomplete="name" value="'+esc(name)+'" placeholder="First and last name"><p class="err" id="e1" role="alert"></p>'+
  '<div class="row"><button class="btn dark" id="go" type="button">Begin assessment</button></div></div>'+
  '</div>';
  document.getElementById('go').onclick=function(){
    var v=document.getElementById('nm').value.trim();
    if(!v){document.getElementById('e1').textContent='Enter your full name to begin.';document.getElementById('nm').focus();return}
    name=v;sample=false;sent=false;page=0;ans={};quiz();
  };
  top();
}

function answered(){return Object.keys(ans).length}
function quiz(){
  var total=Math.ceil(order.length/PER),start=page*PER,items=order.slice(start,start+PER);
  var html='<div class="topbar"><div class="topline"><b>Style assessment</b><span id="cnt"></span></div><div class="track"><div class="fill" id="fill"></div></div>'+
  '<div class="mini">'+SHORT.map(function(s,i){return '<span><b>'+(i+1)+'</b>'+s+'</span>'}).join('')+'</div></div>';
  html+='<p class="eyebrow dk pg">Page '+(page+1)+' of '+total+'</p>';
  items.forEach(function(n,idx){
    html+='<fieldset class="q" id="card'+n+'"><legend>Statement '+(start+idx+1)+'</legend><p><span class="n">'+(start+idx+1)+'</span>'+esc(Q[n-1])+'</p><div class="opts">';
    for(var v=1;v<=7;v++)html+='<label class="opt"><input type="radio" name="q'+n+'" id="q'+n+'_'+v+'" value="'+v+'"'+(ans[n]===v?' checked':'')+' aria-label="'+v+', '+SCALE[v-1]+'"><span>'+v+'</span></label>';
    html+='</div><div class="ends"><span>Never</span><span>Always</span></div></fieldset>';
  });
  html+='<p class="err" id="e2" role="alert" style="margin-top:1rem"></p><div class="nav" style="margin-top:.4rem"><button class="btn ghost" id="bk" type="button">'+(page===0?'Instructions':'Back')+'</button><button class="btn dark" id="nx" type="button">'+(page===total-1?'See my results':'Next page')+'</button></div>';
  app.innerHTML=html;
  function upd(){var c=answered();document.getElementById('cnt').textContent=c+' of 72 answered';document.getElementById('fill').style.width=(c/72*100)+'%'}
  upd();
  [].forEach.call(app.querySelectorAll('input[type=radio]'),function(r){r.onchange=function(){var n=+r.name.slice(1);ans[n]=+r.value;document.getElementById('card'+n).classList.remove('miss');upd();document.getElementById('e2').textContent=''}});
  document.getElementById('bk').onclick=function(){if(page===0)welcome();else{page--;quiz()}};
  document.getElementById('nx').onclick=function(){
    var miss=items.filter(function(n){return !ans[n]});
    if(miss.length){miss.forEach(function(n){document.getElementById('card'+n).classList.add('miss')});
      document.getElementById('e2').textContent=miss.length+(miss.length===1?' statement needs':' statements need')+' an answer before you continue.';
      document.getElementById('card'+miss[0]).scrollIntoView({behavior:'smooth',block:'center'});return}
    if(page===total-1){picks=[];finish()}else{page++;quiz()}
  };
  top();
}

function tiePage(t){
  var g=t.group.slice();for(var j=g.length-1;j>0;j--){var k=Math.floor(Math.random()*(j+1));var h=g[j];g[j]=g[k];g[k]=h}
  app.innerHTML=
  '<div class="rh"><p class="eyebrow dk">One more question</p><h2>Which is most like you?</h2><p class="who">'+(picks.length?'Of the remaining statements, choose':'Choose')+' the one statement that best describes how you typically lead.</p></div>'+
  g.map(function(x){return '<button type="button" class="pick" data-k="'+x.st.k+'">'+esc(Q[x.st.q[5]-1])+'</button>'}).join('')+
  '<div class="nav"><button class="btn ghost" id="bk" type="button">Back to statements</button></div>';
  [].forEach.call(app.querySelectorAll('.pick'),function(b){b.onclick=function(){picks.push(b.getAttribute('data-k'));finish()}});
  document.getElementById('bk').onclick=function(){picks=[];page=Math.ceil(order.length/PER)-1;quiz()};
  top();
}

var DEFAULT_FORM={action:"https://docs.google.com/forms/d/e/1FAIpQLSf76wBBJvo8DddftceKuWwz69mL4X_8Qoc235GHACJyptGgiw/formResponse",fields:{check:"entry.1413087157",name:"entry.694788266",primary:"entry.1848135814",secondary:"entry.1478260205",scores:"entry.750174938",followup:"entry.1733452719"}};
function post(payload){
  /* Built-in copy of the form address, so the page works even if site-config.js is an older version */
  var cfg=(window.LEADERCORE||{}).assessment||DEFAULT_FORM,fl=cfg.fields||{};
  var names=Object.keys(fl);
  if(!cfg.action||!names.length||!names.every(function(k){return fl[k]})) return Promise.reject(new Error('not connected'));
  var d=new URLSearchParams();
  names.forEach(function(k){d.append(fl[k],k==='check'?'lc-ok-4719':(payload[k]||''))});
  return fetch(cfg.action,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:d.toString()});
}

function results(){
  var r=scoreAll(),P=r[0],S=r[1],T=r[2];
  var tops=r.filter(function(x){return same(x,P)}),sec=r.slice(1).filter(function(x){return same(x,S)});
  var d=P.score-S.score,note="",chose=[];
  if(tops.length>1){note='<b>Your choice decided it.</b> '+list(tops)+' had the same total and tiebreaker rating. You chose '+P.st.k+' as most like you'+(tops.length>2?', then '+S.st.k:'')+'.';chose.push('Primary '+P.st.k+' chosen from a tie among '+list(tops));if(tops.length>2)chose.push('Secondary '+S.st.k+' chosen from the remaining tied styles')}
  else{
    if(d===0)note='<b>Tiebreaker applied.</b> '+P.st.k+' and '+S.st.k+' both scored '+P.score+'. '+P.st.k+' ranks first on its tiebreaker statement ('+P.sup+' to '+S.sup+'). With equal totals, both are core to how you lead.';
    else if(d===1)note='<b>Co-primary styles.</b> Your top two scores are within one point of each other ('+P.st.k+' and '+S.st.k+'), so both are core to how you lead.';
    else if(d>=3)note='<b>A clear primary.</b> Your highest score leads your second by '+d+' points, a clear distinction.';
    else note='Your primary leads your secondary by '+d+' points.';
    if(sec.length>1){note+=' <b>Your choice decided your secondary.</b> '+list(sec)+' had the same total and tiebreaker rating. You chose '+S.st.k+'.';chose.push('Secondary '+S.st.k+' chosen from a tie among '+list(sec))}
    else if(S.score===T.score)note+=' <b>Secondary tiebreaker applied.</b> '+S.st.k+' and '+T.st.k+' both scored '+S.score+'. '+S.st.k+' ranks higher on its tiebreaker statement ('+S.sup+' to '+T.sup+').';
    else if(S.score-T.score===1&&d>1)note+=' Your third style, '+T.st.k+', is within one point of your secondary, so it may also be part of how you lead.';
  }
  function card(x,cls,tag){var b=band(x.score);return '<div class="rc '+cls+'"><div class="tag">'+tag+' style</div><h2>'+x.st.k+'</h2><div class="sc">'+x.score+' of 42 &middot; '+b.name+'</div><dl><div><dt>Key traits</dt><dd>'+x.st.traits+'</dd></div><div><dt>Strengths</dt><dd>'+x.st.str+'</dd></div><div><dt>Watch for</dt><dd>'+x.st.lim+'</dd></div><div><dt>Best used</dt><dd>'+x.st.best+'</dd></div></dl></div>'}
  var ticks=[18,24,30,36].map(function(t){return '<i class="tick" style="left:'+((t-6)/36*100)+'%"></i>'}).join('');
  var rows=r.map(function(x,i){var pc=(x.score-6)/36*100;return '<div class="br'+(i===0?' p':i===1?' s':'')+'"><div class="nm">'+x.st.k+'</div><div class="bt"><div class="bf" style="width:'+Math.max(pc,1.5)+'%"></div>'+ticks+'</div><div class="v">'+x.score+'</div></div>'}).join('');
  var axis='<div class="axis"><span></span><div>'+[6,18,24,30,36,42].map(function(t){return '<span style="left:'+((t-6)/36*100)+'%">'+t+'</span>'}).join('')+'</div><span></span></div>';
  var keyrows=BANDS.map(function(b){return '<tr><td>'+b.min+' to '+b.max+'</td><td><b>'+b.name+'</b> ('+b.tag+')<br><span class="muted">'+b.txt+'</span></td></tr>'}).join('');
  var refl=["Does your primary style match how you see yourself as a leader? Why or why not?","How does your secondary style complement or balance your primary style?","In what situations do your primary and secondary styles serve you well?","Where might you need to develop other styles to be more effective?","Looking at your lowest scores, which styles might you build for greater versatility?","How do your styles line up with your CliftonStrengths? Which strengths support each style?"];
  var sendPanel=sample?'':'<div class="panel gold"><h2>Send your results to Trevor</h2><p>Select the button below and your results go straight to Trevor. Nothing else is needed.</p><div class="row"><button class="btn dark" id="snd" type="button">Send my results to Trevor</button><span id="sndm" role="status"></span></div></div>';
  app.innerHTML=
  '<div class="rh"><p class="eyebrow dk">Leader Profile &middot; Style</p><h2>Your Styles of Leading</h2><p class="who">Prepared for <b>'+esc(name)+'</b> &middot; '+new Date().toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})+(sample?' &middot; Sample data':'')+'</p></div>'+
  '<div class="cards">'+card(P,'p','Primary')+card(S,'s','Secondary')+'</div>'+
  '<div class="note">'+note+'</div>'+
  '<div class="stack">'+
  '<div class="panel"><h2>All 12 styles</h2><p class="muted">Scores run from 6 to 42. Dashed lines mark the band edges at 18, 24, 30 and 36.</p><div class="chart">'+rows+'</div>'+axis+'</div>'+
  '<div class="panel"><h2>Scoring key</h2><p class="muted">Each style is measured by 6 statements rated 1 to 7. Add the six ratings for a style to get its score. Your highest score is your primary style and the next highest is your secondary style. When styles have the same total, your rating on each style\'s designated tiebreaker statement decides the order. If your primary or secondary style is still tied, a short follow-up question decides it.</p><div class="scroll"><table class="key"><thead><tr><th>Score</th><th>What it means</th></tr></thead><tbody>'+keyrows+'</tbody></table></div></div>'+
  '<div class="panel"><h2>Reflect on your results</h2><ol class="refl">'+refl.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol></div>'+
  '<div class="panel"><h2>Build your Leader Profile</h2><p class="muted">Style is complete. Three parts remain, and your coach will guide you through them.</p>'+profileStrip()+'</div>'+
  sendPanel+
  '<div class="row"><button class="btn ghost" id="cp" type="button">Copy my results</button><button class="btn ghost" id="rs" type="button">Start over</button><span id="cpm" class="ok" role="status"></span></div>'+
  '<textarea id="cpt" readonly hidden style="width:100%;height:150px;padding:10px;font:inherit;border-radius:10px;border:1px solid rgba(10,10,10,.28)"></textarea>'+
  '</div>';
  var txt='12 Styles of Leading Assessment\n'+name+'\nPrimary: '+P.st.k+' ('+P.score+')\nSecondary: '+S.st.k+' ('+S.score+')\n\n'+r.map(function(x){return x.st.k+': '+x.score+' (tiebreaker '+x.sup+')'}).join('\n')+(chose.length?'\n\nFollow-up question:\n'+chose.join('\n'):'');
  var payload={name:name,primary:P.st.k+' ('+P.score+')',secondary:S.st.k+' ('+S.score+')',scores:r.map(function(x){return x.st.k+': '+x.score+' (tiebreaker '+x.sup+')'}).join('\n'),followup:chose.join('\n')};
  var snd=document.getElementById('snd');
  if(snd){
    if(sent){snd.disabled=true;document.getElementById('sndm').innerHTML='<span class="ok">Sent. Thank you!</span>'}
    snd.onclick=function(){
      var m=document.getElementById('sndm');snd.disabled=true;m.innerHTML='<span class="muted">Sending...</span>';
      post(payload).then(function(){sent=true;m.innerHTML='<span class="ok">Sent. Thank you! Trevor will be in touch.</span>'})
      .catch(function(e){try{console.error('assessment send failed',e)}catch(x){}snd.disabled=false;m.innerHTML='<span class="err">Something went wrong. Please try again, or use Copy my results.</span>'});
    };
  }
  document.getElementById('cp').onclick=function(){
    var m=document.getElementById('cpm'),ta=document.getElementById('cpt');
    function fb(){ta.value=txt;ta.hidden=false;ta.focus();ta.select();m.textContent='Select and copy the text below.'}
    try{navigator.clipboard.writeText(txt).then(function(){m.textContent='Copied.'},fb)}catch(e){fb()}
  };
  document.getElementById('rs').onclick=function(){ans={};page=0;sample=false;sent=false;welcome()};
  top();
}

/* Trevor's preview: add #sample to the address to see example results (not sent anywhere) */
if(location.hash==='#sample'){
  sample=true;name="Sample Leader";
  STYLES.forEach(function(st,i){var base=[6,5,3,5,6,4,5,2,5,3,4,5][i]||4;st.q.forEach(function(n,j){ans[n]=Math.max(1,Math.min(7,base+((j*2+i)%3)-1))})});
  picks=[];finish();
}else welcome();
})();
