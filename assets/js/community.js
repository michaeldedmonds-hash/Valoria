document.querySelectorAll('[data-roadmap-filter]').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('[data-roadmap-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 document.querySelectorAll('[data-roadmap-game]').forEach(x=>x.hidden=b.dataset.roadmapFilter!=='all'&&x.dataset.roadmapGame!==b.dataset.roadmapFilter);
});
(()=>{
 const form=document.getElementById('feedback-form'), status=document.getElementById('community-status'), submit=form.querySelector('button[type=submit]');
 form.addEventListener('submit',async e=>{
  e.preventDefault();submit.disabled=true;status.textContent='Sending feedback…';
  try{
   let id=localStorage.getItem('valoria-feedback-id-v1');if(!id){id=crypto.randomUUID();localStorage.setItem('valoria-feedback-id-v1',id);}
   const data=Object.fromEntries(new FormData(form));
   const res=await fetch('/api/community-feedback',{method:'POST',headers:{'Content-Type':'application/json','X-Voter-ID':id},body:JSON.stringify(data)});
   const body=await res.json();if(!res.ok)throw new Error(body.error||'Feedback could not be saved.');
   form.reset();status.textContent='Thank you! Your feedback was saved for the creator.';
  }catch(e){status.textContent=e.message==='Unexpected end of JSON input'?'Feedback is unavailable. Please try again later.':(e.message||'Feedback could not be sent. Please try again.');}
  finally{submit.disabled=false;}
 });
})();

(() => {
 const form=document.getElementById('release-vote'), button=document.getElementById('poll-submit'), msg=document.getElementById('poll-feedback');
 const key='valoria-release-poll-v1';let voter;
 try{voter=localStorage.getItem(key);if(!voter){voter=crypto.randomUUID();localStorage.setItem(key,voter);}}catch(e){msg.textContent='Voting requires browser storage. Please enable it and reload.';return;}
 const endpoint='/api/release-poll';
 const show=data=>{const total=data.early+data.finished,early=total?Math.round(100*data.early/total):0,finished=total?100-early:0;
 for(const [name,pct,count] of [['early',early,data.early],['finished',finished,data.finished]]){document.getElementById('poll-'+name).textContent=pct+'% ('+count+')';document.getElementById('poll-'+name+'-bar').style.width=pct+'%';}
 document.getElementById('poll-total').textContent=total+(total===1?' vote':' votes');document.getElementById('poll-results').hidden=false;
 if(data.choice){const radio=form.elements.release;radio.value=data.choice;button.textContent='Update my vote';}else button.textContent='Cast my vote';};
 async function request(method,choice){let url=endpoint,opts={method,cache:'no-store',headers:{'X-Voter-ID':voter}};if(choice){opts.headers['Content-Type']='application/json';opts.body=JSON.stringify({choice});}const response=await fetch(url,opts);if(!response.ok)throw Error('Poll unavailable');const data=await response.json();if(!Number.isInteger(data.early)||!Number.isInteger(data.finished))throw Error('Invalid response');return data;}
 request('GET').then(data=>{show(data);button.disabled=false;msg.textContent=data.choice?'You voted. You can change your vote.':'One vote per browser. No account needed.';}).catch(()=>{msg.textContent='Voting hasn’t opened yet. Please check back soon.';});
 form.addEventListener('submit',async e=>{e.preventDefault();const choice=form.elements.release.value;if(!choice)return;button.disabled=true;msg.textContent='Saving your vote…';try{show(await request('POST',choice));msg.textContent='Thank you for voting! You can update your choice anytime.';}catch(e){msg.textContent='Your vote could not be saved. Please try again.';}finally{button.disabled=false;}});
})();
