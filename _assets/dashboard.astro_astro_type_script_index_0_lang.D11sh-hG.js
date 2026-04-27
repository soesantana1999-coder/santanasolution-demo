import{a as m}from"./api.BzfsdLxX.js";import{a as p}from"./audio.DR4lfrSW.js";import{c as b}from"./motion.C9IGZtWT.js";const r=t=>t.toLocaleString("es-ES"),u=(t,e="")=>t>=1e9?(t/1e9).toFixed(2)+" B"+e:t>=1e6?(t/1e6).toFixed(2)+" M"+e:t>=1e3?(t/1e3).toFixed(2)+" k"+e:t.toFixed(0)+e;function n(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function _(t){return t?t==="0".repeat(64)?"0×64 (cadena vacía)":t.slice(0,16)+"…":"—"}function l(t,e,a,o){const s=document.querySelector(`[data-kpi="${t}"]`);if(s){o!==void 0&&Number.isFinite(o)?(s.classList.add("tabular"),b(s,o,{duration:1100,decimals:0})):s.textContent=e;const c=s.closest(".kpi-card");if(c&&c.classList.remove("kpi-card--placeholder"),a){const i=c?.querySelector(".kpi-card__meta");i&&(i.textContent=a)}}}async function v(){try{const t=await m.dashboard(),e=t.kpis;l("total_skus",r(e.total_skus),"sobre catálogo completo",e.total_skus),l("total_proveedores",r(e.total_proveedores),"distribuidos en 8 países",e.total_proveedores),l("auditorias_caducadas",r(e.auditorias_caducadas),"requieren revisión",e.auditorias_caducadas);const a=document.getElementById("panel-magnitudes");a.innerHTML=`
          <div><dt>Facturación auditada</dt><dd class="mono">€ ${u(e.facturacion_eur)}</dd></div>
          <div><dt>CO₂ scope 3</dt><dd class="mono">${u(e.co2_total_kg," kg")}</dd></div>
          <div><dt>Agua consumida</dt><dd class="mono">${u(e.agua_total_litros," l")}</dd></div>
          <div><dt>Envíos auditados</dt><dd class="mono">${r(e.total_envios)}</dd></div>
        `;const o=Object.entries(t.distribuciones?.paises_proveedores||{}).sort((i,d)=>Number(d[1])-Number(i[1])),s=Math.max(1,...o.map(([,i])=>Number(i)));document.getElementById("dist-paises").innerHTML=o.map(([i,d])=>{const g=Number(d)/s*100;return`
              <li class="distribution-list__row">
                <span class="distribution-list__label">${n(i)}</span>
                <span class="distribution-list__bar" aria-hidden="true">
                  <span class="distribution-list__bar-fill" style="width:${g.toFixed(1)}%"></span>
                </span>
                <span class="distribution-list__value mono">${d}</span>
              </li>`}).join("");const c=Object.entries(t.distribuciones?.certificaciones||{}).sort((i,d)=>Number(d[1])-Number(i[1]));document.getElementById("dist-certs").innerHTML=c.map(([i,d])=>`
            <li class="cert-grid__item">
              <span class="cert-grid__name">${n(i)}</span>
              <span class="cert-grid__count mono">${d}</span>
            </li>`).join("")}catch(t){const e=String(t.message??t);["total_skus","total_proveedores","auditorias_caducadas","chain_entries"].forEach(a=>l(a,"⚠","backend offline")),document.getElementById("panel-magnitudes").innerHTML='<div><dt>Error</dt><dd class="mono">backend no responde</dd></div>',document.getElementById("dist-paises").innerHTML=`<li class="distribution-list__loading mono text-muted">⚠ ${n(e)}</li>`,document.getElementById("dist-certs").innerHTML=`<li class="distribution-list__loading mono text-muted">⚠ ${n(e)}</li>`}}async function y(){try{const t=await m.chainStatus();l("chain_entries",r(t.total_entries),t.valid?"cadena válida":"cadena inválida",t.total_entries),document.getElementById("chain-entries").textContent=r(t.total_entries),document.getElementById("chain-root").textContent=_(t.merkle_root_current),document.getElementById("chain-valid").textContent=t.valid?"OK":"CORRUPTA",document.getElementById("chain-license").textContent=t.license;const e=document.getElementById("chain-status-chip"),a=document.getElementById("chain-status-label");e.dataset.status=t.valid?"ok":"error",a.textContent=t.valid?`cadena OK · ${t.total_entries} entries`:"cadena corrupta"}catch(t){const e=String(t.message??t);l("chain_entries","⚠","endpoint offline"),["chain-entries","chain-root","chain-valid","chain-license"].forEach(a=>{document.getElementById(a).textContent="⚠"}),document.getElementById("chain-status-label").textContent=e.slice(0,60),document.getElementById("chain-status-chip").dataset.status="error"}}async function h(t=5){const e=document.getElementById("batch-table");e.innerHTML=`<p class="distribution-list__loading mono text-muted">ejecutando ${t} auditorías en paralelo…</p>`;try{const a=await m.auditBatch(t,!1),o=(a.resultados??[]).slice(0,t);if(!o.length){e.innerHTML='<p class="distribution-list__loading mono text-muted">sin resultados</p>';return}e.innerHTML=`
          <table class="batch-table__table">
            <thead>
              <tr>
                <th scope="col">SKU</th>
                <th scope="col">Tipo de hallazgo</th>
                <th scope="col">Veredicto</th>
                <th scope="col">Severidad</th>
                <th scope="col">Hash</th>
              </tr>
            </thead>
            <tbody>
              ${o.map(s=>{const c=s.veredicto==="OK"?"ok":s.severidad==="critica"?"error":"warn";return`
                  <tr>
                    <td><a class="mono" href="/santanasolution-demo/auditor?sku=${n(s.sku_id)}">${n(s.sku_id)}</a></td>
                    <td class="text-dim">${n(s.tipo_anomalia??"—")}</td>
                    <td><span class="chip" data-status="${c}"><span class="dot" aria-hidden="true"></span>${n(String(s.veredicto).replace("_"," "))}</span></td>
                    <td class="text-dim">${n(s.severidad??"—")}</td>
                    <td class="mono">${_(s.hash_decision)}</td>
                  </tr>`}).join("")}
            </tbody>
          </table>
          <p class="batch-table__summary text-dim">${a.total_auditados} auditadas · ${a.anomalias} anomalías</p>
        `,p.play("success")}catch(a){e.innerHTML=`<p class="distribution-list__loading mono" style="color: var(--color-error);">⚠ ${n(String(a.message??a))}</p>`,p.play("error")}}document.getElementById("run-batch")?.addEventListener("click",()=>h(5));v();y();h(5);
