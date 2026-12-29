import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
let req=createRequire(import.meta.url),markedPath;
try{markedPath=req.resolve('marked')}catch{req=createRequire(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES||'', 'resolve.cjs'));markedPath=req.resolve('marked')}
const {marked}=await import(pathToFileURL(markedPath).href);
const OUT=path.join(ROOT,'dist');
const AUTHOR='AI酋长Andy';
const AUTHOR_TITLE='流量 AI 联合创始人、星觉 AI 创始人';
const SITE_BASE='https://aipmandy.github.io/chinese-international-student-business-jobs/';
const OG_IMAGE=SITE_BASE+'assets/social-preview.png';
fs.mkdirSync(OUT,{recursive:true});fs.mkdirSync(path.join(OUT,'read'),{recursive:true});
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function walk(dir){if(!fs.existsSync(dir))return [];return fs.readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(dir,x.name)):[path.join(dir,x.name)]);}
const read=p=>fs.readFileSync(path.join(ROOT,p),'utf8');
const exists=p=>fs.existsSync(path.join(ROOT,p));
const rel=p=>path.relative(ROOT,p).replaceAll('\\','/');
const sources=walk(path.join(ROOT,'research')).filter(p=>/sources-.*\.json$/.test(p)).flatMap(p=>JSON.parse(fs.readFileSync(p,'utf8')));
const seen=new Set();const allSources=sources.filter(s=>{if(seen.has(s.id))throw new Error('Duplicate source ID '+s.id);seen.add(s.id);return true});
allSources.sort((a,b)=>a.id.localeCompare(b.id,undefined,{numeric:true}));
const srcmd=['# 来源、日期与适用边界','','版本：1.0｜核对日期：2026-11-13。核对日期表示本次读取日期，不是网页发布日期；未载明发布日期时记作未标示。岗位样本用于能力与申请条件研究，不能当作仍在招的职位清单。规则有生效日期时，以正文所列时间和官方现行页面为准。','','## 使用来源的方法','','先看适用国家、身份与具体岗位，再看支持的结论。原始招聘页证明该职位的要求，不能推出雇主全部岗位或市场成功率。官方项目目录证明入口存在，不等于某批次开放。政府工作资格入口也不能证明任意读者符合条件。','','本册的训练安排、打分权重和模拟数据为原创教学设计，不属于政府规则或雇主内部评分。没有可公开且可核实的客户材料，因此本版本不使用真实客户成功案例。',''];
for(const s of allSources){srcmd.push(`## ${s.id} · ${s.title}`,``, `来源：[原始页面](${s.url})`, ``, `核对：${s.checked||'2026-11-13'}｜发布：${s.published||'未确认'}${s.updated?'｜页面更新：'+s.updated:''}｜类型：${s.type||s.source_type||'官方来源'}｜适用：${s.scope||'见原文'}`,``, `支持内容：${s.claim||s.supports||'见对应章节的引用与说明。'}`,``, `限制：${s.limitation||s.limitations||'只适用于来源明确列出的对象；申请前重新核对。'}`,``);}
fs.writeFileSync(path.join(ROOT,'SOURCES.md'),srcmd.join('\n'));
fs.writeFileSync(path.join(ROOT,'research','sources.json'),JSON.stringify(allSources,null,2)+'\n');
const routeMeta=[
 {key:'consulting',num:'01',name:'咨询与专业服务',file:'content/routes/01-consulting.md',desc:'从问题定义走到可辩护的建议。区分战略、实施、交易与风险服务。',output:'决策备忘录 · 案例面试',case:'cases/01-consulting/README.md',caseName:'门店利润为什么下降',caseDesc:'从渠道数据、成本和备选方案，形成可计算、能被追问的经营建议。'},
 {key:'finance',num:'02',name:'金融、会计与财务',file:'content/routes/02-finance-accounting.md',desc:'区分投融资、信贷、FP&A、核算与审计，把每一种工作说清楚。',output:'财务模型 · 核验与风险',case:'cases/02-finance-accounting/README.md',caseName:'利润、现金与财务证据',caseDesc:'做预算差异和现金勾稽，再练审计异常、信贷判断与估值。'},
 {key:'marketing',num:'03',name:'市场与品牌',file:'content/routes/03-marketing-brand.md',desc:'连接消费者洞察、品牌选择、传播预算和可验证的效果。',output:'营销方案 · 增量验证',case:'cases/03-marketing/README.md',caseName:'广告归因不等于新增收入',caseDesc:'比较历史投放和随机试验，算清贡献、增量与预算决策。'},
 {key:'operations',num:'04',name:'运营与供应链',file:'content/routes/04-operations-supply-chain.md',desc:'在库存、交期、成本与服务之间作取舍，安排交付与异常处理。',output:'供需计划 · 执行与回退',case:'cases/04-operations/README.md',caseName:'如何补货，才不会越卖越缺',caseDesc:'用逐周需求、到货与供应选项，比较采购组合和缺货风险。'},
 {key:'analytics',num:'05',name:'商业与经营分析',file:'content/routes/05-business-analytics.md',desc:'先定义数据，再解释变化。让分析支撑具体经营决定。',output:'SQL与分析 · 业务建议',case:'cases/05-analytics/README.md',caseName:'整体下降，渠道却都变好了',caseDesc:'检查漏斗与 cohort，拆开构成变化，说明分析不能证明什么。'},
 {key:'sales',num:'06',name:'销售与商务拓展',file:'content/routes/06-sales-bd.md',desc:'研究客户、发现需求、识别决策链，并推进双方认可的下一步。',output:'发现对话 · 商机判断',case:'cases/06-sales/README.md',caseName:'谁才是值得推进的客户',caseDesc:'阅读客户与管道记录，做资格判断、价值解释与发现式对话。'}
];
const regionMeta=[
 {file:'content/regions/01-north-america.md',name:'北美',desc:'美国、加拿大、墨西哥。分别核对毕业实习、雇主许可与招聘入口。'},
 {file:'content/regions/02-europe.md',name:'欧洲',desc:'英国、爱尔兰、德国、法国、荷兰、瑞士、南欧、北欧与中东欧；保留当地语言和国别差异。'},
 {file:'content/regions/03-asia.md',name:'亚洲',desc:'港澳台、日本、韩国、新加坡、东南亚及海湾地区。国籍、毕业地与雇主条件分别核验。'},
 {file:'content/regions/04-oceania.md',name:'大洋洲',desc:'澳大利亚、新西兰。分清毕业生资格、实际入职条件与规则生效日期。'},
 {file:'content/regions/05-china-return.md',name:'回国申请',desc:'校招与社招、应届生口径、学历材料、到岗日期和中文专业表达。'}
];
const common=['content/00-start.md','content/01-function-choice.md','content/02-evidence-plan.md','content/03-applications.md','content/04-assessments.md','content/05-special-situations.md','content/06-tracking-review.md'];
const sections=[{title:'从这里开始',files:common.slice(0,3)},{title:'六条职能路线',files:routeMeta.map(x=>x.file)},{title:'地区与申请入口',files:regionMeta.map(x=>x.file)},{title:'材料、面试与调整',files:common.slice(3)},{title:'案例练习包',files:routeMeta.map(x=>x.case)},{title:'模板与依据',files:['templates/README.md','SOURCES.md','research/DEDUP.md']}];
const mdFiles=[...new Set([...walk(path.join(ROOT,'content')),...walk(path.join(ROOT,'cases')),...walk(path.join(ROOT,'templates'))].filter(p=>p.endsWith('.md')).map(rel).concat(['SOURCES.md','research/DEDUP.md',...['VERIFY.md','research/FACT-CHECK.md','PUBLISH.md','DEPLOYMENT.md','CONTRIBUTING.md'].filter(exists)]))];
const slug=f=>f.replace(/\.md$/,'').replaceAll('/','--').toLowerCase();
const pageMap=new Map(mdFiles.map(f=>[f,'read/'+slug(f)+'.html']));
const titles=new Map(mdFiles.map(f=>[f,(read(f).match(/^#\s+(.+)$/m)||[])[1]||path.basename(f)]));
const url=f=>pageMap.get(f)||'files/'+f;
const getTitle=f=>titles.get(f)||f;
function navlinks(prefix=''){return `<a href="${prefix}index.html#routes">职能路线</a><a href="${prefix}index.html#regions">地区入口</a><a href="${prefix}index.html#cases">案例训练</a><a href="${prefix}index.html#downloads">免费下载</a><a href="${prefix}sources-workbench.html">来源核验</a>`;}
function head(title,description,prefix='',homepage=false,route=''){
  const canonical=SITE_BASE+(homepage?'':route||'index.html');
  const guide=homepage ? `<link rel="alternate" type="text/plain" href="${e(SITE_BASE)}llms.txt" title="AI 阅读指南"><link rel="help" href="for-agents.html" title="只读示例与来源"><link rel="stylesheet" href="example-note.css">` : '';
  const pageName=title+' · '+AUTHOR;
  const ld=JSON.stringify({'@context':'https://schema.org','@type':'WebPage',name:title,url:canonical,inLanguage:'zh-CN',isAccessibleForFree:true,dateModified:homepage?'2026-12-29':'2026-11-15',author:{'@type':'Person',name:AUTHOR,url:'https://metaver.vip/'},publisher:{'@type':'Organization',name:'星觉科技',url:'https://www.a6no1.cn/'}}).replaceAll('<','\\u003c');
  const seo='<link rel="canonical" href="'+e(canonical)+'">'+'<meta name="robots" content="'+(route==='404.html'?'noindex,follow':'index,follow')+'">'+'<meta property="og:type" content="'+(homepage?'website':'article')+'">'+'<meta property="og:title" content="'+e(pageName)+'">'+'<meta property="og:description" content="'+e(description)+'">'+'<meta property="og:url" content="'+e(canonical)+'">'+'<meta property="og:image" content="'+e(OG_IMAGE)+'">'+'<meta property="og:image:width" content="1280">'+'<meta property="og:image:height" content="640">'+'<meta name="twitter:card" content="summary_large_image">'+'<meta name="twitter:image" content="'+e(OG_IMAGE)+'">'+'<script type="application/ld+json">'+ld+'</script>';
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f7f7f1"><title>${e(title)} · ${e(AUTHOR)}</title>${seo}${guide}<meta name="description" content="${e(description)}"><link rel="icon" href="${prefix}assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${prefix}assets/style.css"><script defer src="${prefix}assets/app.js"></script>${homepage?'<meta property="og:image:alt" content="商科案例集 · Business Cases"><meta name="twitter:image:alt" content="商科案例集 · Business Cases"><link rel="stylesheet" href="assets/field.css"><script defer fetchpriority="high" blocking="render" src="assets/field.js"></script>':''}</head><body><a class="skip" href="#main">跳到正文</a>${homepage?`<header id="deskbar"><div class="bar-line"><a class="wordmark" href="index.html"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v16h16V4zM9 4v16M15 4v16M4 10h16"/></svg><span data-en="Business Cases">商科案例集</span></a>
<nav id="main-nav" aria-label="主导航"><a href="#routes"><span data-en="Roles">职能路线</span></a><a href="#regions"><span data-en="Regions">地区</span></a><a href="#cases"><span data-en="Practice">案例训练</span></a><a href="#find"><span data-en="Search">搜索</span></a><a href="#downloads"><span data-en="Downloads">下载</span></a><a href="sources-workbench.html"><span data-en="Sources">来源</span></a></nav>
<div class="bar-tools"><button type="button" class="locale" lang="en" data-locale>EN</button><button type="button" data-id class="wechat"><span data-en="WeChat">微信</span> <b>AIPMAndy</b><svg width="14" height="14" viewBox="0 0 16 16" stroke="currentColor" fill="none" aria-hidden="true"><rect x="6" y="5" width="8" height="9" rx="1.4"/><path d="M4 11H2V2h8v1"/></svg></button>
<button class="drawer menu-button" aria-controls="main-nav" aria-expanded="false" aria-label="菜单" type="button"><svg width="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M1 6h18M1 14h18"/></svg></button></div></div></header>`:`<header class="top"><div class="wrap nav"><a class="brand" href="${prefix}index.html">ANDY / CAREER NOTES<small>中国留学生 · 商科求职</small></a><button class="menu-button" type="button" aria-expanded="false" aria-controls="main-nav">菜单</button><nav id="main-nav" class="navlinks" aria-label="主要导航">${navlinks(prefix)}</nav></div></header>`}`;}
function footer(prefix=''){return `<footer><div class="wrap footer-grid"><div>作者：${AUTHOR} · 微信 AIPMAndy<br>版本 1.0 / 2026-11-13 · 原创内容 CC BY 4.0 · 网站代码 MIT</div><div><a href="https://metaver.vip/">个人官网</a><a href="https://www.a6no1.cn/">公司官网</a><a href="${prefix}${url('SOURCES.md')}">来源与边界</a><a href="${prefix}${url('research/DEDUP.md')}">项目范围</a>${exists('VERIFY.md')?`<a href="${prefix}${url('VERIFY.md')}">验证记录</a>`:''}</div></div></footer></body></html>`;}
function navDocs(prefix,current=''){return sections.map(s=>`<h2>${e(s.title)}</h2>${s.files.filter(exists).map(f=>`<a ${current===f?'class="current" aria-current="page"':''} href="${prefix}${url(f)}">${e(getTitle(f).replace(/^\d+[.、｜\s]+/,''))}</a>`).join('')}`).join('');}
function transformMd(f){let rendered=marked.parse(read(f),{gfm:true,breaks:false});rendered=rendered.replace(/<a href="([^\"]+)"/g,(match,href)=>{if(/^(https?:|mailto:|#)/.test(href))return match;let [target,fragment]=href.split('#');let resolved=path.posix.normalize(path.posix.join(path.posix.dirname(f),decodeURI(target)));const mapped=pageMap.get(resolved);const targetHref=mapped?'../'+mapped:'../files/'+resolved;return `<a href="${e(targetHref+(fragment?'#'+fragment:''))}"`;});rendered=rendered.replace(/<table>/g,'<div class="table-wrap" tabindex="0" role="region" aria-label="可横向滚动的数据表"><table>').replace(/<\/table>/g,'</table></div>');let idx=0;rendered=rendered.replace(/<h([23])>(.*?)<\/h\1>/g,(_,level,body)=>`<h${level} id="section-${++idx}">${body}</h${level}>`);return rendered;}
for(const f of mdFiles){const title=getTitle(f);const content=transformMd(f);fs.writeFileSync(path.join(OUT,url(f)),head(title,'商科留学生求职实操：'+title+'。按职能、地区、案例和能力证据完成练习。','../',false,url(f))+`<main id="main" class="wrap"><div class="article-shell"><aside class="side" aria-label="攻略目录">${navDocs('../',f)}</aside><article class="prose"><details class="mobile-contents"><summary>展开攻略目录</summary><nav>${navDocs('../',f)}</nav></details><div class="article-meta">免费完整正文 · 版本 1.0 · 核对日期 2026-11-13</div>${content}<div class="article-end"><a class="button" href="../index.html#downloads">下载 PDF 与模板</a><a class="button secondary" href="../files/${e(f)}" download>下载可编辑正文</a></div></article></div></main>`+footer('../'));}
const regionMatrix=exists('research/region-matrix.json')?JSON.parse(read('research/region-matrix.json')):[];
const matrix=Array.isArray(regionMatrix)?regionMatrix:regionMatrix.regions||[];
const mainDocCount=common.length+routeMeta.length+regionMeta.length;
const sourceCount=new Set(allSources.map(x=>x.url)).size;
const home=head('中国留学生商科岗位求职保姆级攻略','六条职能路线，按地区核验招聘入口与工作资格。完整中文攻略、可做案例、可编辑模板与精美 PDF 免费开放。','',true)+
`<main id="main"><div class="wrap"><section class="front ledger">
<div class="mast"><span>BUSINESS CASEBOOK</span><span data-en="International students · Business careers">中国留学生 · 商科求职</span><a class="practice-jump" href="#rehearsal"><span data-en="Profit drill">利润速算</span> <span aria-hidden="true">↓</span></a></div>
<div class="brief"><h1 id="exercise-start" tabindex="-1"><span data-en="One business case.">用一道商科题，</span><br><span data-en="A real work sample.">做出岗位证据。</span></h1>
<div class="links"><a class="go" href="#routes"><span data-en="Explore six roles">选我的职能</span><span aria-hidden="true"> ↗</span></a><a class="" href="read/content--00-start.html"><span data-en="Start here">读入门指南</span><span aria-hidden="true"> ↗</span></a><a class="" href="downloads/business-careers-guide.pdf"><span data-en="Guide PDF">下载 PDF</span><span aria-hidden="true"> ↗</span></a></div></div>
<div class="paper">
<div class="problem"><div class="code">01 / <span data-en="CONSULTING · RETAIL">咨询 · 门店经营</span></div>
<h2><span data-en="Same sales.">订单没少，</span><br><span data-en="Where did the profit go?">利润去哪儿了？</span></h2>
<p data-en="Both months sold 20,000 orders at ¥40 each. Half now come through delivery apps. Can a lower commission alone bring monthly profit back to ¥100,000?">两个月都卖了 2 万单，每单 40 元。本月一半来自外卖。只调整平台佣金，月利润能回到 10 万吗？</p>
<div class="links"><a class="" href="read/cases--01-consulting--brief.html"><span data-en="Read the brief">打开题面</span><span aria-hidden="true"> ↗</span></a><a class="" href="read/cases--01-consulting--answer.html"><span data-en="Check the answer">对照答案</span><span aria-hidden="true"> ↗</span></a></div></div>
<div class="accounts">
<div class="graph-title"><span data-en="Monthly operating profit">月经营利润</span><span>RMB / ¥</span></div>
<div class="chart-row"><span data-en="Prior">上期</span><i style="width:87.5%"></i><b>140,000</b></div>
<div class="chart-row"><span data-en="Now">本期</span><i id="profit-bar" style="width:37.5%"></i><b id="profit">60,000</b></div>
<label for="fee"><span data-en="Delivery commission">本期外卖佣金率</span><output id="rate" for="fee">25%</output></label>
<input type="range" id="fee" min="0" max="35" step="1" value="25">
<div class="ledger-foot"><p class="fine" role="status" id="gap"><span data-en="¥40,000 below target">距离目标还差 ¥40,000</span></p>
<button data-en="Reset to 25%" type="button" id="reset-rate">恢复 25%</button></div>
</div></div><div class="subnote"><span data-en="All other costs held at current levels. Source chapters in Chinese.">按案例本期成本计算，其他条件不变。</span><button type="button" class="pass" data-pass><svg viewBox="0 0 24 24" width="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 14l6-6M14 13l3-3a4 4 0 1 0-6-6L8 7M10 11l-3 3a4 4 0 1 0 6 6l3-3"/></svg><span data-en="Share calculation">分享这次试算</span></button></div>
</section>
<section id="rehearsal" class="rehearse margin" aria-labelledby="case-question" tabindex="-1">
  <div class="review-grid">
    <div class="case-heading">
      <div class="review-label"><i aria-hidden="true"></i><span data-en="CASE 01 / MARGIN CHECK">案例 01 / 利润复核</span></div>
      <div id="case-context"></div>
      <p id="case-received" hidden><span data-en="You opened a shared exercise. The setup is the same. The answer is yours.">你打开了别人分享的练习。题目相同，答案由你选择。</span></p>
      <p id="case-invalid" role="status" hidden><span data-en="Some settings are missing or expired. Check the example above and choose again.">部分设置缺失或已失效。请核对上方示例，再重新选择。</span></p>
      <h2 id="case-question"><span data-en="Business cases and profit practice">商科案例与利润试算</span></h2>
      <a class="adjust" href="#exercise-start"><span data-en="Edit the example">返回调整示例</span> ↑</a>
    </div>
    <div class="case-body">
      <noscript>练习需要浏览器启用 JavaScript。下方指南仍可阅读。<br>Enable JavaScript for practice or keep reading the guide below.</noscript>
      <div id="case-choices" hidden role="group" aria-labelledby="case-question">
        <button type="button" data-answer="0" aria-pressed="false"><b aria-hidden="true">A</b><span></span></button>
        <button type="button" data-answer="1" aria-pressed="false"><b aria-hidden="true">B</b><span></span></button>
      </div>
      <p id="case-cue" hidden><span data-en="Pick an answer for an explanation and a free debrief.">选一项查看理由，免费保存复盘。</span></p>
      <div id="case-outcome" hidden>
        <div id="review-detail" tabindex="-1">
          <strong id="case-mark"></strong>
          <p id="case-why"></p>
          <p><b><span data-en="Try this">接下来</span></b> <span id="case-next"></span></p>
        </div>
        <div class="result-tools">
          <button type="button" id="save-review"><span data-en="Download notes">下载复盘 TXT</span></button>
          <button type="button" id="send-review"><span data-en="Copy exercise link">复制练习链接</span></button>
        </div>
        <p id="share-safe"><span data-en="Only the example settings travel with the link. Your answer and notes stay private.">链接仅含示例设置，不含你的答案或咨询内容。</span></p>
        <p id="case-status" role="status"></p>
        <div class="coaching-line">
          <p><span data-en="Want to turn this exercise into an interview story?">想把这次练习讲成自己的面试案例？</span></p>
          <button type="button" id="open-brief"><span data-en="Prepare a coaching brief">准备求职咨询提纲</span> →</button>
        </div>
      </div>
    </div>
  </div>
</section>
<aside id="worked-example" aria-labelledby="worked-question">
<div><p class="note-topic"><span data-en="Consulting · Case interview">咨询 · 案例面试</span></p>
<h2 id="worked-question"><span data-en="How can monthly profit fall by RMB 80,000 on flat order volume?">订单没少，怎么解释月利润少了 8 万元？</span></h2>
<p class="note-answer"><span data-en="In this exercise, apply the prior contribution margins to the channel mix, then account for ingredients, commissions and labour. Each reduces profit by RMB 20,000, taking it from RMB 140,000 to 60,000. This reconciles the gap without proving causation.">在这道模拟题里，先按上期单均贡献计算渠道变化，再算食材、佣金和人工。四项各少赚 2 万元，月利润从 14 万元降到 6 万元。这个顺序解释了账面差额，具体原因还要调查。</span></p>
<div class="note-links"><a href="for-agents.html"><span data-en="Review steps and sources">查看步骤与来源</span> ↗</a><a href="task.json"><span data-en="Read-only JSON sample">只读示例 JSON</span></a></div></div>
</aside>
<dialog id="coaching" class="margin" aria-labelledby="brief-title" aria-describedby="brief-intro">
  <div class="sheet-body">
    <div class="sheet-top"><span>ANDY / <span data-en="CAREER COACHING">求职咨询</span></span><button type="button" id="close-brief"><span data-en="Close">关闭</span> ×</button></div>
    <h2 id="brief-title"><span data-en="What would you like to ask?">先整理你想问的问题</span></h2>
    <p id="brief-intro"><span data-en="Optional paid coaching covers project storytelling and mock interviews. Confirm scope, fees and timing separately. Practice and downloads stay free.">可付费请导师帮你梳理项目经历或准备模拟面试。服务范围、费用与时间需另行确认。练习和下载一直免费。</span></p>
    <div class="brief-topic"><span data-en="Turning a margin analysis into a business case">把利润拆解写成商科案例</span></div>
    <form id="brief-form" novalidate>
      <label for="brief-goal"><span data-en="What would you like to improve?">你想改进什么？</span></label>
      <select id="brief-goal"><option value="resume" data-en="A project on my résumé">简历中的项目经历</option><option value="practice" data-en="Mock interview and feedback">模拟面试与反馈</option></select>
      <label for="brief-question"><span data-en="Target role and one question">目标岗位和一个具体问题</span></label>
      <p id="brief-hint"><span data-en="Use 6–180 characters. Omit names, phone numbers, IDs and confidential information.">6 至 180 个字符。请勿填姓名、电话、证件号或公司机密。</span></p>
      <textarea id="brief-question" rows="3" required maxlength="180" aria-describedby="brief-hint brief-error" autocomplete="off"></textarea>
      <p id="brief-error" role="alert"></p>
      <button class="brief-go" type="submit"><span data-en="Preview brief">预览提纲</span></button>
    </form>
    <div id="brief-output" hidden>
      <label for="brief-preview"><span data-en="Coaching brief · Not sent">咨询提纲 · 尚未发送</span></label>
      <textarea id="brief-preview" rows="6" readonly></textarea>
      <button class="brief-go" type="button" id="copy-brief"><span data-en="Copy brief">复制提纲</span></button>
    </div>
    <div class="brief-reach"><button type="button" id="brief-contact"><span data-en="Copy WeChat ID">复制微信号</span> <b>AIPMAndy</b></button>
      <a href="https://metaver.vip/services" target="_blank" rel="noopener noreferrer"><span data-en="See coaching services">查看服务说明</span> ↗</a>
    </div>
    <p id="brief-update" role="status"></p>
    <p class="private-note"><span data-en="Send the brief to Andy yourself if you want a consultation. This page sends nothing and takes no payment. Closing clears the draft.">如需咨询，请自行将提纲发给 Andy。本站不发送、不收款，关闭窗口即清空草稿。</span></p>
  </div>
</dialog>
<section id="routes" class="section"><div class="section-head"><div><p class="eyebrow">01 / CHOOSE YOUR FUNCTION</p><h2>六种职能，选一份工作样本。</h2></div><p>专业相同，可以做完全不同的工作。按你想解决的问题选择入口，继续对照真实 JD。</p></div><div class="filters" aria-label="按职能筛选"><button class="filter" data-filter="all" aria-pressed="true">全部路线</button>${routeMeta.map(r=>`<button class="filter" data-filter="${r.key}" aria-pressed="false">${e(r.name.split('与')[0])}</button>`).join('')}</div><p id="filter-status" class="visually-hidden" aria-live="polite">显示 6 条职能路线。</p><div class="route-grid">${routeMeta.map(r=>`<div class="route" data-key="${r.key}"><span class="num">ROUTE ${r.num}</span><h3>${r.name}</h3><p>${r.desc}</p><div class="result">${r.output}<br><a href="${url(r.file)}">进入这条路线 <span aria-hidden="true">→</span></a></div></div>`).join('')}</div></section>
<section class="section split"><div><p class="eyebrow">02 / EVIDENCE BEFORE APPLICATION</p><h2>每一步，留下能检查的成果。</h2><ol class="steps"><li><strong>确认你能通过哪个入口申请</strong><span>毕业时间、工作资格、语言与雇主条件分别核对。</span></li><li><strong>用岗位要求检验现有经历</strong><span>把本人动作、证据、缺口和下一步写进表格。</span></li><li><strong>完成对应职能的工作样本</strong><span>有数据、有计算、有取舍，能解释结论的边界。</span></li><li><strong>带着记录进入下一轮</strong><span>保存提交版本和真实反馈，每次调整一个主要问题。</span></li></ol><a href="${url('content/01-function-choice.md')}">查看完整职能选择方法 →</a></div><div class="note-panel"><span class="label">真实岗位研究 / 2026-11-13</span><h3>同样叫 Analyst，<br>工作可能完全不同。</h3><div class="job-note"><strong>McKinsey / Business Analyst</strong><p>研究、分析与建议交付；办公室当地语言需要单独核对。</p><a href="https://www.mckinsey.com/careers/search-jobs/jobs/businessanalyst-15136">官方岗位原文 ↗</a></div><div class="job-note"><strong>Amazon / Business Analyst Intern</strong><p>SQL 与经营分析；美国该批次明确不提供签证担保。</p><a href="https://www.amazon.jobs/en/jobs/10575250/business-analyst-intern-summer-2027">官方岗位原文 ↗</a></div><div class="job-note"><strong>P&G / Brand Manager Graduate Entry</strong><p>德国样本同时要求英语与德语，材料要求包括成绩证明。</p><a href="https://pg.wd5.myworkdayjobs.com/1000/job/Brand-Manager---Graduate-Entry--m-f-d-_R000153296">官方岗位原文 ↗</a></div><p class="meta">以上是能力与条件样本。申请前重新确认在招状态，不外推到其他办公室或岗位。</p></div></section>
<section id="regions" class="section"><div class="section-head"><div><p class="eyebrow">03 / READ THE LOCAL RULES</p><h2>地区不同，路径分别核实。</h2></div><p>按国家与地区查招聘入口、时间窗口、材料和资格。已核实规则、待确认条件和覆盖缺口分开写明。</p></div><div class="regions">${regionMeta.map(r=>`<div class="region-row"><h3>${r.name}</h3><p>${r.desc}</p><a href="${url(r.file)}">查看路径 →</a></div>`).join('')}</div><p class="meta" style="margin-top:18px">非洲、南美洲不在本册范围；入口覆盖不代表每个国家都已研究全部职能。</p></section>
<section id="cases" class="section"><div class="section-head"><div><p class="eyebrow">04 / PRACTISE THE WORK</p><h2>拿到题目，先独立做一遍。</h2></div><p>先独立做，再对照答案。全部为教学模拟，含可编辑数据、算式、评分与追问，不代表客户经历或商业业绩。</p></div><div class="case-grid">${routeMeta.map(r=>`<div class="case-card"><span class="num">${r.num}</span><div><h3>${r.caseName}</h3><p>${r.caseDesc}</p><a href="${url(r.case)}">打开题目与答案 →</a></div></div>`).join('')}</div></section>
<section class="section" id="find"><div class="section-head"><div><p class="eyebrow">05 / FIND YOUR NEXT STEP</p><h2>查你现在卡住的问题。</h2></div></div><div class="search-box"><label for="guide-search" class="visually-hidden">搜索攻略</label><div class="search-control"><input id="guide-search" type="search" placeholder="搜索：无当地实习、德国、案例面试、现金、毕业空档…" autocomplete="off"><button id="clear-guide-search" class="clear-search" type="button" aria-controls="search-results" disabled>清空搜索</button></div><p id="search-status" class="meta" aria-live="polite">可搜索职能、地区、案例和准备方法。</p><ul id="search-results" class="search-results"></ul></div><div class="contents-list">${common.slice(2).map(f=>`<a href="${url(f)}">${e(getTitle(f))} →</a>`).join('')}<a href="sources-workbench.html">进入 101 条官方来源核验工具 →</a><a href="${url('SOURCES.md')}">查看全部来源、日期与边界 →</a></div></section>
<section id="downloads" class="section"><div class="download-area"><div class="section-head"><div><p class="eyebrow" style="color:#a8bca6">06 / KEEP THE COMPLETE KIT</p><h2>下载，然后开始做。</h2></div><p>正文、模板与练习完整开放。无需登录，也不需要先添加微信。</p></div><div class="download-list"><div class="download-item"><h3>完整 PDF</h3><p>独立书册排版，含目录、职能导航、案例、填写示例与来源。</p><a href="downloads/business-careers-guide.pdf" download>下载 PDF ↓</a></div><div class="download-item"><h3>可编辑工作簿</h3><p>七张表：职能选择、岗位研究、能力证据、行动、申请、复盘与资格。</p><a href="downloads/business-job-workbook.xlsx" download>下载 Excel ↓</a></div><div class="download-item"><h3>模板与案例包</h3><p>Markdown、CSV、SQL 与完整题解，可修改、可复算。</p><a href="downloads/templates-and-cases.zip" download>下载练习包 ↓</a></div></div><a href="downloads/repository-source.zip" download>下载完整项目源码 ZIP ↓</a> · <a href="${url('templates/README.md')}">先看模板用法</a></div><div class="publication-note">正式 GitHub 仓库与 GitHub Pages 已公开上线；完整 PDF、Excel、案例包和源码均可下载。<a href="https://github.com/AIPMAndy/chinese-international-student-business-jobs">查看开源仓库</a> · <a href="https://aipmandy.github.io/chinese-international-student-career-guide/">留学生求职总攻略</a> · <a href="https://aipmandy.github.io/chinese-international-student-product-jobs/">产品岗位攻略</a> · <a href="https://aipmandy.github.io/chinese-international-student-ai-jobs/">AI 技术岗位攻略</a></div></section>
<section class="contact"><div><p class="eyebrow">OPTIONAL / 作者咨询服务</p><h3>围绕你的具体情况，做一次判断。</h3><p>职业方向判断、申请材料诊断、面试陪跑。免费内容可独立使用，咨询不承诺录用或薪资。</p></div><div><p><strong>${AUTHOR}</strong><br>${AUTHOR_TITLE} · 星觉科技 · 北京<br>微信：AIPMAndy<br>联系时注明：地区、毕业时间、目标职能和卡点。</p><div class="contact-links"><button id="copy-wechat" class="copy" type="button">复制微信 AIPMAndy</button><a class="button secondary" href="https://metaver.vip/">个人官网 ↗</a><a class="button secondary" href="https://www.a6no1.cn/">公司官网 ↗</a><a class="button secondary" href="https://metaver.vip/services">咨询与陪跑 ↗</a></div><p id="copy-status" class="copy-status" aria-live="polite"></p></div></section></div><div class="byline"><div><strong data-en="By Andy">作者 Andy</strong><button data-id type="button"><span data-en="Copy WeChat">复制微信</span> <b>AIPMAndy</b></button></div>
<div><a href="https://metaver.vip/"><span data-en="Personal site">个人官网</span> ↗</a><a href="https://www.a6no1.cn/"><span data-en="Company site">公司官网</span> ↗</a><a href="https://x.com/AIPMAndy">X @AIPMAndy ↗</a><a href="https://github.com/AIPMAndy/chinese-international-student-business-jobs">GitHub ↗</a><a href="llms.txt"><span data-en="AI guide (Chinese)">AI 阅读指南</span> ↗</a></div></div>
<div id="notice-line" aria-live="polite" role="status"></div>
<dialog id="manual"><form method="dialog"><label><span></span><input type="text" readonly></label><button value="close"><span data-en="Close">关闭</span></button></form></dialog></main>`+footer();
fs.writeFileSync(path.join(OUT,'index.html'),home);

const SOURCE_TYPES={employer_jd:'岗位原文',employer_program:'雇主项目',employer_assessment:'面试评估',government:'政府官方',university:'学校官方',qualification:'资格要求'};
const needsReview=s=>/404|已截止|过期|失效|冲突|未确认|无可提取|直接打开|不可访问|页面空壳/i.test(s.limitation||'');
const evidence=allSources.map(s=>({...s,priority:needsReview(s)}));
const sourceCards=evidence.map(s=>'<article class="source-record" data-id="'+e(s.id)+'"><div class="source-meta"><b>'+e(s.id)+'</b> · '+e(SOURCE_TYPES[s.type]||s.type)+(s.priority?' · <span class="source-risk">原记录限制需优先复核</span>':'')+'</div><h2>'+e(s.title)+'</h2><p class="source-date">历史核对：<time datetime="'+e(s.checked||'')+'">'+e(s.checked||'未登记')+'</time> · 发布：'+e(s.published||'未确认')+'</p><div class="source-field"><strong>适用范围</strong><p>'+e(s.scope||'见原文')+'</p></div><div class="source-field"><strong>支持内容</strong><p>'+e(s.claim||s.supports||'需核实')+'</p></div><div class="source-field source-limit"><strong>证据限制</strong><p>'+e(s.limitation||s.limitations||'申请前重新核对')+'</p></div><a href="'+e(s.url)+'" target="_blank" rel="noopener noreferrer">打开原始来源 ↗</a></article>').join('');
const sourceJson=JSON.stringify(evidence).replaceAll('<',String.fromCharCode(92)+'u003c');
let sourceHead=head('官方来源复核工作台','按岗位、政府、雇主项目和学校来源检索 101 条历史证据，下载官方原文核验清单。','',false,'sources-workbench.html');
sourceHead=sourceHead.replace(/<script type="application\/ld\+json">([^<]*)<\/script>/,(_,body)=>{const ld=JSON.parse(body);ld.citation=[...new Set(allSources.map(s=>s.url))];ld.dateModified='2026-11-19';return '<script type="application/ld+json">'+JSON.stringify(ld).replaceAll('<',String.fromCharCode(92)+'u003c')+'</script>';});
sourceHead=sourceHead.replace('</head>','<script defer src="assets/source-workbench.js"></script></head>');
const sourcePage=sourceHead+'<main id="main" class="wrap source-desk"><section class="source-intro"><p class="eyebrow">SOURCE DESK / OFFICIAL EVIDENCE</p><h1>查证据，<br>不要猜岗位。</h1><p class="source-lead">搜索雇主、地区、职责与资格信息。原记录核于 2026-11-13，本页的检索与风险标签<strong>并不代表实时招聘或签证状态</strong>。</p><div class="source-totals"><span><strong>'+evidence.length+'</strong> 条历史记录</span><span><strong>'+new Set(evidence.map(s=>s.url)).size+'</strong> 个去重官方 URL</span><span><strong>'+evidence.filter(s=>s.priority).length+'</strong> 条依据历史限制优先复核</span></div></section><section class="source-tool" aria-label="来源检索"><h2>核验工作台</h2><div class="source-controls"><label>搜索机构、国家或编号<input id="source-search" type="search" placeholder="例如：Amazon、英国、BS09" autocomplete="off"></label><label>来源类型<select id="source-type"><option value="all">全部类型</option>'+Object.entries(SOURCE_TYPES).map(([k,v])=>'<option value="'+e(k)+'">'+e(v)+'</option>').join('')+'</select></label><label class="source-checkbox"><input id="source-priority" type="checkbox">仅显示原记录中的优先复核项</label></div><div class="source-actions"><button class="button secondary" id="source-reset" type="button">清空条件</button><button class="button" id="source-export" type="button">下载当前核验 TXT</button></div><p class="source-warning">“优先复核”按历史记录中的 404、截止、未确认、访问限制等文本标记，不说明今日网页仍异常，也可能漏掉需要复核的资料。</p><p id="source-status" role="status" aria-live="polite">准备筛选…</p></section><section aria-label="官方来源" class="source-results"><div id="source-grid" class="source-grid">'+sourceCards+'</div><button id="source-more" class="source-more" type="button" hidden>继续显示 25 条记录</button></section><section class="source-next"><h2>核查后再决定</h2><p>必须打开官方原文，核对今天的岗位批次、适用地区、身份资格和截止日期。单个 JD 不代表雇主所有职位；教学模拟不是工作经历。</p><p><a href="read/sources.html">完整来源说明</a> · <a href="downloads/business-careers-guide.pdf">完整 PDF</a> · <a href="https://metaver.vip/services">咨询与陪跑</a></p><p>作者 AI酋长Andy · 微信 AIPMAndy · <a href="https://metaver.vip/">个人官网</a> · <a href="https://www.a6no1.cn/">公司官网</a></p></section></main><script id="source-data" type="application/json">'+sourceJson+'</script>'+footer();
fs.writeFileSync(path.join(OUT,'sources-workbench.html'),sourcePage);

const seoBase=SITE_BASE;
const seoPages=['','for-agents.html','sources-workbench.html',...mdFiles.map(f=>url(f))];
const xmlUrls=seoPages.map(p=>seoBase+p.split('/').map(encodeURIComponent).join('/'));
fs.writeFileSync(path.join(OUT,'robots.txt'),"User-agent: *\nAllow: /\nSitemap: https://aipmandy.github.io/chinese-international-student-business-jobs/sitemap.xml\n");
// Use the same machine-readable index in the repository and clean site builds.
fs.copyFileSync(path.join(ROOT,'llms.txt'),path.join(OUT,'llms.txt'));
for (const asset of ["for-agents.html", "for-agents.md", "task.json", "example-note.css"]) fs.copyFileSync(path.join(ROOT,asset),path.join(OUT,asset));
fs.writeFileSync(path.join(OUT,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+xmlUrls.map(u=>'  <url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>\n');

fs.cpSync(path.join(ROOT,'assets'),path.join(OUT,'assets'),{recursive:true});
fs.writeFileSync(path.join(OUT,'assets','favicon.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#1b231e"/><path d="M15 48L29 15h6l14 33h-8l-3-8H25l-3 8zm13-15h7l-3.5-10z" fill="#e8eee4"/></svg>');
const search=mdFiles.map(f=>({title:getTitle(f),href:url(f),text:read(f).replace(/https?:\/\/\S+/g,'').replace(/[#*`>|\[\]]/g,' ').replace(/\s+/g,' ').trim()}));
fs.writeFileSync(path.join(OUT,'assets','search-index.js'),'window.GUIDE_SEARCH='+JSON.stringify(search).replaceAll('<','\\u003c')+';\n');
for(const p of [...walk(path.join(ROOT,'content')),...walk(path.join(ROOT,'cases')),...walk(path.join(ROOT,'templates')),...walk(path.join(ROOT,'research')),...['SOURCES.md','VERIFY.md','PUBLISH.md','DEPLOYMENT.md','CONTRIBUTING.md','README.md','LICENSE','CONTENT_LICENSE.md','THIRD_PARTY_NOTICES.md'].filter(exists).map(x=>path.join(ROOT,x))]){const dest=path.join(OUT,'files',rel(p));fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(p,dest);}
if(exists('downloads'))fs.cpSync(path.join(ROOT,'downloads'),path.join(OUT,'downloads'),{recursive:true});
fs.writeFileSync(path.join(OUT,'.nojekyll'),'');
fs.writeFileSync(path.join(OUT,'404.html'),head('页面未找到','返回商科求职攻略。','',false,'404.html')+'<main id="main" class="wrap section"><h1>这个页面暂时找不到。</h1><p>请从目录重新进入，或下载完整资料包。</p><a class="button" href="index.html">返回攻略首页</a></main>'+footer());
const book=[];
const dataTitles={'01-consulting':'咨询案例｜输入数据','02-finance-accounting':'金融会计案例｜输入数据','03-marketing':'市场品牌案例｜输入数据','04-operations':'运营供应链案例｜输入数据','05-analytics':'商业分析案例｜输入数据','06-sales':'销售商务案例｜输入数据'};
function add(title,files){for(const f of files.filter(exists))book.push({section:title,path:f,title:f.endsWith('/printable-data.md')?dataTitles[f.split('/')[1]]:getTitle(f)});}
add('从这里开始',common.slice(0,3));add('六条职能路线',routeMeta.map(r=>r.file));add('地区与申请入口',regionMeta.map(r=>r.file));add('申请、面试与复盘',common.slice(3));
add('案例一 · 咨询决策',['cases/01-consulting/brief.md','cases/01-consulting/printable-data.md','cases/01-consulting/answer.md','cases/01-consulting/rubric.md']);
add('案例二 · 金融与会计',['cases/02-finance-accounting/brief.md','cases/02-finance-accounting/printable-data.md','cases/02-finance-accounting/answer.md','cases/02-finance-accounting/rubric.md','cases/02-finance-accounting/audit-exercise.md','cases/02-finance-accounting/credit-exercise.md','cases/02-finance-accounting/valuation-exercise.md']);
for(const r of routeMeta.slice(2))add('案例练习 · '+r.name,[r.case.replace('README.md','printable-data.md'),r.case]);
add('模板与来源',['templates/README.md','SOURCES.md']);
fs.writeFileSync(path.join(ROOT,'book.json'),JSON.stringify({title:'中国留学生商科岗位求职保姆级攻略',version:'1.0',date:'2026-11-13',author:AUTHOR,chapters:book,stats:{mainDocCount,regions:matrix.length,sources:sourceCount,sourceRecords:allSources.length,cases:6}},null,2)+'\n');
console.log(JSON.stringify({pages:mdFiles.length+2,bookChapters:book.length,sources:sourceCount,regions:matrix.length,output:'dist'},null,2));
