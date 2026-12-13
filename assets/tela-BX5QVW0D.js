import{Ct as e,Dt as t,I as n,L as r,Ot as i,S as a,Tt as o,_ as s,b as c,c as l,g as u,m as d,p as f,pt as p,rt as m,s as h,tt as g,v as _,wt as v,x as y}from"./index-_pGhyGM_.js";import{t as b}from"./chunk.UPMWBJLC-DmX_6CD-.js";import"./carga-nq2nmx4j.js";import{n as x,t as S}from"./ficha-CCSsTpua.js";function C(e,t,n){let r=e.indexOf(t);if(n===`ArrowRight`)return e[(r+1)%e.length];if(n===`ArrowLeft`)return e[(r-1+e.length)%e.length];if(n===`Home`)return e[0];if(n===`End`)return e[e.length-1]}function w(e){let{abas:n,atual:r,prefixo:i,ir:a}=e,o=e=>{let t=C(n,r,e.key);t!==void 0&&(e.preventDefault(),a(t,!0))};return t`
    <div class=${e.classe?`chips ${e.classe}`:`chips`} role="tablist" aria-label=${e.rotulo}>
      ${n.map(n=>t`
          <button
            type="button"
            class="chip"
            role="tab"
            id=${`${i}-aba-${n}`}
            aria-controls=${`${i}-painel`}
            aria-selected=${r===n}
            tabindex=${r===n?0:-1}
            ?data-ativo=${r===n}
            @click=${()=>a(n)}
            @keydown=${o}
          >
            <kk-icon name=${e.icones[n]}></kk-icon>
            ${e.nome(n)}
          </button>
        `)}
    </div>
  `}function T({acessibilidade:e,tema:n,notificar:r,frases:a}){let{lerAcessibilidade:o,mudarAcessibilidade:c}=e;function l(e){c(e),v()}function d(e,n,r){return t`
      <kk-switch
        class="kk-acessibilidade__opcao"
        name=${e}
        help-text=${r}
        ?checked=${o()[e]}
        @kk-change=${t=>{l({[e]:t.target.checked})}}
      >
        ${n}
      </kk-switch>
    `}function f(){let e=o().texto;return t`
      <div class="kk-acessibilidade__opcao">
        <span class="kk-acessibilidade__rotulo" id="a11y-texto">${a.texto}</span>
        <div class="kk-acessibilidade__graus" role="radiogroup" aria-labelledby="a11y-texto">
          ${s.map(n=>t`
              <button
                type="button"
                class="chip kk-acessibilidade__grau"
                role="radio"
                aria-checked=${n===e}
                ?data-ativo=${n===e}
                data-grau=${n}
                style="font-size: ${n/100}em"
                @click=${()=>l({texto:n})}
              >
                ${a.grau(n)}
              </button>
            `)}
        </div>
        <p class="kk-acessibilidade__ajuda">${a.textoAjuda}</p>
      </div>
    `}function p(){return t`
      <kk-switch
        class="kk-acessibilidade__opcao"
        help-text=${a.temaAjuda}
        ?checked=${n.temaAtual()===`escuro`}
        @kk-change=${e=>{n.aplicarTema(e.target.checked?`escuro`:`claro`),v()}}
      >
        ${a.tema}
      </kk-switch>
    `}function m(e,n,r){return t`
      <div class="kk-acessibilidade__sistema">
        <kk-icon name=${e}></kk-icon>
        <div>
          <strong>${n}</strong>
          <p>${r}</p>
        </div>
      </div>
    `}let h=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return t`
    <div class="kk-acessibilidade">
      <p class="kk-acessibilidade__intro">${a.intro}</p>

      <h3 class="secao"><kk-icon name="eye"></kk-icon>${a.visao}</h3>
      ${f()} ${p()}
      ${d(`contraste`,a.contraste,a.contrasteAjuda)}
      ${d(`sublinhar`,a.sublinhar,a.sublinharAjuda)}
      ${d(`espacamento`,a.espacamento,a.espacamentoAjuda)}

      <h3 class="secao"><kk-icon name="player-pause"></kk-icon>${a.movimentoSecao}</h3>
      ${d(`movimento`,a.movimento,a.movimentoAjuda)}
      ${h?t`<p class="kk-acessibilidade__nota">${a.movimentoSistema}</p>`:i}

      <h3 class="secao"><kk-icon name="hand-finger"></kk-icon>${a.toqueSecao}</h3>
      ${d(`alvos`,a.alvos,a.alvosAjuda)} ${d(`foco`,a.foco,a.focoAjuda)}

      <h3 class="secao"><kk-icon name="ear"></kk-icon>${a.avisosSecao}</h3>
      ${_()?d(`vibrar`,a.vibrar,a.vibrarAjuda):t`<p class="kk-acessibilidade__nota">${a.semVibracao}</p>`}

      <h3 class="secao"><kk-icon name="device-mobile"></kk-icon>${a.sistemaSecao}</h3>
      ${m(`speakerphone`,a.leitorTitulo,a.leitorTexto)}
      ${m(`typography`,a.fonteTitulo,a.fonteTexto)}
      ${m(`zoom-in`,a.zoomTitulo,a.zoomTexto)}

      <div class="kk-acessibilidade__normas">
        <kk-icon name="accessible"></kk-icon>
        <p>${a.normas}</p>
      </div>

      <kk-button
        class="kk-acessibilidade__restaurar"
        variant="neutral"
        outline
        @click=${()=>{l(u),r(a.restaurado,`neutral`)}}
      >
        <kk-icon slot="prefix" name="refresh"></kk-icon>
        ${a.restaurar}
      </kk-button>
    </div>
  `}function E(){return T({acessibilidade:d,tema:{temaAtual:y,aplicarTema:c},notificar:f,frases:g.acessibilidade})}var D=a,O=``,k=new b(`Ajustes`,async()=>{D=await n(),O=``});o(`ajustes`,()=>{k.esquecer(),L=null});async function A(t){D={...D,...t},O=g.ajustes.salvando,v();try{D=await r(t),O=g.ajustes.salvoAs(m(Date.now()))}catch(t){console.error(`Ajustes: a gravação falhou.`,t),O=e(t)}v()}function j(){return p`
    <div class="formulario">
      <p class="ajustes__status" aria-live="polite">${O}</p>
      <p class="ajustes__intro">${g.ajustes.calendarioIntro}</p>

      <kk-select
        name="calendario"
        label=${g.ajustes.calendario}
        .value=${D.calendario}
        @kk-change=${e=>{let t=h(`calendario`,x(e));t!==void 0&&A({calendario:t})}}
      >
        ${l(`calendario`)}
      </kk-select>

      <kk-switch
        name="destacarHoje"
        help-text=${g.ajustes.destacarHojeAjuda}
        ?checked=${D.destacarHoje}
        @kk-change=${e=>void A({destacarHoje:S(e)})}
      >
        ${g.ajustes.destacarHoje}
      </kk-switch>
      <kk-switch
        name="nomesDosDias"
        help-text=${g.ajustes.nomesDosDiasAjuda}
        ?checked=${D.nomesDosDias}
        @kk-change=${e=>void A({nomesDosDias:S(e)})}
      >
        ${g.ajustes.nomesDosDias}
      </kk-switch>
      <kk-switch
        name="numerosDosDias"
        help-text=${g.ajustes.numerosDosDiasAjuda}
        ?checked=${D.numerosDosDias}
        @kk-change=${e=>void A({numerosDosDias:S(e)})}
      >
        ${g.ajustes.numerosDosDias}
      </kk-switch>
    </div>
  `}var M=[`calendario`,`acessibilidade`],N={calendario:`#/ajustes`,acessibilidade:`#/ajustes/acessibilidade`},P={calendario:`calendar`,acessibilidade:`accessible`};function F(e){return e===`acessibilidade`?g.ajustes.abaAcessibilidade:g.ajustes.abaCalendario}var I=`calendario`,L=null;function R(e,t=!1){I=e,history.replaceState(history.state,``,N[e]),v(),t&&document.querySelector(`#ajustes-aba-${e}`)?.focus()}function z(){return w({abas:M,atual:I,prefixo:`ajustes`,rotulo:g.ajustes.abas,icones:P,nome:F,ir:R,classe:`ajustes__abas`})}function B(e){let t=e.args[0];return M.find(e=>e===t)??`calendario`}var V={conteudo(e){let t=e.args.join(`/`);t!==L&&(I=B(e),L=t);let n=I===`acessibilidade`?null:k.espera();return p`
      ${z()}
      <div id="ajustes-painel" role="tabpanel" aria-labelledby=${`ajustes-aba-${I}`}>
        ${n??(I===`acessibilidade`?E():j())}
      </div>
    `}};export{V as telaAjustes};