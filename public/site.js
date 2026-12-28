;(()=>{try{(()=>{const b=document.getElementById('burger'),m=document.getElementById('mnav');if(!b||!m)return;const set=o=>{b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu');m.hidden=!o;if(o){const f=m.querySelector('a,summary');f&&f.focus()}};b.addEventListener('click',()=>set(m.hidden));m.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden){set(false);b.focus()}});window.addEventListener('hashchange',()=>set(false));matchMedia('(min-width:1061px)').addEventListener('change',e=>{if(e.matches)set(false)})})();}catch(e){}})();
;(()=>{document.querySelectorAll('.ava').forEach(a=>{const b=[...a.querySelectorAll('button')];let m=0;const z=v=>{a.dataset.etat=v;b.forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===v))};b.forEach(x=>x.onclick=()=>{m=1;z(x.dataset.v)});if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){z('avant');const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>m||z('apres'),2600)}},{threshold:.6});o.observe(a)}});
const ORI=['Une boutique en ligne : regardez « Site e-commerce ».','Un site vitrine sur mesure : regardez « Création de site internet ».','Une refonte : regardez « Refonte de site ».','Le copywriting : des textes qui donnent envie de vous contacter.'],orr=document.getElementById('ori-r'),orb=document.getElementById('ori-b');
const ORU=['/creation-site-internet/strasbourg#solutions','/creation-site-internet/strasbourg#solutions','/creation-site-internet/strasbourg#solutions','/copywriting'];
document.querySelectorAll('[name=ori]').forEach((r,i)=>r.onchange=()=>{orr.textContent=ORI[i];orb.href=ORU[i];orb.textContent=i===3?'Découvrir le copywriting':'Découvrir les solutions'});

{const T=['L’audit SEO détaillé : pour savoir ce qui bloque.','Le pack SEO local : pour être visible près de chez vous.','Le suivi SEO mensuel : pour progresser dans la durée.','Le copywriting : des textes qui donnent envie de vous contacter.'],r=document.getElementById('sor-r'),b=document.getElementById('sor-b');document.querySelectorAll('[name=sor]').forEach(x=>{const i=+x.id.slice(4);x.onchange=()=>{r.textContent=T[i];b.href=i===3?'/copywriting':'/seo/strasbourg#offres-seo';b.textContent=i===3?'Découvrir le copywriting':'Voir cette offre'}})}
{const T=['La formule Maintenance : votre site reste chez votre hébergeur.','La formule Hébergement + maintenance : je m’occupe de tout.','La formule Hébergement + maintenance, conseillée pour les sites que je crée.','On commence par un contrôle de votre site, puis je vous propose la formule adaptée.'],r=document.getElementById('mor-r'),b=document.getElementById('mor-b');document.querySelectorAll('[name=mor]').forEach(x=>{const i=+x.id.slice(4);x.onchange=()=>{r.textContent=T[i];b.href=i===3?'/contact':'/maintenance-site-internet#offres-maint';b.textContent=i===3?'Signaler mon problème':'Voir cette formule'}})}
{const bs=document.querySelectorAll('.rf button'),cs=document.querySelectorAll('.rj'),n=document.getElementById('rj-n');bs.forEach(b=>b.onclick=()=>{const f=b.dataset.f;let k=0;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));cs.forEach(c=>{const on=f==='tous'||c.dataset.cat.split(' ').includes(f);c.hidden=!on;if(on)k++});n.textContent=k+(k>1?' projets affichés':' projet affiché')})}
{const F=document.querySelectorAll('#blog-page .bl-f button');F.forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.f;F.forEach(x=>x.setAttribute('aria-pressed',x===b));let n=0;document.querySelectorAll('#blog-page .bl-s').forEach(s=>{const v=f==='tous'||s.dataset.k===f;s.hidden=!v;if(v)n+=s.querySelectorAll('.bl-c').length});document.getElementById('bl-n').textContent=n+' articles'}))}
{const D=[["Votre entreprise a une fiche Google à jour (horaires, photos, services) ?", "Votre fiche Google est souvent la première chose que voient vos clients. Sans elle, vous êtes presque invisible dans votre ville.", "/blog/referencement-local-strasbourg", "Référencement local : être trouvé dans votre ville", "a"], ["Votre site apparaît quand on tape le nom de votre entreprise sur Google ?", "Si votre site ne sort pas sur votre propre nom, Google ne le connaît pas ou ne lui fait pas confiance. C’est le premier point à corriger.", "/blog/site-invisible-google", "Pourquoi mon site n’apparaît pas sur Google ?", "a"], ["Votre site s’ouvre en moins de 3 secondes sur un téléphone ?", "La plupart de vos visiteurs arrivent sur téléphone. Un site lent fait fuir les clients, et Google le classe moins bien.", "/blog/refonte-site-internet", "Votre site doit-il être refait ?", "a"], ["Votre site est inscrit sur Bing (Bing Webmaster Tools) ?", "Bing alimente Copilot et une partie des réponses des IA. Y être inscrit est gratuit et rapide.", "/blog/visibilite-bing-copilot", "Bing et Copilot : pourquoi y être visible", "a"], ["Vos clients laissent régulièrement des avis sur Google ?", "Les avis rassurent vos futurs clients et comptent beaucoup pour apparaître dans les résultats locaux.", "/blog/referencement-local-strasbourg", "Référencement local : être trouvé dans votre ville", "a"], ["Votre site explique clairement ce que vous faites, et pour qui ?", "Une IA doit comprendre votre activité en quelques lignes pour vous recommander. Si c’est flou pour elle, c’est flou pour vos clients.", "/blog/geo", "GEO : être cité par les IA", "b"], ["Vos prix, ou au moins une fourchette, sont indiqués sur votre site ?", "« Combien ça coûte ? » est l’une des premières questions posées aux IA. Sans prix sur votre site, elles citent ceux qui en affichent.", "/blog/etre-visible-chatgpt", "Comment être visible sur ChatGPT ?", "b"], ["Votre site dit en combien de temps vous intervenez ou livrez ?", "Les clients veulent savoir quand ils seront servis. Un délai clair rassure, et donne à l’IA une réponse à reprendre.", "/blog/etre-visible-chatgpt", "Comment être visible sur ChatGPT ?", "b"], ["Votre site explique comment se passe votre prestation, étape par étape ?", "Un déroulement clair enlève la peur de l’inconnu. C’est aussi le genre de passage que les IA aiment citer.", "/blog/geo", "GEO : être cité par les IA", "b"], ["Votre site dit où vous intervenez (ville, région, à distance) ?", "Beaucoup de questions posées aux IA contiennent une ville. Si votre zone n’est écrite nulle part, vous n’êtes pas dans la réponse.", "/blog/referencement-local-strasbourg", "Référencement local : être trouvé dans votre ville", "b"], ["Votre site dit comment vous contacter, et en combien de temps vous répondez ?", "Un moyen de contact visible et un délai de réponse montrent que vous êtes joignable et sérieux.", "/blog/etre-visible-chatgpt", "Comment être visible sur ChatGPT ?", "b"], ["Votre site présente vos garanties (ce qui est compris, retouches, suivi) ?", "Avant de choisir, un client veut savoir ce qui se passe s’il n’est pas satisfait. Vos garanties le rassurent.", "/blog/seo-vs-geo", "SEO vs GEO : les différences", "b"], ["Votre site dit qui vous êtes et depuis combien de temps vous exercez ?", "Les IA recommandent des entreprises qu’elles savent identifier. Votre nom, votre parcours et votre expérience les y aident.", "/blog/etre-visible-chatgpt", "Comment être visible sur ChatGPT ?", "b"], ["Des réalisations ou des avis clients sont visibles sur votre site ?", "Des preuves concrètes donnent confiance aux visiteurs, et des raisons aux IA de vous mettre en avant.", "/blog/choisir-createur-site-internet-strasbourg", "Comment choisir son créateur de site internet ?", "b"], ["Votre site répond aux questions fréquentes de vos clients (FAQ) ?", "Google et les IA mettent en avant les sites qui répondent clairement aux questions. C’est la base pour être cité.", "/blog/geo", "GEO : être cité par les IA", "b"]],f=document.getElementById('ts-f');if(f){const N=D.length,go=document.getElementById('ts-go'),res=document.getElementById('ts-res');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
function upd(){let n=0;f.querySelectorAll('fieldset').forEach((fs,i)=>{const c=fs.querySelector('input:checked');fs.classList.toggle('ok',!!c);if(c)n++});document.getElementById('ts-bar').style.setProperty('--p',n/N);document.getElementById('ts-c').textContent=n+(n>1?' réponses':' réponse')+' sur '+N;go.disabled=n<N}
f.addEventListener('change',upd);
f.addEventListener('submit',e=>{e.preventDefault();let o=0;const P={a:[0,0],b:[0,0]},L=[];D.forEach((d,i)=>{const v=(f.querySelector('input[name=q'+i+']:checked')||{}).value;P[d[4]][1]++;if(v==='oui'){o++;P[d[4]][0]++}else L.push([d,v])});const s=Math.round(o/N*100);for(const k in P){const p=Math.round(P[k][0]/P[k][1]*100);document.getElementById('ts-p'+k).style.setProperty('--p',p/100);document.getElementById('ts-v'+k).textContent=p+' / 100'}
const r=document.querySelector('#ts-res .ts-ring');r.style.setProperty('--p',s);document.getElementById('ts-n').textContent=s;
const [t,dd]=s>=80?['Très bonne base !','Votre site a de bons atouts. Quelques réglages peuvent encore vous faire gagner des clients.']:s>=50?['Des points à renforcer','Votre site est visible, mais il laisse passer des clients. Les priorités ci-dessous vous disent par où commencer.']:['Votre site passe à côté de clients','Vos futurs clients ont du mal à vous trouver. Bonne nouvelle : ces points se corrigent, un par un.'];
document.getElementById('ts-t').textContent=t;document.getElementById('ts-d').textContent=dd;
document.getElementById('ts-ph').hidden=!L.length;
document.getElementById('ts-l').innerHTML=L.map(([d,v])=>'<li class="'+(v==='nsp'?'nsp':'')+'"><b>'+(v==='nsp'?'À vérifier : ':'')+esc(d[0])+'</b><p>'+esc(d[1])+'</p><a href="'+esc(d[2])+'" target="_blank" rel="noopener">Lire : '+esc(d[3])+' ↗</a></li>').join('');
f.hidden=true;document.querySelector('#test-seo .ts-p').hidden=true;document.getElementById('ts-c').hidden=true;res.hidden=false;res.scrollIntoView({behavior:'smooth',block:'start'});res.focus({preventScroll:true})});
document.getElementById('ts-rz').addEventListener('click',()=>{f.reset();upd();f.hidden=false;document.querySelector('#test-seo .ts-p').hidden=false;document.getElementById('ts-c').hidden=false;res.hidden=true;document.getElementById('ts-q').scrollIntoView({behavior:'smooth'})});
upd()}}
const bs=document.getElementById('btn-services'),mg=document.getElementById('mega');if(bs&&mg){
const ouvre=v=>{mg.hidden=!v;bs.setAttribute('aria-expanded',v)};
bs.onclick=()=>ouvre(mg.hidden);
mg.addEventListener('click',e=>{if(e.target.closest('a'))ouvre(false)});
document.addEventListener('click',e=>{if(!mg.hidden&&!e.target.closest('#mega>div,#btn-services'))ouvre(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mg.hidden){ouvre(false);bs.focus()}});}
{const f=document.getElementById('fermer');if(f)f.onclick=()=>document.getElementById('bandeau').remove();}
const d=[...document.querySelectorAll('.diag')],o=document.getElementById('bilan');
d.forEach(c=>c.onchange=()=>{const n=d.filter(x=>x.checked).length;o.textContent=n===0?'Cochez ce qui ressemble à votre situation.':n===1?'Un point à regarder de plus près : l’audit gratuit de votre visibilité Google vous dira pourquoi.':n+' points à regarder : l’audit gratuit de votre visibilité Google vous dira par où commencer.'});

})();
/* Intégration : formulaires réels (Resend + CRM), calendrier Cal.com, réglage des cookies */
;(()=>{
const T0=Date.now();
const post=(url,data)=>fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});
const track=ev=>{try{window.gtag&&window.gtag('event',ev)}catch(e){}};
const val=(f,n)=>{const x=f.querySelector('[name="'+n+'"]');return x?String(x.value||'').trim():''};
const busy=(f,on)=>{const b=f.querySelector('button[type=submit]');if(b){b.disabled=on;b.setAttribute('aria-busy',on)}};
/* Adresse de site tapée sans « https:// » : acceptée et complétée */
const fixSite=u=>{if(u&&u.value.trim()&&!/^https?:\/\//i.test(u.value.trim()))u.value='https://'+u.value.trim()};
const valid=f=>{fixSite(f.querySelector('input[name=site]'));const bad=[...f.querySelectorAll('input,select,textarea')].find(x=>x.type!=='hidden'&&x.name!=='website'&&!x.closest('[hidden]')&&!x.checkValidity());if(bad){bad.reportValidity?bad.reportValidity():bad.focus();return false}return true};

/* Contact */
document.querySelectorAll('form.ct-f').forEach(f=>{
 const ok=f.querySelector('.ct-ok'),err=f.querySelector('.ct-err');
 f.addEventListener('submit',e=>{e.preventDefault();if(!valid(f))return;
  ok.hidden=true;err.hidden=true;busy(f,true);
  const ent=val(f,'entreprise');
  post('/api/contact',{name:(val(f,'prenom')+' '+val(f,'nom')).trim(),email:val(f,'email'),phone:val(f,'tel'),subject:val(f,'projet'),
   message:(ent?'Entreprise : '+ent+'\n\n':'')+val(f,'message'),website:val(f,'website')})
  .then(()=>{ok.hidden=false;f.reset();track('contact_submit')}).catch(()=>{err.hidden=false}).finally(()=>busy(f,false))})});

/* Audits (page Audit gratuit en deux étapes, page LinkedIn en une étape) */
const audit=(f,okSel)=>{const ok=f.querySelector(okSel);let err=f.querySelector('.ct-err');
 if(!err){err=document.createElement('p');err.className='ct-err';err.setAttribute('role','alert');err.hidden=true;err.innerHTML='L’envoi n’a pas fonctionné. Réessayez, ou écrivez-moi à <a href="mailto:contact@seokraft.fr">contact@seokraft.fr</a>.';ok.after(err)}
 f.addEventListener('submit',e=>{e.preventDefault();if(!valid(f))return;ok.hidden=true;err.hidden=true;busy(f,true);
  const src=/utm_source=linkedin/i.test(location.search)||/^\/audit-visibilite-(google|ia)/.test(location.pathname)?'linkedin':'';
  post('/api/audit',{name:val(f,'prenom'),email:val(f,'email'),url:val(f,'site'),website:val(f,'website'),t:Date.now()-T0,source:src,type:val(f,'type')})
  .then(()=>{sent(f,ok);track('audit_request')}).catch(()=>{err.hidden=false}).finally(()=>busy(f,false))})};
/* Après l'envoi : le formulaire disparaît et laisse place à une confirmation claire. */
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sent=(f,ok)=>{let host=val(f,'site');try{host=new URL(host).hostname.replace(/^www\./,'')}catch(e){}
 const mail=val(f,'email'),nm=val(f,'prenom');
 const et=f.querySelector('.a2-et');if(et)et.textContent='Demande envoyée';
 ok.innerHTML='<span class="a2-ok-ic" aria-hidden="true">✓</span><strong>C’est envoyé'+(nm?', '+esc(nm):'')+' !</strong>'
  +'<span>J’analyse '+(host?'<b>'+esc(host)+'</b>':'votre site')+' et je vous envoie votre audit à <b>'+esc(mail)+'</b> sous '+esc(f.dataset.delai||'24 heures ouvrées')+'.</span>'
  +'<span class="a2-ok-p">Pensez à regarder vos courriers indésirables si vous ne le voyez pas.</span>'
  +'<button type="button" class="a2-ok-new">Demander l’audit d’un autre site</button>';
 ok.hidden=false;f.classList.add('is-sent');
 ok.querySelector('.a2-ok-new').onclick=()=>{f.reset();f.classList.remove('is-sent');ok.hidden=true;
  const s1=f.querySelector('.a2-s1'),s2=f.querySelector('.a2-s2');if(s1)s1.hidden=false;if(s2)s2.hidden=true;
  if(et)et.textContent='Étape 1 sur 2 : votre site';const u=f.querySelector('input[name=site]');u&&u.focus()};
 ok.focus&&ok.setAttribute('tabindex','-1');ok.focus&&ok.focus()};
document.querySelectorAll('[data-a2]').forEach(f=>{const n=f.querySelector('[data-a2-next]'),s1=f.querySelector('.a2-s1'),s2=f.querySelector('.a2-s2'),et=f.querySelector('.a2-et'),u=f.querySelector('input[name=site]');
 if(n)n.onclick=()=>{fixSite(u);if(!u.value.trim()||!u.checkValidity()){u.focus();u.reportValidity&&u.reportValidity();return}s1.hidden=true;s2.hidden=false;if(et)et.textContent='Étape 2 sur 2 : vos coordonnées';const p=f.querySelector('input[name=prenom]');p&&p.focus()};
 audit(f,'.a2-ok')});
document.querySelectorAll('form.av-f').forEach(f=>audit(f,'.av-ok'));

/* Calendrier Cal.com : chargé seulement quand le visiteur le demande */
document.querySelectorAll('[data-cal]').forEach(w=>{const b=w.querySelector('button');if(!b)return;b.addEventListener('click',()=>{
 const i=document.createElement('iframe');i.title='Calendrier de réservation d’un appel avec SEOKRAFT';i.src='https://cal.com/marc-bretzner-n3gogo/appel-seokraft?embed=true&layout=month_view';i.loading='lazy';i.allow='fullscreen';i.referrerPolicy='strict-origin-when-cross-origin';
 w.innerHTML='';w.appendChild(i)})});

/* Lien « Modifier mon choix de cookies » */
document.querySelectorAll('[data-cookies]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();window.dispatchEvent(new Event('seokraft-open-cookie-settings'))}));
})();
