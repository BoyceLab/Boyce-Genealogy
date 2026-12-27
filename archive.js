'use strict';
const root='https://github.com/BoyceLab/Boyce-Genealogy', live='https://boycelab.github.io/Boyce-Genealogy/';
const $=s=>document.querySelector(s), entries=Object.entries, values=Object.values;
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const ids=s=>(s||'').trim().split(/ +/).filter(Boolean);
const paths={
 search:'<circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5.2 5.2"/>',
 pen:'<path d="M4 16 17 3a2 2 0 0 1 3 3L7 19l-5 2 2-5ZM14 6l4 4M3 16l4 4M13 21h8"/>',
 arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',
 ext:'<path d="M5 19 19 5M6 5h13v13"/>',
 save:'<path d="M6 3h12v18l-6-4-6 4Z"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 down:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
 pin:'<path d="M12 22S4.5 14.2 4.5 9a7.5 7.5 0 0 1 15 0c0 5.2-7.5 13-7.5 13z"/><circle cx="12" cy="9" r="2.5"/>',
 book:'<path d="M2 4q5-1 10 2 5-3 10-2v15q-5-1-10 2-5-3-10-2ZM12 6v15"/>'
};
const icon=(id,n=18)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">'+paths[id]+'</svg>';
const arrow=icon('arrow'), ext=icon('ext',16), count=values(sources).length;
const link=(href,title,cl='textlink')=>'<a class="'+cl+'" href="#'+href+'">'+title+' '+arrow+'</a>';
const out=(href,title,cl='textlink')=>'<a target="_blank" rel="noopener noreferrer" class="'+cl+'" href="'+esc(href)+'">'+esc(title)+' '+ext+'</a>';
const heading=(k,t,d='')=>'<div class="intro"><div class="eyebrow">'+k+'</div><h1>'+t+'</h1>'+(d?'<p>'+d+'</p>':'')+'</div>';
const section=(title,more='')=>'<div class="split"><h2>'+title+'</h2>'+more+'</div>';
const keys=Object.keys(branches), bname=k=>branches[k]?.[0]||'All branches';
const boptions=(sel='')=>'<option value="">All branches</option>'+keys.map(b=>'<option value="'+b+'" '+(sel===b?'selected':'')+'>'+bname(b)+'</option>').join('');
const filterNav=(page,selected='')=>'<div class="filters">'+['',...keys].map(k=>'<a href="#'+page+(k?'/'+k:'')+'" '+(k===selected?'aria-current="true"':'')+'>'+bname(k)+'</a>').join('')+'</div>';
const tag=t=>'<span class="tag '+(t===record?'green':t===reported?'gold':'')+'">'+esc(t)+'</span>';
const leaf=k=>'<span class="plant" style="background-position:'+keys.indexOf(k)*25+'% center" aria-hidden="true"></span>';
const details=(title,body)=>'<details><summary>'+title+'</summary>'+body+'</details>';
const searchBox=(id,pl)=>'<form class="searchbox" role="search"><label for="'+id+'" class="sr">Search by name, place, year or source</label>'+icon('search',22)+'<input type="search" id="'+id+'" maxlength="120" autocomplete="off" placeholder="'+pl+'"><button class="btn">Search</button></form>';
const grab=id=>'<button class="faint" data-copy="'+id+'">Copy citation</button>';
const ptitle=p=>p.name+' · '+p.years;
const personList=list=>'<div class="people">'+list.map(id=>{const p=people[id];return '<a href="#person/'+id+'"><div><h3>'+p.name+'</h3><small>'+p.years+' &nbsp;·&nbsp; '+p.place+'</small></div>'+tag(p.status)+arrow+'</a>'}).join('')+'</div>';
const headerLinks='<button class="plain" data-search aria-label="Search archive">'+icon('search',21)+'</button><a class="btn" href="#contribute">'+icon('pen',16)+' Contribute</a><button class="plain menu" aria-expanded="false" aria-controls="nav" aria-label="Menu" data-menu>'+icon('menu',23)+'</button>';
$('#actions').innerHTML=headerLinks;
const storageKey='Boyce-Genealogy-saved-v1';
let saved=new Set(), persistent=true;
try{saved=new Set(JSON.parse(localStorage.getItem(storageKey)||'[]').filter(id=>Object.hasOwn(sources,id)))}catch{persistent=false}
function bookmark(id){
 const yes=saved.has(id);
 return '<button class="bookmark" data-save="'+id+'" aria-pressed="'+yes+'" aria-label="'+(yes?'Unsave':'Save')+' '+esc(sources[id].title)+'" title="'+(yes?'Unsave':'Save source')+'">'+icon('save',20)+'</button>'
}
function sourceList(list){
 return '<div class="sources">'+list.map(id=>{let s=sources[id];return '<article class="source"><div><small class="meta">'+s.category+' &nbsp; · &nbsp; '+s.access+'</small><h3>'+out(s.url,s.title,'')+'</h3><p>'+s.note+'</p><div class="mini">'+grab(id)+'<a href="#contribute/source/'+s.id+'">Suggest a correction</a></div></div>'+bookmark(id)+'</article>'}).join('')+'</div>'
}
const sourceSection=(refs,b)=>section('Sources & next steps',link('library/'+b,'Browse library'))+sourceList(ids(refs));
const questionCards=(b,lim=99)=>'<div class="questions">'+questions.map((q,i)=>[q,i]).filter(([q])=>!b||q[0]===b).slice(0,lim).map(([[branch,t,d,refs,r],i])=>details('<span>'+t+'</span>','<p>'+d+'</p><div class="pills">'+ids(refs).map(id=>out(sources[id].url,sources[id].title,'pill')).join('')+'</div><div class="letter"><small>Suggested archive request</small><p>'+r+'</p><button class="faint" data-draft="'+i+'">Copy request</button></div>'+link('contribute/question/'+i,'Share a finding'))).join('')+'</div>';
function home(){
 return '<section class="hero"><div class="landscape"></div><div class="wrap"><div class="eyebrow">New York &nbsp; · &nbsp; Pennsylvania &nbsp; · &nbsp; New Jersey</div><h1>The Boyce<br>Family <em>Archive</em></h1><p>Trace five family branches through census pages, local newspapers and the places our families called home.</p>'+searchBox('heroSearch','Search names, places or years…')+'<div class="try">Try '+['Agatha Boyce','Carthage','1950 census'].map(q=>'<button data-search="'+q+'">'+q+'</button>').join('<i>·</i>')+'</div></div></section>'+
 '<div class="wrap homebody"><section>'+section('Family branches',link('tree','View family tree'))+'<div class="branchgrid">'+keys.map(k=>'<a class="branch" href="#branch/'+k+'">'+leaf(k)+'<h3>'+bname(k)+'</h3><small>'+branches[k][1]+'</small>'+arrow+'</a>').join('')+'</div></section>'+
 '<section class="feature"><div><div class="eyebrow">From the census</div><h2>Two households in 1950</h2><p>In Center Village, a tick at the foot of the census page points to one more family member. In Carthage, a misread surname nearly hides the Townes. Here’s where to look on both handwritten schedules.</p>'+link('timeline','Explore the timeline')+'</div><div>'+['boy50','town50'].map((id,i)=>'<a class="folio" target="_blank" rel="noopener noreferrer" href="'+esc(sources[id].url)+'"><span>'+icon('book',25)+'</span><div><h3>'+['Boyce family','Towne family'][i]+'</h3><small>'+['Center Village · District 4-9 · Images 13–14','Carthage · District 23-127 · Image 23'][i]+'</small></div>'+ext+'</a>').join('')+'</div></section>'+
 '<section>'+section('Open questions',link('questions','All research questions'))+questionCards('',3)+'</section>'+
 '<section class="call"><div><h2>Have a piece of the family story?</h2><p>Share a public source, a correction or a clue for review.</p></div>'+link('contribute','Contribute','btn')+'</section></div>'
}
function branch(b){
 const [name,place,subtitle,note,aliases,refs,list]=branches[b];
 return '<a class="back" href="#home">← Family branches</a><div class="branchhead">'+leaf(b)+heading(place,'The '+name+' family',note)+'</div><div class="alias">Search names &nbsp; / &nbsp; '+aliases+'</div>'+
 section('People to explore',link('tree/'+b,'View tree'))+personList(ids(list))+
 section('Open questions')+questionCards(b)+section('Places')+placePills(b)+sourceSection(refs,b)
}
function profile(id){
 const p=people[id],b=p.b[0];
 return '<a class="back" href="#branch/'+b+'">← '+bname(b)+' family</a>'+heading(p.status,p.name,p.years+' &nbsp; · &nbsp; '+p.place)+
 '<div class="read"><p>'+p.note+'</p></div><div class="actions">'+link('contribute/person/'+id,'Suggest an update','btn')+'<button class="btn light" data-print>Print this profile</button>'+link('tree/'+b,'Family tree')+'</div>'+
 (p.related?section('Related research')+'<p class="muted">These names include proposed relatives. Open a profile to check the evidence for each link.</p>'+personList(ids(p.related)):'')+sourceSection(p.refs,b);
}
function placePills(b){return '<div class="pills">'+entries(places).filter(([,p])=>p[4].includes(b)).map(([id,p])=>'<a class="pill" href="#place/'+id+'">'+icon('pin',15)+p[0]+'</a>').join('')+'</div>'}
function placesPage(b){
 return heading('Geography','Places','Find historic maps, local archives and the jurisdiction behind a place name. Map dates vary and may predate a family’s residence.')+filterNav('places',b)+'<div class="tiles">'+entries(places).filter(([,p])=>p[4].includes(b)).map(([id,p])=>'<a href="#place/'+id+'"><small class="meta">'+icon('pin',16)+' '+p[1]+'</small><h3>'+p[0]+'</h3><p>'+p[2]+'</p><span class="textlink">Maps & records '+arrow+'</span></a>').join('')+'</div>'
}
function place(id){
 const [name,area,info,refs,b]=places[id];
 return '<a href="#places" class="back">← Places</a>'+heading(area,name,info)+'<div class="pills">'+b.split('').map(k=>link('branch/'+k,bname(k)+' family','pill')).join('')+'</div>'+section('Maps & local records')+sourceList(ids(refs))
}
function when(b){
 return heading('Family chronology','Timeline','Follow the records in date order. Each event links to its source. A memorial or index can provide a date while the relationship remains open.')+filterNav('timeline',b)+'<div class="timeline">'+timeline.filter(t=>sources[t[4]].branches.includes(b)).map(([,d,t,n,id,p])=>'<article><div>'+d+'</div><div><small class="meta">'+sources[id].category+'</small><h3>'+(p?'<a href="#person/'+p+'">'+t+'</a>':t)+'</h3><p>'+n+'</p>'+out(sources[id].url,'View source')+'</div></article>').join('')+'</div>'
}

const treeGroups={
 B:[['Earlier generation to check','johnb effie','Memorials list these two as Lottie’s parents. The Bice claim for Ernest is disputed.'],['Parents of Charles','ernest lottie','Family testimony and the cemetery compilation agree on this link.'],['1950 household','charles agatha','The Colesville census identifies Charles and Agatha as husband and wife.']],
 T:[['Possible parents of Floyd Henry','danielt emma','A Woodland Cemetery lead. Check the Town spelling as well.'],['Reported father of Harold','floyd','The memorial for Harold identifies Floyd. An original record is still needed.'],['1950 household','harold christine','The Carthage schedule identifies Harold and Christine as husband and wife.']],
 M:[['Possible parents of Hiram','johnm mary','Harrisville memorials point to this couple.'],['Proposed parents of Christine','hiram nettie','Look for a household with Christine and Violet in 1925.'],['1950 household','christine harold','Census and memorial evidence support the couple.']],
 R:[['Family account of Agatha’s parents','marie thomasp','The birth and marriage records are needed to check the surname evidence.'],['1950 household','agatha charles','The census gives Agatha’s married surname. Ryan comes from family testimony.']],
 W:[['Parents of William M.','will elizabeth','Both obituaries connect the two generations.'],['Next generation','bill','His notice names the Karam connection. Details of living relatives are omitted.']],
 K:[['Earlier generation','johnk','John’s place in the family comes from family testimony. The connecting generation is kept private.']]
};
function diagram(b){
 const name=b==='M'?'Mealus & Brown':bname(b);
 return '<article class="diagram"><div class="split"><h2>'+name+'</h2>'+link('branch/'+(b==='M'?'T':b),'Branch guide')+'</div>'+treeGroups[b].map(([caption,p,n],i)=>'<div class="tier '+(i?'joined':'')+'"><small class="meta">'+caption+'</small><div class="pair">'+ids(p).map(id=>'<a href="#person/'+id+'"><strong>'+people[id].name+'</strong><small>'+people[id].years+'</small></a>').join('')+'</div><p>'+n+'</p></div>').join('')+'</article>'
}
function tree(b){
 const groups=b?(b==='T'?['T','M']:[b]):['B','R','T','M','W','K'];
 const list=values(people).filter(p=>p.b.includes(b)).sort((a,z)=>a.name.localeCompare(z.name));
 return heading('Family connections','Family tree','Read each group from earlier to later generations. The notes describe which links come from records, family accounts or possible matches. Select a name to inspect the sources.')+filterNav('tree',b)+'<div class="actions"><button class="btn light" data-index>People index ('+list.length+')</button><button class="faint" data-print>Print this view</button></div><div class="charts '+(groups.length===1?'one':'')+'">'+groups.map(diagram).join('')+'</div><div id="index">'+section('People index',link('about','How to read the evidence'))+personList(list.map(p=>p.id))+'</div>'
}
const clean=t=>String(t).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const test=(hay,q)=>q.every(word=>clean(hay).includes(word));
function results(){
 const query=$('#query').value.trim(),q=clean(query).split(' ').filter(Boolean);
 const resultGroup=(t,rows)=>rows.length?'<section><h3>'+t+' <small>('+rows.length+')</small></h3>'+rows.map(([name,detail,href])=>'<a class="hit" '+(href.startsWith('#')?'':'target="_blank" rel="noopener noreferrer" ')+'href="'+esc(href)+'"><div>'+esc(name)+'<small>'+esc(detail)+'</small></div>'+(href.startsWith('#')?arrow:ext)+'</a>').join('')+'</section>':'';
 if(!q.length){$('#matches').innerHTML='<p>Try a surname, a community or a year. Search covers the archive’s profiles, events, guides and sources.</p>'+resultGroup('Family branches',entries(branches).map(([k,b])=>[b[0],b[2],'#branch/'+k]));return}
 let html=resultGroup('People',values(people).filter(p=>test([p.name,p.place,p.aliases,p.years,p.note],q)).map(p=>[p.name,p.years+' · '+p.status,'#person/'+p.id]))+
 resultGroup('Branches',entries(branches).filter(([,b])=>test(b.slice(0,5),q)).map(([k,b])=>[b[0],b[2],'#branch/'+k]))+
 resultGroup('Places',entries(places).filter(([,p])=>test(p.slice(0,3),q)).map(([k,p])=>[p[0],p[1],'#place/'+k]))+
 resultGroup('Timeline',timeline.filter(t=>test([t.slice(0,4),sources[t[4]].category],q)).map(t=>[t[2],t[1],'#timeline/'+sources[t[4]].branches[0]]))+
 resultGroup('Sources',values(sources).filter(s=>test([s.title,s.note,s.category],q)).map(s=>[s.title,s.category+' · '+s.access,s.url]));
 $('#matches').innerHTML=html||'<p>No matching entries. Try the last name alone, a different spelling or a nearby town.</p>'+link('library','Browse all sources')+' '+link('contribute','Share a new lead')
}
function openSearch(q=''){
 $('#quick').innerHTML=searchBox('query','Name, town, year or keyword');
 $('#query').value=q;results();$('#searchModal').showModal();$('#query').focus();$('#searchModal').scrollTop=0;
}
let currentList=[];
function library(b='',onlySaved=false){
 return heading('Research desk',onlySaved?'Saved sources':'Research library',onlySaved?'Saved links stay in this browser. Export a CSV with citations, notes and space for your findings.':'Browse '+count+' records, maps and research resources. Use the bookmark on any entry to build a reading list. Some collections require a login, library card, payment or an archive request.')+
 '<div class="toolstrip"><label class="wide">Search sources<input id="sourceQuery" type="search" placeholder="Title, location, name, file number…"></label><label>Branch<select id="byBranch">'+boptions(b)+'</select></label><label>Record type<select id="byType"><option value="">All types</option>'+[...new Set(values(sources).map(s=>s.category))].sort().map(c=>'<option>'+c+'</option>').join('')+'</select></label><label>Access<select id="byAccess"><option value="">All access</option>'+[...new Set(values(sources).map(s=>s.access))].sort().map(c=>'<option>'+c+'</option>').join('')+'</select></label></div>'+
 '<div class="actions" id="libraryActions"></div><div id="catalog"></div>'
}
function renderLibrary(){
 const b=$('#byBranch').value, type=$('#byType').value, access=$('#byAccess').value, q=clean($('#sourceQuery').value).split(' '), onlySaved=page==='saved';
 const order=['boy50','town50','meal22','ctm','ag','ce','bill','ed','wh','roster','flower','mar','c50','plan'];
 currentList=[...order,...Object.keys(sources).filter(x=>!order.includes(x))].filter(id=>{
  let s=sources[id];return (!onlySaved||saved.has(id))&&s.branches.includes(b)&&(!type||s.category===type)&&(!access||s.access===access)&&test([s.title,s.note,s.category,s.url],q)
 });
 $('#libraryActions').innerHTML='<b role="status">'+currentList.length+(currentList.length===1?' source':' sources')+'</b><button class="faint" data-clear>Clear filters</button>'+link(onlySaved?'library':'saved',onlySaved?'All sources':'Saved ('+saved.size+')')+(currentList.length?'<button data-csv class="btn light">'+icon('down',16)+' Export CSV</button>':'');
 $('#catalog').innerHTML=currentList.length?sourceList(currentList):'<p class="read">'+(onlySaved&&!saved.size?'Your reading list is empty. Choose the bookmark beside a source to save it here.':'No sources match all the selected filters. Try a broader search.')+'</p>'
}
function cite(s){return s.title+'. '+s.note+' '+s.url+' (reviewed 27 December 2026).'}
function download(filename,body,mime){
 const url=URL.createObjectURL(new Blob([body],{type:mime})),a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)
}
function exportCsv(){
 const rows=[['Source','Branches','Type','Access','URL','Research note','Citation','Search date','Result or negative finding','Next action'],...currentList.map(id=>{const s=sources[id];return [s.title,s.branches.split('').map(bname).join(', '),s.category,s.access,s.url,s.note,cite(s),'','','']})];
 download('Boyce-research-log.csv','\ufeff'+rows.map(row=>row.map(v=>'"'+v.replace(/"/g,'""')+'"').join(',')).join('\r\n'),'text/csv;charset=utf-8')
}
function contribute(type,id){
 const subject=type==='person'?people[id]?.name:type==='source'?sources[id]?.title:type==='question'?questions[id]?.[1]:'';
 const url=root+'/issues/new?template=family-record.yml'+(subject?'&title='+encodeURIComponent('[Archive] '+subject):'');
 return heading('Community research','Contribute to the archive','Send a public record, flag a transcription error or suggest a relationship for review.')+
 '<div class="read"><h2>'+(subject?esc(subject):'A good submission starts with a source')+'</h2><p>Give the name as written, the event, town and date, plus a stable link or a precise citation. Include the page, image or line and explain what the record adds or contradicts.</p><p><strong>GitHub issues are public as soon as you submit.</strong> Omit living people’s details, contact information, private documents, identification numbers and DNA results. Cite copyrighted material with a link and a short description.</p><p>Use a GitHub account to complete the form. A submission opens an issue for review. Only a maintainer can change the archive.</p><div class="actions">'+out(url,'Open contribution form','btn')+out(root+'/issues','View issues')+'</div></div>'+
 section('Working without a GitHub account?')+'<p>Save the blank worksheet, then share it privately with the family researcher. Downloading the worksheet sends nothing.</p><button class="btn light" data-sheet>'+icon('down')+' Download worksheet</button>'
}
function about(){
 return heading('Editorial notes','About this archive','This independent family history project starts with five surnames and follows the evidence wherever a record points.')+
 '<div class="read"><h2>How to read the evidence</h2><p><b>In the records</b> means that a census schedule or published notice explicitly identifies the person or relationship. Dates and other facts may still need verification.</p><p><b>Family account</b> preserves a relationship or name supplied by relatives. A <b>likely match</b> combines several consistent details. A <b>research lead</b> is a candidate to check before extending a branch.</p><p>Multiple entries on the same memorial website may repeat one contributor’s work. Record the underlying document, compare dates and places, and write down contradictions. Two copies of one obituary count as one account.</p><h2>What stays private</h2><p>This public edition omits recent generations and personal details of living relatives. Historical sources can name additional family members. Submit only public historical evidence. Use the GitHub form for a correction or removal request and refer to the page without repeating personal details.</p><p>Search runs here in the browser. Bookmarks use this site’s local browser storage. There are no embedded analytics or third-party fonts. GitHub hosts the site. Outside links open on other services with their own privacy practices.</p><h2>Using the archive</h2><p>Copy a citation from a profile or export the filtered research library as a CSV. The source notes distinguish a lead from a document. Check access conditions and reuse rights with each holding institution.</p><p>The landscape and botanical illustrations are AI-generated decorations. They do not depict a documented family property, a coat of arms or a specific settlement. Cormorant Garamond is distributed under the <a href="OFL.txt">SIL Open Font License</a>.</p>'+link('contribute','Suggest a change')+'</div>'
}

let page='', timer;
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('on');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('on'),2700)}
async function copy(text){
 try{await navigator.clipboard.writeText(text);toast('Copied to clipboard')}catch{window.prompt('Copy this text',text)}
}
function closeNav(){$('header').classList.remove('open');$('[data-menu]').setAttribute('aria-expanded','false')}
function route(){
 const [r,k,more]=location.hash.slice(1).split('/'),b=keys.includes(k)?k:'';
 page=r||'home';
 if($('#searchModal').open)$('#searchModal').close();closeNav();
 const render={home,tree:()=>tree(b),branch:()=>b&&branch(b),person:()=>Object.hasOwn(people,k)&&profile(k),places:()=>placesPage(b),place:()=>Object.hasOwn(places,k)&&place(k),timeline:()=>when(b),questions:()=>heading('Research agenda','Open questions','Each question includes sources to try and a short request you can copy for an archive or library.')+filterNav('questions',b)+questionCards(b),library:()=>library(b),saved:()=>library(b,true),about,contribute:()=>contribute(k,more)};
 const html=Object.hasOwn(render,page)&&render[page]();
 if(!html){location.replace('#home');return}
 $('#main').innerHTML=page==='home'?html:'<div class="wrap inner">'+html+'</div>';
 if($('#catalog'))renderLibrary();
 document.title=page==='home'?'The Boyce Family Archive':$('h1').textContent+' | Boyce Genealogy';
 const active=({branch:'tree',person:'tree',place:'places',saved:'library',questions:'library'})[page]||page;
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 window.scrollTo(0,0);$('#main').focus({preventScroll:true})
}
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.querySelector('#heroSearch'))openSearch($('#heroSearch').value);else results()});
document.addEventListener('input',e=>{if(e.target.id==='query')results();if(e.target.closest('.toolstrip'))renderLibrary()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){closeNav();if($('#searchModal').open){e.preventDefault();$('#searchModal').close()}}
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.target.matches('input,textarea,select')&&!$('#searchModal').open){e.preventDefault();openSearch()}
});
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');
 if(!el){if(e.target===$('#searchModal'))$('#searchModal').close();return}
 if(el.tagName==='A'){closeNav();if(el.hash&&el.getAttribute('href').startsWith('#')&&$('#searchModal').open)$('#searchModal').close();return}
 const d=el.dataset;
 if('menu'in d){const o=$('header').classList.toggle('open');el.setAttribute('aria-expanded',o);return}
 if('search'in d)openSearch(d.search);
 if('close'in d)$('#searchModal').close();
 if('copy'in d)copy(cite(sources[d.copy]));
 if('draft'in d)copy(questions[d.draft][4]);
 if('index'in d)$('#index').scrollIntoView();
 if('print'in d)window.print();
 if('csv'in d)exportCsv();
 if('clear'in d){document.querySelectorAll('.toolstrip input,.toolstrip select').forEach(e=>e.value='');renderLibrary()}
 if('sheet'in d)download('Boyce-contribution.txt','Boyce Family Archive\nHistorical records of deceased individuals only.\n\nBranch and subject\n\nProposed update or correction\n\nEvidence and conflicting information\n\nAuthor, collection, record title, date, locality, page or image, stable URL\n\nDate consulted\n\nArchive link\n'+live+location.hash+'\n','text/plain');
 if('save'in d){
  const id=d.save;
  if(saved.has(id))saved.delete(id);else saved.add(id);
  try{localStorage.setItem(storageKey,JSON.stringify([...saved]))}catch{persistent=false}
  if($('#catalog'))renderLibrary();else el.outerHTML=bookmark(id);
  document.querySelector('[data-save="'+id+'"]')?.focus({preventScroll:true});
  toast((saved.has(id)?'Saved to your reading list':'Removed from reading list')+(persistent?'':' · This visit only'))
 }
});
window.addEventListener('hashchange',route);
route();
