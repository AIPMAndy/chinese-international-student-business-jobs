(()=>{'use strict';
 const en=()=>document.documentElement.lang==='en';
 const menu=document.querySelector('.menu-button'),nav=document.querySelector('.navlinks');
 if(menu&&nav){
   const mobile=window.matchMedia('(max-width:700px)');
   const isOpen=()=>menu.getAttribute('aria-expanded')==='true';
   const setOpen=open=>{menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)};
   menu.addEventListener('click',()=>setOpen(mobile.matches&&!isOpen()));
   nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
   document.addEventListener('keydown',event=>{
     if(event.key==='Escape'&&mobile.matches&&isOpen()){
       event.preventDefault();setOpen(false);menu.focus();
     }
   });
   const header=menu.closest('.nav');
   if(header)header.addEventListener('focusout',event=>{
     if(isOpen()&&event.relatedTarget&&!header.contains(event.relatedTarget))setOpen(false);
   });
   mobile.addEventListener('change',()=>setOpen(false));
 }
 document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{const key=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;document.querySelectorAll('.route[data-key]').forEach(card=>{card.hidden=key!=='all'&&card.dataset.key!==key;if(!card.hidden)count++});const status=document.querySelector('#filter-status');if(status)status.textContent=en()?count+" roles shown":`显示 ${count} 条职能路线。`; }));
 const copy=document.querySelector('#copy-wechat'),copyStatus=document.querySelector('#copy-status');
 if(copy)copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('AIPMAndy');copyStatus.textContent=en()?'WeChat ID copied · AIPMAndy':'已复制微信号：AIPMAndy'}catch{copyStatus.textContent=en()?'Copy manually · AIPMAndy':'请手动复制微信号：AIPMAndy'}});
 const input=document.querySelector('#guide-search'),results=document.querySelector('#search-results'),status=document.querySelector('#search-status'),clear=document.querySelector('#clear-guide-search');
 let timer;
 if(input&&results&&status){

    // The index is a local file. An unavailable index must not look like an empty search.
    // The guide index is much bigger than the UI. Request it only for a search.
    let loading=false,failed=false;
    function indexUnavailable(){
      if(Array.isArray(window.GUIDE_SEARCH) && window.GUIDE_SEARCH.length) return false;
      if(!input.value.trim())return false;
      if(!loading && !failed){
        loading=true;
        const script=document.createElement('script');
        const finish=()=>{
          script.remove();
          loading=false;
          failed=!Array.isArray(window.GUIDE_SEARCH)||!window.GUIDE_SEARCH.length;
          results.setAttribute('aria-busy','false');
          render();
        };
        script.src='assets/search-index.js';
        script.onload=finish;
        script.onerror=finish;
        document.head.append(script);
      }
      const english=en();
      results.replaceChildren();
      results.setAttribute('aria-busy',String(loading));
      status.textContent=loading
        ? (english?'Loading the search index…':'正在加载搜索索引…')
        : (english?'Search is unavailable. Retry or browse the chapters below.':'搜索索引未能加载。请重试，或直接从目录阅读。');
      if(loading)return true;
      const again=document.createElement('button');
      again.type='button';again.dataset.retry='';
      again.textContent=english?'Retry search':'重新加载搜索';
      again.addEventListener('click',()=>{
        failed=false;
        input.focus({preventScroll:true});
        render();
      });
      results.append(again);
      return true;
    }
   const render=()=>{
     if(indexUnavailable())return;
     clearTimeout(timer);
     results.replaceChildren();
     const q=input.value.trim().toLocaleLowerCase();
     if(clear)clear.disabled=!q;
     if(!q){status.textContent=en()?'Search by role, region or case.':'可搜索职能、地区、案例和准备方法。';return;}
     const entries=Array.isArray(window.GUIDE_SEARCH)?window.GUIDE_SEARCH:[];
     const synonyms={consulting:'咨询',sales:'销售',finance:'金融',marketing:'市场',operations:'运营',analyst:'分析',germany:'德国',interview:'面试',cash:'现金'};
     const found=entries.filter(entry=>(entry.title+' '+entry.text).toLocaleLowerCase().includes(synonyms[q]||q));
     const matches=found.slice(0,15);
     status.textContent=en()?(found.length?found.length+' matches · showing up to 15 Chinese sources':'No matches. Try Analyst, SQL or a Chinese keyword.'):found.length?`找到 ${found.length} 条相关内容${found.length>15?'（显示前 15 条）':''}。`:'没有匹配内容，试试“咨询”“德国”“毕业”或“现金”。';
     for(const entry of matches){
       const li=document.createElement('li'),a=document.createElement('a'),p=document.createElement('p');
       a.href=entry.href;
       a.textContent=entry.title;
       const idx=entry.text.toLocaleLowerCase().indexOf(q);
       const begin=Math.max(0,idx-30);
       p.textContent=(begin?'…':'')+entry.text.slice(begin,begin+135)+'…';
       li.append(a,p);results.append(li);
     }
   };
   document.addEventListener('guide-language',()=>{render();const current=document.querySelector('[data-filter][aria-pressed=true]');if(current)current.click();});
   input.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(render,120);if(clear)clear.disabled=!input.value.trim();});
   if(clear)clear.addEventListener('click',()=>{input.value='';render();input.focus();});
 }
})();

// Reading companion
// Bilingual reading guide. Keep the original article, citations and downloads intact.
(() => {
  'use strict';
  const $ = (sel, scope=document) => scope.querySelector(sel);
  const all = (sel, scope=document) => Array.from(scope.querySelectorAll(sel));
  const main = $('main');
  if (!main || $('.front') || $('.reading-tools')) return;
  const records = {
  "cases--01-consulting--answer": [
    "How the fee changes profit",
    "The current 10,000 deliveries bring in ¥40 each. One percentage point of commission costs ¥4,000 a month. Moving from 25% to 15% adds ¥40,000 to the current ¥60,000 profit if order volume and all other costs hold. What could invalidate that assumption?",
    "cases--01-consulting--brief.html",
    "Revisit the brief"
  ],
  "cases--01-consulting--brief": [
    "Why did profit fall?",
    "A fictional restaurant handled 20,000 orders in each month. Management wants monthly operating profit back to ¥100,000 within three months. Compare dine-in and delivery revenue after food, packaging and commission. Deduct fixed costs once, then recommend what to change first.",
    "cases--01-consulting--answer.html",
    "Check the calculation"
  ],
  "cases--01-consulting--printable-data": [
    "Consulting · printable data",
    "Turn a broad question into a decision. In the restaurant case, compare the profit per order across two channels and recommend a first action.",
    "",
    ""
  ],
  "cases--01-consulting--readme": [
    "Consulting · practice",
    "Turn a broad question into a decision. In the restaurant case, compare the profit per order across two channels and recommend a first action.",
    "",
    ""
  ],
  "cases--01-consulting--rubric": [
    "Consulting · rubric",
    "Turn a broad question into a decision. In the restaurant case, compare the profit per order across two channels and recommend a first action.",
    "",
    ""
  ],
  "cases--02-finance-accounting--answer": [
    "Finance and accounting · answer",
    "Choose a task such as reviewing a credit decision or checking a set of accounts. Write down the figures, assumptions and checks that support your conclusion.",
    "",
    ""
  ],
  "cases--02-finance-accounting--audit-exercise": [
    "Finance and accounting · audit exercise",
    "Choose a task such as reviewing a credit decision or checking a set of accounts. Write down the figures, assumptions and checks that support your conclusion.",
    "",
    ""
  ],
  "cases--02-finance-accounting--brief": [
    "Finance and accounting · brief",
    "Choose a task such as reviewing a credit decision or checking a set of accounts. Write down the figures, assumptions and checks that support your conclusion.",
    "",
    ""
  ],
  "cases--02-finance-accounting--credit-exercise": [
    "Finance and accounting · credit exercise",
    "Choose a task such as reviewing a credit decision or checking a set of accounts. Write down the figures, assumptions and checks that support your conclusion.",
    "",
    ""
  ],
  "cases--02-finance-accounting--printable-data": [
    "Finance and accounting · printable data",
    "Choose a task such as reviewing a credit decision or checking a set of accounts. Write down the figures, assumptions and checks that support your conclusion.",
    "",
    ""
  ],
  "cases--02-finance-accounting--readme": [
    "Finance and accounting · practice",
    "Choose a task such as reviewing a credit decision or checking a set of accounts. Write down the figures, assumptions and checks that support your conclusion.",
    "",
    ""
  ],
  "cases--02-finance-accounting--rubric": [
    "Finance and accounting · rubric",
    "Choose a task such as reviewing a credit decision or checking a set of accounts. Write down the figures, assumptions and checks that support your conclusion.",
    "",
    ""
  ],
  "cases--02-finance-accounting--valuation-exercise": [
    "Finance and accounting · valuation exercise",
    "Choose a task such as reviewing a credit decision or checking a set of accounts. Write down the figures, assumptions and checks that support your conclusion.",
    "",
    ""
  ],
  "cases--03-marketing--decision_template": [
    "Marketing and brand · decision template",
    "Name an audience and define one behavior you want to change. Propose a budget and an observable sign that the campaign worked.",
    "",
    ""
  ],
  "cases--03-marketing--printable-data": [
    "Marketing and brand · printable data",
    "Name an audience and define one behavior you want to change. Propose a budget and an observable sign that the campaign worked.",
    "",
    ""
  ],
  "cases--03-marketing--readme": [
    "Marketing and brand · practice",
    "Name an audience and define one behavior you want to change. Propose a budget and an observable sign that the campaign worked.",
    "",
    ""
  ],
  "cases--04-operations--printable-data": [
    "Operations and supply chain · printable data",
    "Trace one order from request to delivery. Find a bottleneck and explain the trade-off between cost and service quality.",
    "",
    ""
  ],
  "cases--04-operations--readme": [
    "Operations and supply chain · practice",
    "Trace one order from request to delivery. Find a bottleneck and explain the trade-off between cost and service quality.",
    "",
    ""
  ],
  "cases--05-analytics--memo_template": [
    "Business analytics · memo template",
    "Define the population, denominator and time window before comparing results. Write a short decision memo and include one alternative explanation.",
    "",
    ""
  ],
  "cases--05-analytics--printable-data": [
    "Business analytics · printable data",
    "Define the population, denominator and time window before comparing results. Write a short decision memo and include one alternative explanation.",
    "",
    ""
  ],
  "cases--05-analytics--readme": [
    "Business analytics · practice",
    "Define the population, denominator and time window before comparing results. Write a short decision memo and include one alternative explanation.",
    "",
    ""
  ],
  "cases--06-sales--discovery_template": [
    "Sales and partnerships · discovery template",
    "Prepare three questions about the buyer’s needs. End with a specific next step, an owner and a date.",
    "",
    ""
  ],
  "cases--06-sales--printable-data": [
    "Sales and partnerships · printable data",
    "Prepare three questions about the buyer’s needs. End with a specific next step, an owner and a date.",
    "",
    ""
  ],
  "cases--06-sales--readme": [
    "Sales and partnerships · practice",
    "Prepare three questions about the buyer’s needs. End with a specific next step, an owner and a date.",
    "",
    ""
  ],
  "content--00-start": [
    "Choose a function",
    "Pick a task you would enjoy doing each week. Find two listings that ask for it and note what the team would actually expect you to produce.",
    "content--01-function-choice.html",
    "Compare roles"
  ],
  "content--01-function-choice": [
    "Read a job description",
    "Circle the decisions, outputs and constraints in two descriptions. Compare them before choosing a job title.",
    "content--02-evidence-plan.html",
    "Plan a work sample"
  ],
  "content--02-evidence-plan": [
    "Build a work sample",
    "Choose one claim on your résumé. Back it with a small deliverable, explain your role and state how another person could check it.",
    "",
    ""
  ],
  "content--03-applications": [
    "Application materials",
    "Use one project to answer a specific requirement. Link to your work, identify your part and remove sensitive details.",
    "",
    ""
  ],
  "content--04-assessments": [
    "Interview practice",
    "Give your recommendation first, then explain your assumptions and how new evidence could change it.",
    "",
    ""
  ],
  "content--05-special-situations": [
    "Special situations",
    "List which requirements you can document and which need confirmation. Write one concrete question for each unresolved point.",
    "",
    ""
  ],
  "content--06-tracking-review": [
    "Track and review",
    "Record the stage you reached, the feedback you received and one change to test with your next application.",
    "",
    ""
  ],
  "content--regions--01-north-america": [
    "North America",
    "Pick one employer and one location. Check the graduation window, role requirements and language expectations separately. Keep a dated link to the original wording.",
    "",
    ""
  ],
  "content--regions--02-europe": [
    "Europe",
    "Pick one employer and one location. Check the graduation window, role requirements and language expectations separately. Keep a dated link to the original wording.",
    "",
    ""
  ],
  "content--regions--03-asia": [
    "Asia and the Middle East",
    "Pick one employer and one location. Check the graduation window, role requirements and language expectations separately. Keep a dated link to the original wording.",
    "",
    ""
  ],
  "content--regions--04-oceania": [
    "Oceania",
    "Pick one employer and one location. Check the graduation window, role requirements and language expectations separately. Keep a dated link to the original wording.",
    "",
    ""
  ],
  "content--regions--05-china-return": [
    "Returning to China",
    "Pick one employer and one location. Check the graduation window, role requirements and language expectations separately. Keep a dated link to the original wording.",
    "",
    ""
  ],
  "content--routes--01-consulting": [
    "Consulting",
    "Turn a broad question into a decision. In the restaurant case, compare the profit per order across two channels and recommend a first action.",
    "cases--01-consulting--brief.html",
    "Try the case"
  ],
  "content--routes--02-finance-accounting": [
    "Finance and accounting",
    "Choose a task such as reviewing a credit decision or checking a set of accounts. Write down the figures, assumptions and checks that support your conclusion.",
    "cases--02-finance-accounting--readme.html",
    "Open the case"
  ],
  "content--routes--03-marketing-brand": [
    "Marketing and brand",
    "Name an audience and define one behavior you want to change. Propose a budget and an observable sign that the campaign worked.",
    "cases--03-marketing--readme.html",
    "Open the case"
  ],
  "content--routes--04-operations-supply-chain": [
    "Operations and supply chain",
    "Trace one order from request to delivery. Find a bottleneck and explain the trade-off between cost and service quality.",
    "cases--04-operations--readme.html",
    "Open the case"
  ],
  "content--routes--05-business-analytics": [
    "Business analytics",
    "Define the population, denominator and time window before comparing results. Write a short decision memo and include one alternative explanation.",
    "cases--05-analytics--readme.html",
    "Open the case"
  ],
  "content--routes--06-sales-bd": [
    "Sales and partnerships",
    "Prepare three questions about the buyer’s needs. End with a specific next step, an owner and a date.",
    "cases--06-sales--readme.html",
    "Open the case"
  ],
  "sources-workbench": [
    "Check a source",
    "Search for an employer or a reference such as BS09. Narrow the list by source type, review the original dates and export the matching notes as a Chinese TXT checklist.",
    "",
    ""
  ]
};
  const labels = {
  "跳到正文": "Skip to content",
  "跳转到正文": "Skip to content",
  "主导航": "Navigation",
  "主要导航": "Navigation",
  "菜单": "Menu",
  "目录": "Menu",
  "首页": "Home",
  "个人官网": "Personal site",
  "公司官网": "Company site",
  "搜索": "Search",
  "清空筛选": "Clear filters",
  "全部类型": "All types",
  "核验来源": "Sources",
  "验证记录": "Verification notes",
  "复制微信号": "Copy WeChat ID",
  "微信 AIPMAndy": "WeChat AIPMAndy",
  "可编辑模板": "Editable templates",
  "下载 PDF ↗": "PDF ↗",
  "下载 PDF ↓": "PDF ↓",
  "下载": "Download",
  "打开章节导航": "Browse chapters",
  "章节导航": "Chapters",
  "阅读目录": "Contents",
  "复制": "Copy",
  "上一步": "Previous",
  "下一步": "Next",
  "标记已读": "Mark as read",
  "已读 · 取消标记": "Mark as unread",
  "已读": "Read",
  "下载可编辑源文件": "Download editable source",
  "搜索关键词": "Search terms",
  "示例": "Example",
  "中国留学生 · 商科求职": "Business careers",
  "职能路线": "Roles",
  "地区入口": "Regions",
  "案例训练": "Practice",
  "免费下载": "Downloads",
  "来源核验": "Sources",
  "攻略目录": "Contents",
  "从这里开始": "Start here",
  "六条职能路线": "Six career paths",
  "地区与申请入口": "Locations",
  "材料、面试与调整": "Apply and review",
  "展开攻略目录": "Browse the guide",
  "下载 PDF 与模板": "Get the PDF and templates",
  "下载可编辑正文": "Get the editable file",
  "来源与边界": "Sources and scope",
  "来源、日期与适用边界": "Sources and dates",
  "项目范围": "Scope",
  "搜索机构、国家或编号": "Employer, location or ID",
  "来源类型": "Source type",
  "岗位原文": "Job listings",
  "雇主项目": "Employer programs",
  "面试评估": "Interview assessments",
  "政府官方": "Government",
  "学校官方": "Universities",
  "资格要求": "Eligibility",
  "仅显示原记录中的优先复核项": "Show priority checks only",
  "清空条件": "Clear filters",
  "下载当前核验 TXT": "Export Chinese notes · TXT",
  "继续显示 25 条记录": "Show 25 more records",
  "例如：Amazon、英国、BS09": "Try Amazon or BS09",
  "核验工作台": "Source review"
};
  const siteKey = 'chinese-international-student-business-jobs';
  const file = location.pathname.split('/').pop().replace(/\.html$/, '');
  const note = records[file];
  const back = $('header a[href*="index.html"]');
  const base = back ? back.getAttribute('href').split('#')[0] : 'index.html';
  const target = '#routes';
  const languageKey = siteKey + ':locale';
  const shared = new URLSearchParams(location.search).get('lang');
  let preference;
  try { preference = sessionStorage.getItem(languageKey+':visit') || localStorage.getItem(languageKey); } catch {}
  let english = (['en','zh'].includes(shared) ? shared : preference || (/^zh/i.test(navigator.language)?'zh':'en')) === 'en';
  function node(tag, cls, text) {
    const e=document.createElement(tag);
    if (cls) e.className=cls;
    if (text) e.textContent=text;
    return e;
  }
  const words=[], attrs=[];
  // The brand name, byline and filter text already supply the visible control names.
  for(const el of all('header a.brand[aria-label],header a.wordmark[aria-label],button#filter-reset[aria-label]')){
    if (el.textContent.trim()) el.removeAttribute('aria-label');
  }
  const edit = (n, text) => { if (n && text && n.data.trim()!==text) words.push([n,n.data,n.data.replace(n.data.trim(),()=>text)]); };
  const translated = new Map();
  const save = (n,text) => {if (n) translated.set(n,text);};
  const firstText = el => el && Array.from(el.childNodes).find(n=>n.nodeType===3 && n.data.trim());
  function collect(scope) {
    const walk = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const n=walk.currentNode, label=n.data.trim();
      if(!label || n.parentElement.closest('script,style,code,pre,.reading-tools,[data-source-text]'))continue;
      if(n.parentElement.closest('article.prose,.reading-main .prose,article.article,article.reader') &&
         !n.parentElement.closest('nav,summary,.page-tools,.mobile-contents,.mobile-chapters,.chapter-nav,.page-links,.reader-next,button,label,select,.audit-controls'))continue;
      if(Object.hasOwn(labels,label)) save(n,labels[label]);
    }
  }
  collect(document.body);
  for(const el of all('[placeholder],[aria-label],button[title],a[title]')){
    for (const key of ['aria-label','placeholder','title']) {
      const zh=el.getAttribute(key);
      if (zh && Object.hasOwn(labels,zh)) attrs.push([el,key,zh,labels[zh]]);
    }
  }
  const chapterLinks = 'aside a,.mobile-chapters a,.mobile-contents a,.chapter-nav a,.chapter-list a,.pager a,.page-links a,.chapter-pagination a,.reader-next a';
  for (const link of all(chapterLinks)){
    if(!link.hasAttribute('href') || link.origin!==location.origin)continue;
    const slug=link.pathname.split('/').pop().replace(/\.html$/, '');
    const title=records[slug]?.[0];
    if(!title)continue;
    const n=firstText($('strong',link)||link);
    if(!n)continue;
    const num=n.data.trim().match(/^\d{2}/)?.[0];
    const marker=n.data.includes('←')?'← ':'';
    save(n,marker+(num?num+' · ':'')+title+(n.data.includes('→')?' →':''));
  }
  const extra = [];
  function summary(title,action,href,cta) {
    const card=node('section','reading-task');
    card.lang='en';
    card.append(node('div','reading-title',title), node('p','',action));
    if(href && cta){
      const next=node('a','reading-next',cta+' →');
      next.setAttribute('href',href);card.append(next);
    }
    return card;
  }
  const home = node('a','reading-home');
  home.setAttribute('href',base+target);
  const tools=node('div','reading-tools');
  const bar=node('div','reading-bar');
  const language=node('button','reading-switch');
  language.type='button';
  bar.append(home,language);
  const source=node('span','reading-source','Full guide and source notes in Chinese.');
  source.lang='en';
  const intro=note && !file.startsWith('stage-') && summary(...note);
  tools.append(bar);
  if(intro)tools.append(intro);
  tools.append(source);
  const parent=main;
  parent.prepend(tools);
  for (const article of all('article.prose,.reading-main .prose,.article,#reading,.prose .content')) article.lang='zh-CN';

  for(const [n,text] of translated)edit(n,text);
  const show=()=>{
    tools.lang=english?'en':'zh-CN';
    home.textContent=english?'← Explore all roles':'← 返回职能目录';
    language.lang=english?'zh-CN':'en';
    language.textContent=english?'中文':'EN · English';
    source.hidden=!english || !source.textContent;
    if(intro)intro.hidden=!english;
    for(const [n,zh,en] of words) {
      n.data=english?en:zh;
    }
    for(const [el,key,zh,en] of attrs)el.setAttribute(key,english?en:zh);
    for(const part of extra)part(english);
    for(const el of all('header,aside,nav,.mobile-chapters,.mobile-contents,.step,.page-heading,.page-head,.chapter-list,.reading-top,.reading-tools,.mobile-cta,.reader-next,.reading-banner,form:not([method="dialog"])'))el.lang=english?'en':'zh-CN';
    for(const el of all('a[download],a[href$=".pdf"],a[href$=".zip"],a[href$=".xlsx"],a[href$=".csv"],a[href$=".md"]')){
      if(!el.href || el.origin!==location.origin || el.classList.contains('reading-next') || el.closest('header') && el.textContent.includes('PDF') && !el.hasAttribute('download')) continue;
      const hint=$('.file-language',el);
      if(hint){hint.hidden=!english;continue;}
      const ext=el.pathname.toLowerCase();
      if(!/\.(pdf|zip|xlsx|csv|md)$/.test(ext)) continue;
      const info=node('span','file-language', /resume-en\.md/.test(ext)?'English':/source|src\.zip/.test(ext)?'Code + Chinese docs':/\.zip/.test(ext)?'Includes Chinese files':'Chinese');
      info.lang='en';info.hidden=!english;
      el.append(info);
    }
  };
  language.addEventListener('click',()=>{
    english=!english;
    try {
      localStorage.setItem(languageKey, english?'en':'zh');
      sessionStorage.setItem(languageKey+':visit',english?'en':'zh');
    } catch {}
    if(shared){
      const url=new URL(location.href);url.searchParams.delete('lang');history.replaceState(history.state,'',url);
    }
    show();
  });
  show();
})();
