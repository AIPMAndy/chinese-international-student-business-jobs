(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const bar = $('#deskbar'), drawer = $('.drawer'), nav = $('#deskbar nav');
  const locale = $('[data-locale]'), key = 'chinese-international-student-business-jobs:locale';
  const params = new URLSearchParams(location.search);
  let pref;
  try { pref = sessionStorage.getItem(key+':visit') || localStorage.getItem(key); } catch {}
  let en = (['zh','en'].includes(params.get('lang')) ? params.get('lang') :
    pref || (/^zh/i.test(navigator.language) ? 'zh' : 'en')) === 'en';
  const t = (zh,english) => en ? english : zh;
  const lexicon = {
  "跳到正文": "Skip to content",
  "主导航": "Navigation",
  "菜单": "Menu",
  "六种职能，选一份工作样本。": "Six roles. Pick a work sample.",
  "专业相同，可以做完全不同的工作。按你想解决的问题选择入口，继续对照真实 JD。": "Start with a problem you want to solve. Then compare real job descriptions.",
  "按职能筛选": "Filter roles",
  "全部路线": "All roles",
  "咨询": "Consulting",
  "金融、会计": "Finance",
  "市场": "Marketing",
  "运营": "Operations",
  "商业": "Analytics",
  "销售": "Sales",
  "显示 6 条职能路线。": "Showing six roles.",
  "咨询与专业服务": "Consulting and professional services",
  "从问题定义走到可辩护的建议。区分战略、实施、交易与风险服务。": "Turn a well-defined problem into a defensible recommendation in strategy, implementation, deals or risk.",
  "决策备忘录 · 案例面试": "Decision memo · Case interview",
  "进入这条路线": "Explore this role",
  "金融、会计与财务": "Finance and accounting",
  "区分投融资、信贷、FP&A、核算与审计，把每一种工作说清楚。": "Learn how deals, credit, FP&A, accounting and audit differ.",
  "财务模型 · 核验与风险": "Financial model · Risk review",
  "市场与品牌": "Marketing and brand",
  "连接消费者洞察、品牌选择、传播预算和可验证的效果。": "Connect customer insights, positioning and spend to measurable outcomes.",
  "营销方案 · 增量验证": "Campaign plan · Lift test",
  "运营与供应链": "Operations and supply chain",
  "在库存、交期、成本与服务之间作取舍，安排交付与异常处理。": "Balance inventory, lead times, service and cost. Plan for exceptions.",
  "供需计划 · 执行与回退": "Demand planning · Contingencies",
  "商业与经营分析": "Business analytics",
  "先定义数据，再解释变化。让分析支撑具体经营决定。": "Define your data and explain what changed to support a decision.",
  "SQL与分析 · 业务建议": "SQL · Business recommendations",
  "销售与商务拓展": "Sales and business development",
  "研究客户、发现需求、识别决策链，并推进双方认可的下一步。": "Research buyers, map decision makers and agree on next steps.",
  "发现对话 · 商机判断": "Discovery · Qualification",
  "每一步，留下能检查的成果。": "Make your work easy to review.",
  "确认你能通过哪个入口申请": "Find the right application channel",
  "毕业时间、工作资格、语言与雇主条件分别核对。": "Check graduation dates, work eligibility, language and employer criteria.",
  "用岗位要求检验现有经历": "Compare your experience with the job",
  "把本人动作、证据、缺口和下一步写进表格。": "Record your actions, evidence, gaps and next steps.",
  "完成对应职能的工作样本": "Build a relevant work sample",
  "有数据、有计算、有取舍，能解释结论的边界。": "Show calculations, trade-offs and what the data can support.",
  "带着记录进入下一轮": "Keep a record",
  "保存提交版本和真实反馈，每次调整一个主要问题。": "Save each submission and feedback. Change one major variable at a time.",
  "真实岗位研究 / 2026-11-13": "Employer examples / Nov 13, 2026",
  "同样叫 Analyst，": "Two analysts,",
  "工作可能完全不同。": "two very different jobs.",
  "研究、分析与建议交付；办公室当地语言需要单独核对。": "Research and recommendations. Check language needs with the local office.",
  "官方岗位原文 ↗": "Employer listing ↗",
  "SQL 与经营分析；美国该批次明确不提供签证担保。": "SQL and business analysis. The US listing reviewed excluded sponsorship.",
  "德国样本同时要求英语与德语，材料要求包括成绩证明。": "This German sample required English, German and transcripts.",
  "以上是能力与条件样本。申请前重新确认在招状态，不外推到其他办公室或岗位。": "These archived examples apply to specific roles. Check availability with the employer.",
  "查看完整职能选择方法 →": "How to choose a role →",
  "地区不同，路径分别核实。": "Check local hiring rules.",
  "按国家与地区查招聘入口、时间窗口、材料和资格。已核实规则、待确认条件和覆盖缺口分开写明。": "Compare application windows, documents, eligibility and open questions market by market.",
  "北美": "North America",
  "美国、加拿大、墨西哥。分别核对毕业实习、雇主许可与招聘入口。": "Check separate hiring and internship requirements in the US, Canada and Mexico.",
  "查看路径 →": "Explore →",
  "欧洲": "Europe",
  "英国、爱尔兰、德国、法国、荷兰、瑞士、南欧、北欧与中东欧；保留当地语言和国别差异。": "Compare local requirements and languages across the UK, Ireland and continental Europe.",
  "亚洲": "Asia",
  "港澳台、日本、韩国、新加坡、东南亚及海湾地区。国籍、毕业地与雇主条件分别核验。": "Look up location, nationality, school and employer requirements separately.",
  "大洋洲": "Oceania",
  "澳大利亚、新西兰。分清毕业生资格、实际入职条件与规则生效日期。": "Review start dates and graduate requirements for Australia and New Zealand.",
  "回国申请": "Returning to China",
  "校招与社招、应届生口径、学历材料、到岗日期和中文专业表达。": "Check graduate hiring windows, degree documents and Chinese-language materials.",
  "非洲、南美洲不在本册范围；入口覆盖不代表每个国家都已研究全部职能。": "Africa and South America are outside the scope of this edition. Role coverage varies by market.",
  "拿到题目，先独立做一遍。": "Try the case before reading the answer.",
  "先独立做，再对照答案。全部为教学模拟，含可编辑数据、算式、评分与追问，不代表客户经历或商业业绩。": "These teaching exercises include editable data, formulas, rubrics and follow-up questions. They use simulated results.",
  "门店利润为什么下降": "Why did store profit drop?",
  "从渠道数据、成本和备选方案，形成可计算、能被追问的经营建议。": "Use channel data, costs and alternatives to defend a recommendation.",
  "打开题目与答案 →": "Open case and answers →",
  "利润、现金与财务证据": "Profit, cash flow and controls",
  "做预算差异和现金勾稽，再练审计异常、信贷判断与估值。": "Reconcile variances and cash, then tackle audit, credit and valuation.",
  "广告归因不等于新增收入": "Attribution versus incremental sales",
  "比较历史投放和随机试验，算清贡献、增量与预算决策。": "Compare historical spend with randomized tests before allocating budget.",
  "如何补货，才不会越卖越缺": "When should we restock?",
  "用逐周需求、到货与供应选项，比较采购组合和缺货风险。": "Use weekly demand and deliveries to compare purchase orders and stockout risk.",
  "整体下降，渠道却都变好了": "Each channel improved. Why did the total fall?",
  "检查漏斗与 cohort，拆开构成变化，说明分析不能证明什么。": "Break down funnel and cohort mix, then explain the limits of your analysis.",
  "谁才是值得推进的客户": "Which customer should we pursue?",
  "阅读客户与管道记录，做资格判断、价值解释与发现式对话。": "Use account and pipeline records to qualify leads and practice discovery.",
  "查你现在卡住的问题。": "Search the guide.",
  "搜索攻略": "Search chapters",
  "搜索：无当地实习、德国、案例面试、现金、毕业空档…": "Search the Chinese guide, e.g. SQL, Analyst, 德国…",
  "清空搜索": "Clear",
  "可搜索职能、地区、案例和准备方法。": "Search by role, region or case.",
  "把经历变成能力证据 →": "Turn experience into evidence →",
  "分路线组织申请材料 →": "Organize your materials →",
  "面试、案例与展示怎么练 →": "Practice interviews and presentations →",
  "常见障碍：把问题拆到可以行动 →": "Troubleshoot common obstacles →",
  "用申请记录调整目标 →": "Adjust targets from application records →",
  "进入 101 条官方来源核验工具 →": "Review original sources →",
  "查看全部来源、日期与边界 →": "See all sources, dates and caveats →",
  "下载，然后开始做。": "Take the toolkit with you.",
  "正文、模板与练习完整开放。无需登录，也不需要先添加微信。": "Read, edit and practice for free. No account required.",
  "完整 PDF": "Complete PDF",
  "独立书册排版，含目录、职能导航、案例、填写示例与来源。": "Contents, role guides, cases, worked examples and sources.",
  "下载 PDF ↓": "Download PDF ↓",
  "可编辑工作簿": "Editable workbook",
  "七张表：职能选择、岗位研究、能力证据、行动、申请、复盘与资格。": "Seven sheets for planning, research, evidence, actions, applications, review and eligibility.",
  "下载 Excel ↓": "Download Excel ↓",
  "模板与案例包": "Templates and cases",
  "Markdown、CSV、SQL 与完整题解，可修改、可复算。": "Editable Markdown, CSV, SQL and solutions.",
  "下载练习包 ↓": "Download practice kit ↓",
  "下载完整项目源码 ZIP ↓": "Download source ZIP ↓",
  "先看模板用法": "Template instructions",
  "正式 GitHub 仓库与 GitHub Pages 已公开上线；完整 PDF、Excel、案例包和源码均可下载。": "The guide, spreadsheet, cases and source files are publicly available. ",
  "查看开源仓库": "GitHub repository",
  "留学生求职总攻略": "Student career guide",
  "产品岗位攻略": "Product careers",
  "AI 技术岗位攻略": "AI careers",
  "OPTIONAL / 作者咨询服务": "OPTIONAL / COACHING",
  "围绕你的具体情况，做一次判断。": "Get advice for your situation.",
  "职业方向判断、申请材料诊断、面试陪跑。免费内容可独立使用，咨询不承诺录用或薪资。": "Discuss career choices, applications and interviews. No job or salary guarantees.",
  "AI酋长Andy": "Andy",
  "流量 AI 联合创始人、星觉 AI 创始人 · 星觉科技 · 北京": "Founder of Xingjue AI · Beijing",
  "微信：AIPMAndy": "WeChat AIPMAndy",
  "联系时注明：地区、毕业时间、目标职能和卡点。": "Include your market, graduation date, target role and question.",
  "复制微信 AIPMAndy": "Copy WeChat ID AIPMAndy",
  "个人官网 ↗": "Personal site ↗",
  "公司官网 ↗": "Company site ↗",
  "咨询与陪跑 ↗": "Coaching ↗",
  "作者：AI酋长Andy · 微信 AIPMAndy": "Andy · WeChat AIPMAndy",
  "版本 1.0 / 2026-11-13 · 原创内容 CC BY 4.0 · 网站代码 MIT": "Version 1.0 / Nov 13, 2026 · Content CC BY 4.0",
  "个人官网": "Personal site",
  "公司官网": "Company site",
  "来源与边界": "Sources and limits",
  "项目范围": "Project scope",
  "验证记录": "Verification log"
};
  const title = document.title;
  const fileLabels = {
  "Guide PDF": "Chinese PDF",
  "Download PDF ↓": "Chinese PDF ↓",
  "Download Excel ↓": "Chinese workbook ↓",
  "Download practice kit ↓": "Practice kit (Chinese) ↓",
  "Download source ZIP ↓": "Source + Chinese docs ↓"
};
  const texts = [], attrs = [];
  const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node = walker.currentNode, el = node.parentElement, cn = node.data.trim();
    if(!cn || el.closest('script,style,[data-source-text]')) continue;
    const label = el.dataset.en || lexicon[cn];
    const value = Object.hasOwn(fileLabels,label) ? fileLabels[label] : label;
    if(value) texts.push([node,node.data,node.data.replace(cn,()=>value)]);
  }
  for(const el of all('[aria-label],[placeholder],[title]')){
    for(const name of ['aria-label','placeholder','title']){
      const cn = el.getAttribute(name);
      if(cn && lexicon[cn]) attrs.push([el,name,cn,lexicon[cn]]);
    }
  }
  function translate(){
    document.documentElement.lang = t('zh-CN','en');
    try { sessionStorage.setItem(key+':visit', t('zh','en')); } catch {}
    if($('.front')) document.title=t(title,'Business Cases · Andy');
    for(const [node,zh,english] of texts) node.data=t(zh,english);
    for(const [el,name,zh,english] of attrs) el.setAttribute(name,t(zh,english));
    locale.textContent=t('EN','中文');
    locale.lang=t('en','zh-CN');
    locale.setAttribute('aria-label',t('EN · English','中文'));
    nav.setAttribute('aria-label',t('主导航','Navigation'));
    drawer.setAttribute('aria-label',nav.classList.contains('shown')?t('关闭菜单','Close menu'):t('菜单','Menu'));
    for(const el of all('.wechat[data-id]')) el.setAttribute('aria-label',t('微信 AIPMAndy，点击复制','WeChat AIPMAndy, copy ID'));
    document.dispatchEvent(new Event('guide-language'));
  }
  function toggle(open){
    nav.classList.toggle('shown',open);
    drawer.setAttribute('aria-expanded',String(open));
    drawer.setAttribute('aria-label',open?t('关闭菜单','Close menu'):t('菜单','Menu'));
    drawer.querySelector('path').setAttribute('d',open?'M3 3L17 17M17 3L3 17':'M1 6h18M1 14h18');
  }
  // Keep the drawer and its links adjacent in the keyboard order on small screens.
  const smallScreen=matchMedia('(max-width:1080px)');
  const controls=drawer.parentElement;
  function menuPosition(){
    const inMenu=nav.contains(document.activeElement);
    if(smallScreen.matches) controls.after(nav);
    else controls.before(nav);
    toggle(false);
    if(inMenu)(smallScreen.matches ? drawer : nav.querySelector('a')).focus();
  }
  smallScreen.addEventListener('change',menuPosition);
  menuPosition();
  drawer.addEventListener('click',()=>toggle(!nav.classList.contains('shown')));
  nav.addEventListener('click',()=>toggle(false));
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && nav.classList.contains('shown')){toggle(false);drawer.focus();}
  });
  for(const evt of ['focusin','pointerdown']) document.addEventListener(evt,e=>{
    if(!bar.contains(e.target)) toggle(false);
  });
  locale.addEventListener('click',()=>{
    en=!en;
    try { localStorage.setItem(key,t('zh','en')); } catch {}
    if(params.has('lang')){
      const url=new URL(location.href);
      url.searchParams.delete('lang');
      try { history.replaceState(null,'',url); } catch {}
    }
    translate();
  });
  let timeout;
  async function copy(value,message){
    try {
      await navigator.clipboard.writeText(value);
      const line=$('#notice-line');
      line.textContent=message;
      clearTimeout(timeout);
      timeout=setTimeout(()=>{line.textContent='';},2700);
    } catch {
      const modal=$('#manual'), input=modal.querySelector('input');
      modal.querySelector('span').textContent=t('请长按或选中后手动复制','Select the text and copy it manually');
      input.value=value;
      modal.showModal(); input.focus(); input.select();
    }
  }
  for(const btn of all('[data-id]')) btn.addEventListener('click',()=>copy('AIPMAndy',t('已复制微信号 AIPMAndy','Copied WeChat ID AIPMAndy')));
  const shareState = {};
  for(const btn of all('[data-pass]')) btn.addEventListener('click',()=>{
    const url=new URL('chinese-international-student-business-jobs/', 'https://aipmandy.github.io/');
    for(const [k,v] of Object.entries(shareState)) if(v) url.searchParams.set(k,v);
    url.searchParams.set('lang',t('zh','en'));
    copy(url.href,t('已复制当前选择的链接','Link to this selection copied'));
  });
  translate();

  const fee=$('#fee');
  const initial=Number(params.get('rate'));
  if(params.has('rate') && Number.isInteger(initial) && initial>=0 && initial<=35) fee.value=initial;
  function calculate(){
    // Case 01: 20,000 orders, 10,000 deliveries and fixed costs of CNY 320,000.
    const rate=Number(fee.value);
    const profit=20000*(40-15)-10000*(2+40*rate/100)-320000;
    const distance=Math.round(profit-100000);
    const amount='¥'+Math.abs(distance).toLocaleString('en-US');
    $('#rate').textContent=rate+'%';
    $('#profit-bar').style.width=(profit/160000*100)+'%';
    $('#profit').textContent=Math.round(profit).toLocaleString('en-US');
    $('#gap').textContent=distance===0?t('刚好达到目标','Target reached'):distance<0?
      t('距离目标还差 '+amount,amount+' below target'):t('超过目标 '+amount,amount+' above target');
    shareState.rate=fee.value;
  }
  fee.addEventListener('input',calculate);
  $('#reset-rate').addEventListener('click',()=>{fee.value=25;calculate();});
  document.addEventListener('guide-language',calculate);
  calculate();

})();
