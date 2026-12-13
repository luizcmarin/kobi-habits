import{N as e,T as t,Tt as n,ft as r,it as i,j as a,p as o,pt as s,tt as c,wt as l,z as u}from"./index-_pGhyGM_.js";import{t as d}from"./chunk.UPMWBJLC-DmX_6CD-.js";import{n as f,t as p}from"./cadastro-CsYhI1FA.js";import"./carga-nq2nmx4j.js";import{n as m,r as h}from"./aparencia-Dp2I-3Ez.js";import{n as g}from"./ficha-CCSsTpua.js";var _=[],v=[],y=0,b=null;async function x(){[_,v]=await Promise.all([e(),a()])}var S=new d(`Diário`,x),C=p(`Diário`,x),{abrir:w,alterar:T}=C;n(`diario`,()=>{S.esquecer(),C.esquecer(),b=null});function E(e){return v.find(t=>t.id===e)}function D(){return v.filter(e=>e.arquivado===0)}async function O(e){if(e.texto.trim()===``)return C.recusar(c.diario.semTexto);if(E(e.habitoId)===void 0)return C.recusar(c.diario.semHabito);await C.gravar({operacao:()=>u(e),feito:c.diario.salva,falha:c.diario.naoSalva})}async function k(e){let{id:n}=e;n!==void 0&&await C.excluir({titulo:c.diario.excluirTitulo,operacao:()=>t(n),feito:c.diario.excluida,falha:c.diario.naoExcluida})}function A(e){let t=e.id===void 0?D():v;return{classe:`nota-form`,titulo:e.id===void 0?c.diario.nova:c.diario.editar,salvar:O,excluir:e.id===void 0?void 0:k,corpo:s`
      <kk-select
        name="habito"
        label=${c.diario.habito}
        .value=${String(e.habitoId)}
        @kk-change=${e=>T({habitoId:Number(g(e))})}
      >
        ${t.map(e=>s`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
      </kk-select>
      <kk-textarea
        name="texto"
        label=${c.diario.texto}
        rows="6"
        .value=${e.texto}
        @kk-input=${e=>T({texto:g(e)})}
      ></kk-textarea>
    `}}function j(e){let t=D()[0],n=e??(y===0?t?.id:y);n===void 0?o(c.diario.semHabito,`warning`):w({habitoId:n,texto:``})}function M(e){let t=E(e.habito_id);return s`
    <button
      class="nota"
      data-nota=${e.id}
      style=${t===void 0?``:m(t.cor)}
      @click=${()=>w({id:e.id,habitoId:e.habito_id,texto:e.texto})}
    >
      <span class="nota__topo">
        <span class="nota__icone" aria-hidden="true">
          ${t===void 0?r:s`<kk-icon name=${h(t.icone)}></kk-icon>`}
        </span>
        <span class="nota__habito">${t?.nome??``}</span>
        <span class="nota__dia">${i(e.dia)}</span>
      </span>
      <span class="nota__texto">${e.texto}</span>
      <span class="nota__sequencia">${c.diario.naSequencia(e.sequencia)}</span>
    </button>
  `}function N(){return s`
    <kk-select
      class="diario__filtro"
      name="filtro"
      label=${c.diario.filtro}
      .value=${String(y)}
      @kk-change=${e=>{y=Number(g(e)),l()}}
    >
      <kk-option value="0">${c.diario.todos}</kk-option>
      ${v.map(e=>s`<kk-option value=${String(e.id)}>${e.nome}</kk-option>`)}
    </kk-select>
  `}var P=f({carga:S,ficha:C,icone:`notebook`,frases:()=>({novo:c.diario.nova,vazio:c.diario.vazio,vazioTexto:c.diario.vazioTexto}),vazio:()=>_.length===0,novo:()=>j(),lista:()=>{let e=y===0?_:_.filter(e=>e.habito_id===y);return s`
      ${N()}
      ${e.length===0?s`<p class="sutil">${c.diario.nenhumaDoHabito}</p>`:s`<div class="notas">${e.map(M)}</div>`}
    `},dialogo:()=>C.desenhar(A)});function F(e){let t=`${e.args.join(`/`)}?${e.query.toString()}`;t!==b&&S.terminou&&(b=t,y=Number(e.query.get(`habito`)??0)||0,e.args[0]===`nova`&&(j(Number(e.args[1])||void 0),history.replaceState(history.state,``,`#/diario`)))}var I={...P,conteudo(e){return F(e),P.conteudo(e)}};export{I as telaDiario};