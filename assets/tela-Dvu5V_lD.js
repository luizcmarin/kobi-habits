import{E as e,Et as t,Tt as n,it as r,j as i,p as a,pt as o,tt as s,w as c,wt as l}from"./index-_pGhyGM_.js";import{t as u}from"./chunk.UPMWBJLC-DmX_6CD-.js";import"./carga-nq2nmx4j.js";import{n as d,r as f}from"./aparencia-Dp2I-3Ez.js";import{t as p}from"./dialogo-B8bT68pT.js";var m=[];async function h(){m=(await i()).filter(e=>e.arquivado===1)}var g=new u(`Arquivo`,h);n(`arquivo`,()=>g.esquecer());async function _(t){try{await e(t.id,!1),a(s.arquivo.restaurado),await h(),l()}catch(e){console.error(`Arquivo: trazer de volta falhou.`,e),a(s.arquivo.naoRestaurado,`danger`)}}async function v(e){if(await p({titulo:s.habito.excluirTitulo,texto:s.habito.excluirTexto(e.nome),rotuloConfirmar:s.arquivo.excluir}))try{await c(e.id),a(s.habito.excluido),await h(),l()}catch(e){console.error(`Arquivo: excluir falhou.`,e),a(s.habito.naoExcluido,`danger`)}}function y(e){return o`
    <li class="arquivado" data-habito=${e.id} style=${d(e.cor)}>
      <kk-button
        variant="text"
        data-acao="estatistica"
        @click=${()=>t(`hoje/${e.id}`)}
      >
        <kk-icon slot="prefix" name=${f(e.icone)}></kk-icon>${e.nome}
      </kk-button>
      <span>${s.arquivo.desde(r(e.arquivado_em))}</span>
      <div class="arquivado__acoes">
        <kk-button data-acao="restaurar" @click=${()=>void _(e)}>
          <kk-icon slot="prefix" name="arrow-back-up"></kk-icon>${s.arquivo.restaurar}
        </kk-button>
        <kk-button data-acao="excluir" variant="danger" @click=${()=>void v(e)}>
          <kk-icon slot="prefix" name="trash"></kk-icon>${s.arquivo.excluir}
        </kk-button>
      </div>
    </li>
  `}var b={conteudo(){let e=g.espera();return e===null?m.length===0?o`
        <kk-empty-state icon="archive" heading=${s.arquivo.vazio}>
          ${s.arquivo.vazioTexto}
        </kk-empty-state>
      `:o`<ul class="arquivados">${m.map(y)}</ul>`:e}};export{b as telaArquivo};