
// Dynamic charts and word clouds generated from supplementary XLSX datasets.
const CHART_DATA = {
  "keywordRates": [
    {
      "name": "健康管理词",
      "value": 50.0,
      "count": 135
    },
    {
      "name": "智能照护词",
      "value": 32.6,
      "count": 88
    },
    {
      "name": "舒适陪伴词",
      "value": 16.7,
      "count": 45
    },
    {
      "name": "直接拟人化词",
      "value": 1.9,
      "count": 5
    }
  ],
  "categoryStats": [
    {
      "category": "宠物营养膏",
      "sample": 45,
      "health": 100.0,
      "smart": 0.0,
      "person": 4.4,
      "comfort": 0.0,
      "avgPrice": 53.03,
      "medianPrice": 41.8
    },
    {
      "category": "益生菌",
      "sample": 45,
      "health": 100.0,
      "smart": 0.0,
      "person": 0.0,
      "comfort": 0.0,
      "avgPrice": null,
      "medianPrice": null
    },
    {
      "category": "卵磷脂",
      "sample": 45,
      "health": 100.0,
      "smart": 0.0,
      "person": 0.0,
      "comfort": 0.0,
      "avgPrice": 78.95,
      "medianPrice": 69.0
    },
    {
      "category": "智能喂食器",
      "sample": 45,
      "health": 0.0,
      "smart": 95.6,
      "person": 2.2,
      "comfort": 0.0,
      "avgPrice": 338.46,
      "medianPrice": 209.9
    },
    {
      "category": "宠物窝",
      "sample": 45,
      "health": 0.0,
      "smart": 0.0,
      "person": 4.4,
      "comfort": 100.0,
      "avgPrice": 190.88,
      "medianPrice": 69.0
    },
    {
      "category": "智能猫砂盆",
      "sample": 45,
      "health": 0.0,
      "smart": 100.0,
      "person": 0.0,
      "comfort": 0.0,
      "avgPrice": 1289.02,
      "medianPrice": 1243.0
    }
  ],
  "taobaoWordCloud": [
    {
      "text": "猫咪",
      "weight": 139
    },
    {
      "text": "狗狗",
      "weight": 119
    },
    {
      "text": "自动",
      "weight": 84
    },
    {
      "text": "智能",
      "weight": 79
    },
    {
      "text": "营养",
      "weight": 77
    },
    {
      "text": "益生菌",
      "weight": 50
    },
    {
      "text": "卵磷脂",
      "weight": 47
    },
    {
      "text": "美毛",
      "weight": 46
    },
    {
      "text": "猫砂盆",
      "weight": 45
    },
    {
      "text": "窝",
      "weight": 43
    },
    {
      "text": "喂食器",
      "weight": 42
    },
    {
      "text": "肠胃",
      "weight": 41
    },
    {
      "text": "鱼油",
      "weight": 39
    },
    {
      "text": "定时",
      "weight": 31
    },
    {
      "text": "电动",
      "weight": 31
    },
    {
      "text": "调理",
      "weight": 30
    },
    {
      "text": "四季",
      "weight": 29
    },
    {
      "text": "维生素",
      "weight": 26
    },
    {
      "text": "床",
      "weight": 26
    },
    {
      "text": "掉毛",
      "weight": 25
    },
    {
      "text": "定时定量",
      "weight": 22
    },
    {
      "text": "清理",
      "weight": 21
    },
    {
      "text": "防臭",
      "weight": 21
    },
    {
      "text": "可视",
      "weight": 16
    },
    {
      "text": "远程",
      "weight": 15
    },
    {
      "text": "睡",
      "weight": 14
    },
    {
      "text": "投喂",
      "weight": 13
    },
    {
      "text": "垫",
      "weight": 11
    },
    {
      "text": "免疫",
      "weight": 10
    },
    {
      "text": "亮毛",
      "weight": 10
    },
    {
      "text": "自动清理",
      "weight": 10
    },
    {
      "text": "乳铁",
      "weight": 9
    },
    {
      "text": "保暖",
      "weight": 9
    },
    {
      "text": "训练",
      "weight": 8
    },
    {
      "text": "消化",
      "weight": 7
    },
    {
      "text": "摄像",
      "weight": 7
    },
    {
      "text": "监控",
      "weight": 7
    },
    {
      "text": "奖励",
      "weight": 6
    },
    {
      "text": "钙",
      "weight": 6
    },
    {
      "text": "AI",
      "weight": 6
    },
    {
      "text": "安全感",
      "weight": 6
    },
    {
      "text": "补钙",
      "weight": 5
    },
    {
      "text": "冻干",
      "weight": 5
    }
  ],
  "xhsWordCloud": [
    {
      "text": "宠物",
      "weight": 37
    },
    {
      "text": "托运",
      "weight": 35
    },
    {
      "text": "靠谱",
      "weight": 8
    },
    {
      "text": "避雷",
      "weight": 4
    },
    {
      "text": "价格",
      "weight": 3
    },
    {
      "text": "全国",
      "weight": 2
    },
    {
      "text": "上海",
      "weight": 2
    },
    {
      "text": "狗",
      "weight": 1
    },
    {
      "text": "价格表",
      "weight": 1
    },
    {
      "text": "猫",
      "weight": 1
    },
    {
      "text": "北京",
      "weight": 1
    },
    {
      "text": "专车",
      "weight": 1
    },
    {
      "text": "安全",
      "weight": 1
    }
  ],
  "xhsLikeBuckets": [
    {
      "name": "0-50",
      "value": 42
    },
    {
      "name": "51-100",
      "value": 4
    },
    {
      "name": "101-300",
      "value": 7
    },
    {
      "name": "301-1000",
      "value": 4
    },
    {
      "name": "1000+",
      "value": 2
    }
  ],
  "verifiedNums": [
    {
      "name": "高铁车站",
      "value": 121
    },
    {
      "name": "动车组列车",
      "value": 228
    },
    {
      "name": "南航机场站",
      "value": 35
    },
    {
      "name": "南航航线",
      "value": 760
    },
    {
      "name": "消费市场规模(亿元)",
      "value": 3126
    },
    {
      "name": "投诉样本",
      "value": 593
    }
  ]
};



const PALETTE = {
  health: '#CA3E6B',   // 健康管理词：玫红，作为主视觉重点
  smart:  '#5DB5AE',   // 智能照护词：柔和薄荷绿，降低商务感
  comfort:'#FA8383',   // 舒适陪伴词：珊瑚粉
  person: '#E8B45E',   // 直接拟人化词：奶油黄加深版，保证可见度
  ink:    '#312434',
  muted:  '#746872'
};

const LABEL_COLORS = [
  PALETTE.health,
  PALETTE.smart,
  PALETTE.comfort,
  PALETTE.person
];
const SAMPLE_EXPLAINS = {
  taobao:{title:'淘宝商品标题样本',text:'用于检验第一篇报道中“养儿式养宠”“健康管理化”“智能照护化”等判断。数据只反映本项目采集的公开商品标题，不代表淘宝全站或全市场。'},
  xhs:{title:'小红书宠物托运笔记',text:'用于观察宠物托运搜索结果中的推广、经验分享和避雷内容混杂情况。由于样本来自搜索结果页，不能替代完整社媒讨论分析。'},
  audit:{title:'公开核查来源',text:'用于核查第二篇报道中高铁“爱宠行”、南航“爱宠进客舱”、城镇犬猫消费市场规模等关键数字。无法复现的数据已标注为“部分核查”。'}
};
const INSIGHTS = {
  health:'公开商品样本显示，保健品类商品更常使用健康管理话术，如“肠胃、美毛、免疫、调理”。该发现可以补充原报道，但不能直接推断消费者真实心理。',
  smart:'智能喂食器、智能猫砂盆等商品集中使用“自动、远程、可视、清理”等词，说明智能照护是电商表达中的重要卖点，但仍需结合销量、销售额和用户评价判断真实需求。',
  person:'直接拟人化词命中率较低，说明“养儿式养宠”不能仅凭个别案例成立。更稳妥的表达是：商品营销中存在健康管理化和智能照护化趋势。'
};
function fmt(n){ return (n ?? '').toLocaleString('zh-CN'); }
function inView(el){ const r=el.getBoundingClientRect(); return r.top < window.innerHeight*0.92 && r.bottom > 0; }
function animateNumber(el, target, suffix=''){
  let start=0, end=Number(target)||0, t0=null; const dur=900;
  function step(ts){ if(!t0)t0=ts; const p=Math.min(1,(ts-t0)/dur); const val=Math.round((start+(end-start)*(1-Math.pow(1-p,3)))*10)/10; el.textContent=val.toLocaleString('zh-CN')+suffix; if(p<1)requestAnimationFrame(step); }
  requestAnimationFrame(step);
}
function tooltipEl(){ let t=document.querySelector('.floating-tip'); if(!t){ t=document.createElement('div'); t.className='floating-tip'; document.body.appendChild(t); } return t; }
function showTip(html, x, y){ const t=tooltipEl(); t.innerHTML=html; t.style.left=x+'px'; t.style.top=y+'px'; t.classList.add('show'); }
function hideTip(){ const t=tooltipEl(); if(t)t.classList.remove('show'); }
function initTabs(){
  document.querySelectorAll('.dash-tab').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.dash-tab').forEach(b=>b.classList.remove('active'));
      document.querySelectorAll('.dash-panel').forEach(p=>p.classList.remove('active'));
      btn.classList.add('active'); const panel=document.getElementById(btn.dataset.tab); if(panel) panel.classList.add('active');
      maybeStartCharts(true);
    });
  });
}
function initSampleOverview(){
  const box=document.getElementById('sample-explain'); if(!box) return;
  document.querySelectorAll('.sample-chip').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.sample-chip').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active'); const d=SAMPLE_EXPLAINS[btn.dataset.sample];
      box.innerHTML=`<h3>${d.title}</h3><p>${d.text}</p>`;
    });
  });
}
function drawDonut(canvas, data, focusIndex=null){
  const ctx=canvas.getContext('2d'), dpr=window.devicePixelRatio||1, rect=canvas.getBoundingClientRect();
  if(!rect.width || !rect.height) return;
  canvas.width=rect.width*dpr; canvas.height=rect.height*dpr; ctx.scale(dpr,dpr);
  const cx=rect.width/2, cy=rect.height/2, r=Math.min(cx,cy)-18, inner=r*0.62;
  let progress=0; const colors=[
  PALETTE.health,
  PALETTE.smart,
  PALETTE.comfort,
  PALETTE.person
];
  const segments=[];
  function frame(){
    ctx.clearRect(0,0,rect.width,rect.height); let start=-Math.PI/2; const total=data.reduce((s,x)=>s+x.value,0); segments.length=0;
    data.forEach((x,i)=>{
      const full=(x.value/total)*Math.PI*2; const ang=full*progress; const end=start+ang;
      segments.push({start,end,fullEnd:start+full,item:x,index:i,color:colors[i%colors.length]});
      ctx.beginPath(); ctx.arc(cx,cy,focusIndex===i?r+5:r,start,end); ctx.arc(cx,cy,inner,start+ang,start,true); ctx.closePath(); ctx.fillStyle=colors[i%colors.length]; ctx.globalAlpha=focusIndex===null||focusIndex===i?0.94:0.32; ctx.fill(); start += full*progress;
    });
    const isDark =
  document.documentElement.getAttribute('data-theme') === 'dark' ||
  document.body.classList.contains('dark');

const center = focusIndex === null ? data[0] : data[focusIndex];

ctx.globalAlpha = 1;
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';

ctx.fillStyle = isDark ? '#FFE4B3' : PALETTE.ink;
ctx.font = '800 28px -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC"';
ctx.fillText(center.value + '%', cx, cy - 8);

ctx.fillStyle = isDark ? '#E8D1D7' : PALETTE.muted;
ctx.font = '13px -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC"';
ctx.fillText(center.name, cx, cy + 20);
    progress += 0.045; if(progress<1.02) requestAnimationFrame(frame);
  }
  frame();
  canvas._segments=segments; canvas._center={cx,cy,r,inner,data,colors};
}
function renderDonutLegend(focusIndex=null){
  const el=document.getElementById('donut-legend'); if(!el) return;
  el.innerHTML=CHART_DATA.keywordRates.map((d,i)=>`<div class="legend-item ${focusIndex===i?'active':''}" data-index="${i}"><div class="legend-left"><i class="legend-dot" style="background:${LABEL_COLORS[i]}"></i>${d.name}</div><div class="legend-value">${d.value}%</div></div>`).join('');
  el.querySelectorAll('.legend-item').forEach(item=>{
    item.addEventListener('click',()=>{
      const idx=Number(item.dataset.index); const canvas=document.getElementById('donut-keywords');
      drawDonut(canvas, CHART_DATA.keywordRates, idx); renderDonutLegend(idx);
    });
  });
}
function initDonut(){
  const canvas=document.getElementById('donut-keywords'); if(!canvas) return;
  drawDonut(canvas, CHART_DATA.keywordRates); renderDonutLegend();
  canvas.addEventListener('mousemove',e=>{
    const c=canvas._center; if(!c) return; const rect=canvas.getBoundingClientRect(); const x=e.clientX-rect.left, y=e.clientY-rect.top; const dx=x-c.cx, dy=y-c.cy; const dist=Math.sqrt(dx*dx+dy*dy);
    if(dist<c.inner || dist>c.r+10){ hideTip(); return; }
    let angle=Math.atan2(dy,dx); if(angle<-Math.PI/2) angle+=Math.PI*2; const fromTop=angle+Math.PI/2;
    let acc=0; let found=null; const total=CHART_DATA.keywordRates.reduce((s,d)=>s+d.value,0);
    CHART_DATA.keywordRates.forEach((d,i)=>{ const span=(d.value/total)*Math.PI*2; if(fromTop>=acc && fromTop<=acc+span) found={d,i}; acc+=span; });
    if(found) showTip(`<b>${found.d.name}</b><br>${found.d.count} 条，命中率 ${found.d.value}%`,e.clientX,e.clientY);
  });
  canvas.addEventListener('mouseleave',hideTip);
}
function renderRateChart(filter='all'){
  const el=document.querySelector('#rate-chart'); if(!el) return;
  const data=CHART_DATA.keywordRates; const max=Math.max(...data.map(d=>d.value));
  el.innerHTML=data.map((d,i)=>{ const dim=filter!=='all' && d.name!==filter; return `<div class="chart-row ${dim?'dimmed':''}" data-name="${d.name}" data-count="${d.count}" data-rate="${d.value}"><div class="chart-label"><strong>${d.name}</strong><span>${d.count} / 270 条</span></div><div class="chart-bar"><i style="--w:${d.value/max*100}%;--delay:${i*120}ms"></i></div><div class="chart-value" data-target="${d.value}">0%</div></div>` }).join('');
  el.querySelectorAll('.chart-value').forEach(v=>animateNumber(v, v.dataset.target, '%'));
  el.querySelectorAll('.chart-row').forEach(row=>{
    row.addEventListener('mousemove',e=>showTip(`<b>${row.dataset.name}</b><br>命中 ${row.dataset.count} 条，命中率 ${row.dataset.rate}%`,e.clientX,e.clientY));
    row.addEventListener('mouseleave',hideTip);
  });
}
function initRateFilter(){
  document.querySelectorAll('#rate-filter .pill').forEach(btn=>btn.addEventListener('click',()=>{ document.querySelectorAll('#rate-filter .pill').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); renderRateChart(btn.dataset.filter); }));
}
let activeSeries={health:true,smart:true,person:true};
function renderCategoryChart(){
  const el=document.querySelector('#category-chart'); if(!el) return; const data=CHART_DATA.categoryStats;
  el.innerHTML=data.map((d,i)=>{
    const parts=[['health','s-health',d.health,'健康管理'],['smart','s-smart',d.smart,'智能照护'],['person','s-person',d.person,'直接拟人化']].filter(p=>activeSeries[p[0]] && p[2]>0);
    const total=Math.max(1,parts.reduce((s,p)=>s+p[2],0));
    const mainValue = Math.max(d.health, d.smart, d.person);
return `<div class="stack-row" data-cat="${d.category}" data-health="${d.health}" data-smart="${d.smart}" data-person="${d.person}">
  <span>${d.category}</span>
  <div class="stack-track">
    ${parts.map((p,k)=>`<i class="${p[1]}" style="--w:${p[2]/total*100}%;--delay:${i*100+k*70}ms" title="${p[3]} ${p[2]}%"></i>`).join('')}
  </div>
  <b>${mainValue}%</b>
</div>`;
  }).join('');
  el.querySelectorAll('.stack-row').forEach(row=>{
    row.addEventListener('mousemove',e=>showTip(`<b>${row.dataset.cat}</b><br>健康 ${row.dataset.health}% · 智能 ${row.dataset.smart}% · 拟人化 ${row.dataset.person}%`,e.clientX,e.clientY));
    row.addEventListener('mouseleave',hideTip);
  });
}
function initSeriesToggle(){
  document.querySelectorAll('#series-toggle .series-btn').forEach(btn=>btn.addEventListener('click',()=>{ const key=btn.dataset.series; activeSeries[key]=!activeSeries[key]; btn.classList.toggle('active',activeSeries[key]); renderCategoryChart(); }));
}
function renderPriceChart(mode='avgPrice'){
  const el=document.querySelector('#price-chart'); if(!el) return;
  const label=mode==='avgPrice'?'均价':'中位数'; const data=CHART_DATA.categoryStats.filter(d=>d[mode]).sort((a,b)=>b[mode]-a[mode]);
  const max=Math.max(...data.map(d=>d[mode]));
  el.innerHTML=data.map((d,i)=>`<div class="price-row" data-cat="${d.category}" data-price="${d[mode]}" data-label="${label}"><span>${d.category}</span><div class="price-track"><i style="--w:${d[mode]/max*100}%;--delay:${i*110}ms"></i></div><b>¥${fmt(d[mode])}</b></div>`).join('');
  el.querySelectorAll('.price-row').forEach(row=>{ row.addEventListener('mousemove',e=>showTip(`<b>${row.dataset.cat}</b><br>${row.dataset.label}：¥${fmt(Number(row.dataset.price))}`,e.clientX,e.clientY)); row.addEventListener('mouseleave',hideTip); });
}
function initPriceMode(){
  document.querySelectorAll('#price-mode .pill').forEach(btn=>btn.addEventListener('click',()=>{ document.querySelectorAll('#price-mode .pill').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); renderPriceChart(btn.dataset.price); }));
}
function drawWordCloud(container, words){
  if(!container) return;
  container.innerHTML='<div class="dog-shape" aria-hidden="true"><i class="ear left"></i><i class="ear right"></i><i class="head"></i><i class="eye left"></i><i class="eye right"></i><i class="muzzle"></i></div>';
  const max=Math.max(...words.map(w=>w.weight));
  const min=Math.min(...words.map(w=>w.weight));
  const positions=[
    [50,30,0],[39,36,-5],[61,36,5],[50,45,0],[31,48,-8],[69,48,8],[42,55,4],[58,55,-4],
    [50,64,0],[36,66,-6],[64,66,6],[25,34,-14],[75,34,14],[29,58,7],[71,58,-7],[45,74,-3],
    [55,74,3],[50,82,0],[34,25,-10],[66,25,10],[22,44,-16],[78,44,16],[39,83,6],[61,83,-6],
    [50,22,0],[28,72,-7],[72,72,7],[20,62,-15],[80,62,15],[35,43,3],[65,43,-3],[44,67,0],
    [56,67,0],[47,38,4],[53,38,-4],[32,78,-8],[68,78,8],[24,52,-10],[76,52,10],[41,28,-6],
    [59,28,6],[50,72,0],[30,39,-12],[70,39,12]
  ];
  words.slice(0, positions.length).forEach((w,i)=>{
    const span=document.createElement('span');
    span.textContent=w.text;
    const p=(w.weight-min)/(max-min||1);
    const [x,y,rot]=positions[i];
    span.style.left=x+'%';
    span.style.top=y+'%';
    span.style.fontSize=(13+p*30)+'px';
    span.style.color=LABEL_COLORS[i%LABEL_COLORS.length];
    span.style.animationDelay=(i*38)+'ms';
    span.style.setProperty('--rot',rot+'deg');
    span.dataset.weight=w.weight;
    span.addEventListener('mousemove',e=>showTip(`<b>${w.text}</b><br>出现 ${w.weight} 次`,e.clientX,e.clientY));
    span.addEventListener('mouseleave',hideTip);
    container.appendChild(span);
  });
}
function initWordCloud(){
  const container=document.getElementById('interactive-wordcloud'); if(!container) return; drawWordCloud(container, CHART_DATA.taobaoWordCloud);
  document.querySelectorAll('#wordcloud-switch .pill').forEach(btn=>btn.addEventListener('click',()=>{ document.querySelectorAll('#wordcloud-switch .pill').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); drawWordCloud(container, btn.dataset.cloud==='taobao'?CHART_DATA.taobaoWordCloud:CHART_DATA.xhsWordCloud); }));
}
function renderXhsLikes(){
  const el=document.querySelector('#xhs-likes-chart'); if(!el) return; const data=CHART_DATA.xhsLikeBuckets; const max=Math.max(...data.map(d=>d.value));
  el.innerHTML=data.map((d,i)=>`<div class="mini-col" data-name="${d.name}" data-value="${d.value}"><div class="mini-col-bar"><i style="--h:${d.value/max*100}%;--delay:${i*120}ms"></i></div><b>${d.value}</b><span>${d.name}</span></div>`).join('');
  const tip=document.getElementById('xhs-tip');
  el.querySelectorAll('.mini-col').forEach(col=>{ col.addEventListener('mouseenter',()=>{ if(tip) tip.textContent=`点赞区间 ${col.dataset.name}：${col.dataset.value} 条笔记。多数样本集中在低点赞区间，提示样本代表性有限。`; }); col.addEventListener('mousemove',e=>showTip(`<b>${col.dataset.name}</b><br>${col.dataset.value} 条笔记`,e.clientX,e.clientY)); col.addEventListener('mouseleave',hideTip); });
}
function renderVerifiedNumbers(){
  const el=document.querySelector('#verified-numbers'); if(!el) return;
  const sources={
    '高铁车站':'新华社、人民日报核查支持', '动车组列车':'新华社、人民日报核查支持', '南航机场站':'广州日报新花城核查支持', '南航航线':'广州日报新花城核查支持', '消费市场规模(亿元)':'央视网白皮书报道支持', '投诉样本':'原报道图表说明，无法完整复现'
  };
  el.innerHTML=CHART_DATA.verifiedNums.map((d,i)=>`<div class="num-card" data-name="${d.name}" data-value="${d.value}" data-source="${sources[d.name]||'公开来源'}"><strong data-target="${d.value}">0</strong><span>${d.name}</span></div>`).join('');
  el.querySelectorAll('strong').forEach(s=>animateNumber(s, s.dataset.target, ''));
  el.querySelectorAll('.num-card').forEach(card=>{ card.addEventListener('click',()=>{ el.querySelectorAll('.num-card').forEach(c=>c.classList.remove('active')); card.classList.add('active'); }); card.addEventListener('mousemove',e=>showTip(`<b>${card.dataset.name}</b><br>${fmt(Number(card.dataset.value))}<br>${card.dataset.source}`,e.clientX,e.clientY)); card.addEventListener('mouseleave',hideTip); });
}
function initInsights(){
  const out=document.getElementById('insight-output'); if(!out) return;
  document.querySelectorAll('.insight').forEach(btn=>btn.addEventListener('click',()=>{ document.querySelectorAll('.insight').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); out.textContent=INSIGHTS[btn.dataset.insight]; }));
}
function initDynamicCharts(){
  initTabs(); initSampleOverview(); initDonut(); renderRateChart(); initRateFilter(); renderCategoryChart(); initSeriesToggle(); renderPriceChart(); initPriceMode(); initWordCloud(); renderXhsLikes(); renderVerifiedNumbers(); initInsights();
}
let chartStarted=false;
function maybeStartCharts(force=false){ const holder=document.querySelector('#dynamic-visuals'); if(holder && (!chartStarted || force) && inView(holder)){ if(!chartStarted){ chartStarted=true; initDynamicCharts(); } else if(force){ setTimeout(()=>{ const canvas=document.getElementById('donut-keywords'); if(canvas && canvas.offsetParent!==null) drawDonut(canvas, CHART_DATA.keywordRates); },80); } } }
document.addEventListener('DOMContentLoaded',()=>{ maybeStartCharts(); window.addEventListener('scroll',()=>maybeStartCharts(),{passive:true}); window.addEventListener('resize',()=>{ const canvas=document.getElementById('donut-keywords'); if(canvas && chartStarted) drawDonut(canvas, CHART_DATA.keywordRates); }); });
