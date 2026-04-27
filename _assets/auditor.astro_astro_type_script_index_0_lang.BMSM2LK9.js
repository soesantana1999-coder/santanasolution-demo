import{a as $}from"./api.BzfsdLxX.js";import{a as c}from"./audio.DR4lfrSW.js";import{t as b}from"./motion.C9IGZtWT.js";const i=document.getElementById("sku-list"),r=document.getElementById("result-body"),l=document.querySelector(".result__title"),u=document.querySelector(".result__sub"),d=document.getElementById("chrono-value"),_=document.getElementById("hash-display"),C=document.getElementById("model-display"),y=Array.from(document.querySelectorAll(".picker__chip")),w=document.getElementById("audit-random");let h="",v=[];async function E(){try{const e=await $.listSkus({size:200});v=Array.isArray(e)?e:e.items??[],S();const s=new URLSearchParams(window.location.search).get("sku");s&&g(s)}catch(e){i.innerHTML=`
          <div class="picker__loading">
            <p class="mono text-muted">⚠ backend no responde · ${n(String(e.message??e))}</p>
            <p class="mono text-muted" style="margin-top: 0.5rem; font-size: 0.7rem;">
              Comprueba que el backend FastAPI corre en localhost:8000
            </p>
          </div>
        `}}function S(){const e=h?v.filter(a=>a.categoria?.toLowerCase()===h):v;if(!e.length){i.innerHTML='<p class="picker__loading mono text-muted">Sin SKUs en esta categoría.</p>';return}i.innerHTML=e.slice(0,80).map(a=>`
          <button type="button" class="sku-item" data-sku="${x(a.sku_id)}" data-sound>
            <span class="sku-item__id">${n(a.sku_id)}</span>
            <span class="sku-item__name">${n(a.nombre||"—")}</span>
            <span class="sku-item__cat">${n(a.categoria||"")}</span>
          </button>`).join(""),i.querySelectorAll(".sku-item").forEach(a=>{a.addEventListener("click",()=>g(a.dataset.sku))})}y.forEach(e=>{e.addEventListener("click",()=>{y.forEach(a=>a.classList.remove("is-active")),e.classList.add("is-active"),h=e.dataset.cat??"",S()})});w?.addEventListener("click",()=>T());async function g(e){i.querySelectorAll(".sku-item").forEach(t=>{t.classList.toggle("is-selected",t.dataset.sku===e)}),l.textContent=`Auditando ${e}…`,u.textContent="Llamando agente. Calculando hash de la decisión.",r.innerHTML=`<div class="result__placeholder"><p class="mono text-muted">solicitud enviada · ${e}</p></div>`,d.textContent="…";const a=performance.now();try{const t=await $.audit(e,!0),s=Math.round(performance.now()-a);A(t,s),c.play(t.auditoria.veredicto==="OK"?"success":"error")}catch(t){r.innerHTML=`
          <div class="result__placeholder">
            <p class="mono" style="color: var(--color-error);">⚠ error · ${n(String(t.message??t))}</p>
          </div>`,d.textContent="—",c.play("error")}}async function T(){l.textContent="Auditando 5 SKUs al azar…",u.textContent="Lote en paralelo.",d.textContent="…";const e=performance.now();try{const a=await $.auditBatch(5,!1),t=Math.round(performance.now()-e);H(a.resultados??[],t),c.play("success")}catch(a){r.innerHTML=`<div class="result__placeholder"><p class="mono" style="color: var(--color-error);">⚠ ${n(String(a.message??a))}</p></div>`,c.play("error")}}function A(e,a){const t=e.auditoria,s=t.veredicto==="OK"?"ok":t.veredicto?.includes("CRITICO")?"crit":"anom",p=t.veredicto==="OK"?"ok":t.severidad==="critica"?"error":"warn";l.innerHTML=`${n(e.sku.sku_id)} — <span class="result__title-veredicto">${n(t.veredicto.replace("_"," "))}</span>`,u.textContent=`${n(e.sku.nombre||"—")} · ${n(e.sku.categoria||"—")} · proveedor ${n(e.proveedor.id??"—")}`,d.textContent=String(a);const k=(t.evidencia_cruzada??[]).slice(0,6);r.innerHTML=`
        <div class="audit-detail audit-detail--${s}">
          <header class="audit-detail__head">
            <span class="chip" data-status="${p}">
              <span class="dot" aria-hidden="true"></span>${n(t.veredicto.replace("_"," "))}
            </span>
            ${t.severidad?`<span class="chip">severidad · ${n(t.severidad)}</span>`:""}
            ${t.tipo_anomalia?`<span class="chip">${n(t.tipo_anomalia)}</span>`:""}
          </header>

          <dl class="audit-detail__metrics">
            ${o("SKU",e.sku.sku_id)}
            ${o("Proveedor",e.proveedor.id??"—")}
            ${o("Modelo",t.modelo_usado)}
            ${o("Tiempo agente",`${t.tiempo_ms??0} ms`)}
            ${o("Tiempo total RTT",`${a} ms`)}
            ${o("Hash",f(t.hash_decision))}
          </dl>

          <p class="audit-detail__reasoning">
            <span class="label">razonamiento literal del agente</span>
            ${n(t.razonamiento)}
          </p>

          ${k.length?`
            <ul class="audit-detail__evidence">
              ${k.map(L=>`<li>${n(String(L))}</li>`).join("")}
            </ul>
          `:""}

          ${t.accion_recomendada?`
            <p class="audit-detail__reasoning">
              <span class="label">acción recomendada</span>
              ${n(t.accion_recomendada)}
            </p>
          `:""}
        </div>
      `,_.textContent="hash · ";const m=document.createElement("span");m.className="mono",_.appendChild(m),b(m,f(t.hash_decision),{msPerChar:22,onChar:()=>c.play("typewriter")}),C.textContent=`modelo · ${t.modelo_usado}${t.fallback_usado?" · fallback":""}`}function H(e,a){const t=e.map(s=>{const p=s.veredicto==="OK"?"ok":s.severidad==="critica"?"error":"warn";return`
          <button type="button" class="sku-item" data-sku="${x(s.sku_id)}" data-sound>
            <span class="sku-item__id">${n(s.sku_id)}</span>
            <span class="sku-item__name">${n(String(s.tipo_anomalia??s.veredicto))}</span>
            <span class="chip" data-status="${p}">
              <span class="dot" aria-hidden="true"></span>${n(String(s.veredicto).replace("_"," "))}
            </span>
          </button>
        `}).join("");l.textContent=`Lote de ${e.length} auditorías`,u.textContent="Procesado en paralelo. Click en cualquier fila para abrir el detalle.",d.textContent=String(a),_.textContent=`lote · ${e.length} hashes`,C.textContent="modelo · batch (compact)",r.innerHTML=`<div style="display: flex; flex-direction: column;">${t}</div>`,r.querySelectorAll(".sku-item").forEach(s=>{s.addEventListener("click",()=>g(s.dataset.sku))})}function o(e,a){return`<div><dt>${n(e)}</dt><dd class="mono">${n(String(a))}</dd></div>`}function f(e){return e?e.length>16?e.slice(0,16)+"…":e:"—"}function n(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function x(e){return n(e)}E();
