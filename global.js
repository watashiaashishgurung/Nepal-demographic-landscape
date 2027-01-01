"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const number = new Intl.NumberFormat("en-US");
  const displayNames = {
    "Bolivia (Plurinational State of)":"Bolivia", "Brunei Darussalam":"Brunei",
    "Dem. People's Republic of Korea":"North Korea", "Democratic Republic of the Congo":"DR Congo",
    "Iran (Islamic Republic of)":"Iran", "Lao People's Democratic Republic":"Laos",
    "Republic of Korea":"South Korea", "Republic of Moldova":"Moldova",
    "Russian Federation":"Russia", "Syrian Arab Republic":"Syria",
    "United Republic of Tanzania":"Tanzania", "United States of America":"United States",
    "Venezuela (Bolivarian Republic of)":"Venezuela","Viet Nam":"Vietnam",
    "China, Hong Kong SAR":"Hong Kong SAR","China, Macao SAR":"Macao SAR",
    "Micronesia (Fed. States of)":"Micronesia (Fed. States of)",
    "China, Taiwan Province of China":"Taiwan (UN source: China, Taiwan Province of China)"
  };
  const clean = s => s.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
  const rows = WORLD_DATA.map(([sourceName,p25,p26,region]) => ({
    sourceName,name:displayNames[sourceName] || sourceName,p25,p26,region,
    net:p26-p25,rate:(p26-p25)/p25*100,share:p26/WORLD_TOTALS[2026]*100
  }));
  const nepal = rows.find(row=>row.sourceName==="Nepal");
  const state = {mode:"net",sort:"net",region:"All",query:"",selected:"India",page:0};
  const pageSize=10;
  const signed = n => (n>0?"+":n<0?"−":"")+number.format(Math.abs(n));
  const rate = n => (n>0?"+":n<0?"−":"")+Math.abs(n).toFixed(2)+"%";
  const plainPercent = n => n.toFixed(2)+"%";
  const compact = n => {
    const value=Math.abs(n);
    const label=value>=1e9?(value/1e9).toFixed(2)+"B":value>=1e6?(value/1e6).toFixed(2)+"M":value>=1e3?(value/1e3).toFixed(1)+"K":number.format(value);
    return n<0?"−"+label:label;
  };
  const signedCompact=n=>(n>0?"+":"")+compact(n);
  const modes={
    net:{title:"Largest absolute increase",subtitle:"Top population gains",metric:d=>d.net,format:signedCompact,filter:d=>d.net>0},
    rate:{title:"Fastest percentage growth",subtitle:"Top annual growth rates",metric:d=>d.rate,format:rate,filter:d=>d.rate>0},
    population:{title:"Largest populations",subtitle:"Top populations in July 2026",metric:d=>d.p26,format:compact,filter:()=>true},
    decline:{title:"Largest absolute decline",subtitle:"Top net population losses",metric:d=>-d.net,format:n=>signedCompact(-n),filter:d=>d.net<0}
  };
  function el(tag,klass,text){
    const node=document.createElement(tag);if(klass)node.className=klass;if(text!==undefined)node.textContent=text;return node;
  }
  function regional(){return rows.filter(d=>state.region==="All"||d.region===state.region)}
  function sorted(data,key){
    const cmp={
      net:(a,b)=>b.net-a.net,rate:(a,b)=>b.rate-a.rate,population:(a,b)=>b.p26-a.p26,decline:(a,b)=>a.net-b.net,name:(a,b)=>a.name.localeCompare(b.name)
    }[key];
    return data.slice().sort((a,b)=>cmp(a,b)||a.name.localeCompare(b.name));
  }
  function filtered(){
    const q=clean(state.query);
    return sorted(regional().filter(d=>!q || clean(d.name).includes(q)||clean(d.sourceName).includes(q)||clean(d.region).includes(q)),state.sort);
  }
  function selectCountry(sourceName){
    if(sourceName==="Nepal"){document.getElementById("nepal").scrollIntoView({block:"start"});return}
    if(!rows.some(d=>d.sourceName===sourceName))return;
    state.selected=sourceName;$("worldCompare").value=sourceName;
    renderRanking();renderComparison();renderTable();
  }
  function renderSummary(){
    const delta=WORLD_TOTALS[2026]-WORLD_TOTALS[2025];
    $("worldTotal").textContent=compact(WORLD_TOTALS[2026]);
    $("worldNet").textContent=signedCompact(delta);
    $("worldRate").textContent=rate(delta/WORLD_TOTALS[2025]*100)+" since July 2025";
    $("worldNepalTotal").textContent=compact(nepal.p26);
    $("worldNepalRank").textContent="Rank "+(sorted(rows,"population").findIndex(d=>d.sourceName==="Nepal")+1)+" of "+rows.length+" countries and areas";
    $("worldNepalRate").textContent=rate(nepal.rate);
    $("worldNepalNet").textContent=signed(nepal.net)+" people since July 2025";
  }
  function renderRanking(){
    const m=modes[state.mode];
    const selection=sorted(regional().filter(m.filter),state.mode).slice(0,10);
    $("worldRankTitle").textContent=m.title;
    $("worldRankSub").textContent=m.subtitle+" · "+(state.region==="All"?"Worldwide":state.region);
    const target=$("worldRanking");target.replaceChildren();
    if(!selection.length){target.append(el("p","note","No countries or areas match this ranking."));return}
    const max=Math.max(...selection.map(d=>m.metric(d)));
    selection.forEach((d,i)=>{
      const button=el("button","rank-row"+(d.sourceName===state.selected?" selected":""));
      button.type="button";button.title=d.name+": "+(state.mode==="population"?number.format(d.p26):state.mode==="rate"?rate(d.rate):signed(d.net));
      button.setAttribute("aria-label",button.title+(d===nepal?", open Nepal census":", compare with Nepal"));
      button.setAttribute("aria-pressed",String(d.sourceName===state.selected));
      button.addEventListener("click",()=>selectCountry(d.sourceName));
      const name=el("span","rank-name",(i+1)+". "+d.name);
      const track=el("span","track"),bar=el("span","bar"+(state.mode==="decline"?" negative":""));
      bar.style.display="block";bar.style.width=(100*m.metric(d)/max)+"%";track.setAttribute("aria-hidden","true");track.append(bar);
      button.append(name,track,el("span","rank-value",m.format(m.metric(d))));target.append(button);
    });
  }
  function renderComparison(){
    const chosen=rows.find(d=>d.sourceName===state.selected)||rows.find(d=>d.sourceName==="India");
    const table=el("table");const thead=el("thead"),tr=el("tr");
    ["Measure",chosen.name,"Nepal"].forEach(t=>{const th=el("th",null,t);th.scope="col";tr.append(th)});thead.append(tr);table.append(thead);
    const tbody=el("tbody");
    const metrics=[
      ["Population 2026",number.format(chosen.p26),number.format(nepal.p26)],
      ["Net change",signed(chosen.net),signed(nepal.net),chosen.net,nepal.net],
      ["Annual growth",rate(chosen.rate),rate(nepal.rate),chosen.rate,nepal.rate],
      ["World share",plainPercent(chosen.share),plainPercent(nepal.share)]
    ];
    metrics.forEach(([name,a,b,valueA,valueB])=>{
      const r=el("tr");const th=el("td",null,name);
      r.append(th,el("td",valueA===undefined?"":valueA<0?"change negative":"change positive",a),el("td",valueB===undefined?"":valueB<0?"change negative":"change positive",b));tbody.append(r);
    });
    table.append(tbody);$("worldComparison").replaceChildren(table);
  }
  function renderTable(){
    const data=filtered(),maxPage=Math.max(0,Math.ceil(data.length/pageSize)-1);
    state.page=Math.max(0,Math.min(state.page,maxPage));
    const a=state.page*pageSize,b=Math.min(a+pageSize,data.length),target=$("worldTable");
    target.replaceChildren();
    if(!data.length){const tr=el("tr"),td=el("td","note","No countries or areas match your search.");td.colSpan=5;tr.append(td);target.append(tr)}
    data.slice(a,b).forEach(d=>{
      const cls=[d.sourceName===state.selected?"selected":"",d===nepal?"nepal-row":""].filter(Boolean).join(" ");
      const tr=el("tr",cls),first=el("td"),button=el("button","row-name",d.name);
      button.type="button";button.setAttribute("aria-label",d.name+(d===nepal?", open Nepal census":", compare with Nepal"));
      button.addEventListener("click",e=>{e.stopPropagation();selectCountry(d.sourceName)});
      tr.addEventListener("click",()=>selectCountry(d.sourceName));first.append(button,el("small",null,d.region+(d===nepal?" · Focus country":"")));
      const changeClass=d.net<0?"change negative":d.net>0?"change positive":"change";
      tr.append(first,el("td",null,number.format(d.p25)),el("td",null,number.format(d.p26)),el("td",changeClass,signed(d.net)),el("td",changeClass,rate(d.rate)));
      target.append(tr);
    });
    $("worldPageInfo").textContent=data.length?number.format(a+1)+"–"+number.format(b)+" of "+number.format(data.length)+" countries and areas":"0 results";
    $("worldPrev").disabled=state.page===0;$("worldNext").disabled=state.page>=maxPage;
  }
  function updateMode(mode){
    state.mode=mode;state.sort=mode;state.page=0;$("worldSort").value=mode;
    $("worldModes").querySelectorAll("button").forEach(button=>{
      const active=button.dataset.worldMode===mode;button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active));
    });
    renderRanking();renderTable();
  }
  function downloadCsv(){
    const quote=s=>'"'+String(s).replace(/"/g,'""')+'"';
    const data=[["Country or area","UN source label","Region","July 2025 population","July 2026 population","Net change","Annual growth (%)","World share 2026 (%)"],...filtered().map(d=>[d.name,d.sourceName,d.region,d.p25,d.p26,d.net,d.rate.toFixed(4),d.share.toFixed(6)])];
    const blob=new Blob(["\uFEFF"+data.map(r=>r.map(quote).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"});
    const url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download="world-population-2025-2026.csv";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  const options=sorted(rows.filter(d=>d!==nepal),"name").map(d=>{const o=el("option",null,d.name);o.value=d.sourceName;return o});
  $("worldCompare").replaceChildren(...options);$("worldCompare").value=state.selected;
  $("worldCompare").addEventListener("change",e=>selectCountry(e.target.value));
  $("worldModes").querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>updateMode(btn.dataset.worldMode)));
  $("worldRegion").addEventListener("change",e=>{state.region=e.target.value;state.page=0;renderRanking();renderTable()});
  $("worldSort").addEventListener("change",e=>{state.sort=e.target.value;state.page=0;renderTable()});
  $("worldSearch").addEventListener("input",e=>{state.query=e.target.value;state.page=0;renderTable()});
  $("worldPrev").addEventListener("click",()=>{state.page--;renderTable()});
  $("worldNext").addEventListener("click",()=>{state.page++;renderTable()});
  $("worldExport").addEventListener("click",downloadCsv);
  renderSummary();renderRanking();renderComparison();renderTable();
})();
