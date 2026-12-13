import{$ as e,Dt as t,Et as n,Ot as r,et as i,nt as a,t as o,tt as s}from"./index-_pGhyGM_.js";import{t as c}from"./chunk.UPMWBJLC-DmX_6CD-.js";function l(e,t={}){return o(e===void 0?t:{"--kk-guia-cor":e,...t})}function u(e){let{progresso:n}=e,i=n===void 0||n.total===0?0:Math.min(n.lidos/n.total,1);return t`
    <header class="kk-guia-capa" style=${l(e.cor)}>
      <span class="kk-guia-capa__selo"><kk-icon name=${e.icone}></kk-icon></span>
      <div>
        <h2 class="kk-guia-capa__titulo">${e.titulo}</h2>
        <p class="kk-guia-capa__texto">${e.texto}</p>
      </div>
      ${n===void 0?r:t`
            <div class="kk-guia-capa__progresso">
              <span>${n.rotulo}</span>
              <span
                class="kk-guia-barra"
                role="progressbar"
                aria-label=${n.rotulo}
                aria-valuemin="0"
                aria-valuemax=${n.total}
                aria-valuenow=${n.lidos}
              >
                <span
                  class="kk-guia-barra__cheio"
                  style=${o({"--kk-guia-progresso":`${Math.round(i*100)}%`})}
                ></span>
              </span>
            </div>
          `}
    </header>
  `}function d(e){return t`<h2 class="kk-guia-secao">${e}</h2>`}function f(e){let n=e.lido!==void 0;return t`
    <button
      class="kk-guia-cartao"
      style=${l(e.cor)}
      data-topico=${e.id}
      ?data-lido=${n}
      @click=${()=>e.aoTocar()}
    >
      <span class="kk-guia-cartao__icone"><kk-icon name=${e.icone}></kk-icon></span>
      <span class="kk-guia-cartao__texto">
        ${e.sobre===void 0?r:t`<span class="kk-guia-cartao__sobre">${e.sobre}</span>`}
        <span class="kk-guia-cartao__titulo">${e.titulo}</span>
        ${e.resumo===void 0||e.resumo===``?r:t`<span class="kk-guia-cartao__resumo">${e.resumo}</span>`}
      </span>
      ${n?t`<kk-icon class="kk-guia-cartao__marca" name="circle-check" label=${e.lido??``}></kk-icon>`:t`<kk-icon class="kk-guia-cartao__marca" name="chevron-right"></kk-icon>`}
    </button>
  `}function p(e){return t`
    <header class="kk-guia-cabeca">
      <span class="kk-guia-cabeca__icone"><kk-icon name=${e.icone}></kk-icon></span>
      <div>
        <p class="kk-guia-cabeca__resumo">${e.resumo}</p>
        ${e.meta===void 0||e.meta.length===0?r:t`<div class="kk-guia-cabeca__meta">${e.meta.map(e=>t`<span>${e}</span>`)}</div>`}
      </div>
    </header>
  `}function m(e){return t`
    <aside class="kk-guia-dica">
      <kk-icon name="bulb"></kk-icon>
      <p>${e}</p>
    </aside>
  `}function h(e){return l(e)}function g(e){let t=e.trim();return t===``?1:Math.max(1,Math.ceil(t.split(/\s+/).length/200))}var _=class{constructor(e){this.chave=e}chave;ler(){try{let e=JSON.parse(localStorage.getItem(this.chave)??`[]`);return new Set(Array.isArray(e)?e.filter(e=>typeof e==`string`):[])}catch{return new Set}}tem(e){return this.ler().has(e)}quantos(e){let t=this.ler();return e.filter(e=>t.has(e)).length}marcar(e){let t=this.ler();if(t.has(e))return!1;t.add(e);try{localStorage.setItem(this.chave,JSON.stringify([...t]))}catch{}return!0}};function v(e){return e.split(`**`).map((e,n)=>n%2==1?t`<strong>${e}</strong>`:e)}function y(e){return typeof e==`string`?t`<p>${v(e)}</p>`:`titulo`in e?t`<h3>${e.titulo}</h3>`:`passos`in e?t`<ol>${e.passos.map(e=>t`<li>${v(e)}</li>`)}</ol>`:`lista`in e?t`<ul>${e.lista.map(e=>t`<li>${v(e)}</li>`)}</ul>`:m(v(e.dica))}function b(e){return e.map(e=>typeof e==`string`?e:`titulo`in e?e.titulo:`passos`in e?e.passos.join(` `):`lista`in e?e.lista.join(` `):e.dica).join(` `)}function x(e,n){let i=e.flatMap((e,t)=>typeof e==`object`&&`titulo`in e?[{id:`topico-${t}`,label:e.titulo}]:[]);return t`
    ${i.length<3?r:t`<kk-scrollspy variant="pills" below=".barra" label=${n} .items=${i}></kk-scrollspy>`}
    ${e.map((e,n)=>typeof e==`object`&&`titulo`in e?t`<h3 id=${`topico-${n}`}>${e.titulo}</h3>`:y(e))}
  `}function S({chaveDosLidos:e,idioma:i=()=>``,carregar:a,modulo:o,ordemDaHome:s,frases:l}){let m={GERAIS:[],DOS_MODULOS:[]},v=``,y=new _(e),S=new c(`Tutorial`,async()=>{let e=i();m=await a(e),v=e});function C(){return S.terminou&&v!==i()&&S.esquecer(),S.espera()}let w=()=>o(`tutorial`);function T(){let e=s(),t=t=>{let n=e.indexOf(t.modulo??``);return n===-1?e.length:n};return[...m.DOS_MODULOS].sort((e,n)=>t(e)-t(n))}function E(){return[...m.GERAIS,...T()]}function D(e){return E().find(t=>t.id===e)}function O(e){return e.modulo===void 0?void 0:o(e.modulo)}function k(e){return O(e)?.icone??e.icone??`help-circle`}function A(e,t){let r=O(e);return f({id:e.id,icone:k(e),titulo:e.titulo,resumo:e.resumo,...r===void 0?{}:{cor:r.cor},...t===void 0?{}:{sobre:t},...y.tem(e.id)?{lido:l().lido}:{},aoTocar:()=>n(`tutorial/${e.id}`)})}function j(){let e=l(),n=w(),r=E(),i=y.quantos(r.map(e=>e.id));return t`
      ${u({titulo:e.titulo,texto:e.intro,icone:n?.icone??`school`,...n===void 0?{}:{cor:n.cor},progresso:{lidos:i,total:r.length,rotulo:i===r.length?e.tudoLido:e.lidos(i,r.length)}})}

      ${d(e.paraComecar)}
      <div class="kk-guia-grade">${m.GERAIS.map(e=>A(e))}</div>

      ${d(e.modulos)}
      <div class="kk-guia-grade">${T().map(e=>A(e))}</div>
    `}function M(e){let i=l(),a=E(),o=a[a.indexOf(e)+1],s=O(e);return y.marcar(e.id),t`
      <article class="kk-guia-topico" style=${h(s?.cor??w()?.cor)}>
        ${p({icone:k(e),resumo:e.resumo,meta:[i.leitura(g(b(e.blocos)))]})}
        <div class="kk-guia-corpo">${x(e.blocos,i.nesteTopico)}</div>

        <div class="kk-guia-acoes">
          ${s===void 0?r:t`
                <kk-button variant="primary" name="abrir" @click=${()=>n(s.id)}>
                  <kk-icon slot="prefix" name=${s.icone}></kk-icon>${i.abrir(s.rotulo)}
                </kk-button>
              `}
          <kk-button name="indice" @click=${()=>n(`tutorial`)}>
            <kk-icon slot="prefix" name="list"></kk-icon>${i.todos}
          </kk-button>
        </div>

        ${o===void 0?y.quantos(a.map(e=>e.id))===a.length?t`<p class="kk-guia-fim">${i.tudoLido}</p>`:r:t`<div class="kk-guia-proximo">${A(o,i.proximo)}</div>`}
      </article>
    `}return{voltarPara(e){return e.args.length===0?`home`:`tutorial`},titulo(e){let[t]=e.args;return t===void 0?void 0:D(t)?.titulo},conteudo(e){let t=C();if(t!==null)return t;let[n]=e.args;if(n===void 0)return j();let r=D(n);return r===void 0?j():M(r)}}}function C(){return a(()=>import(`./pt-BR-CszIPowk.js`),[],import.meta.url)}var w=S({chaveDosLidos:`habits_tutorial_lidos`,carregar:()=>C(),modulo:i,ordemDaHome:()=>e().map(e=>e.id),frases:()=>({titulo:s.modulos.tutorial,intro:s.tutorial.intro,paraComecar:s.tutorial.paraComecar,modulos:s.tutorial.modulos,...s.guia})});export{w as telaTutorial};