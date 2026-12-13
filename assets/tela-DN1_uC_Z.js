import{A as e,Tt as t,it as n,l as r,pt as i,tt as a,u as o}from"./index-_pGhyGM_.js";import{t as s}from"./chunk.UPMWBJLC-DmX_6CD-.js";import"./carga-nq2nmx4j.js";import{t as c}from"./aparencia-Dp2I-3Ez.js";var l={primeiro_habito:{icone:`shoe`,cor:c.laranja,secreta:!1},tres_num_dia:{icone:`rocket`,cor:c.anil,secreta:!1},dia_completo:{icone:`checks`,cor:c.verde,secreta:!1},semana:{icone:`flame`,cor:c.laranja,secreta:!1},mes:{icone:`calendar-star`,cor:c.vermelho,secreta:!1},cem_dias:{icone:`mountain`,cor:c.roxo,secreta:!1},ano:{icone:`crown`,cor:c.ambar,secreta:!1},marcas_365:{icone:`medal`,cor:c.azul,secreta:!1},de_volta:{icone:`repeat`,cor:c.ciano,secreta:!0},antes_tarde:{icone:`history`,cor:c.oliva,secreta:!0},ano_novo:{icone:`confetti`,cor:c.rosa,secreta:!0},pausa:{icone:`player-pause`,cor:c.grafite,secreta:!1},para_depois:{icone:`hourglass`,cor:c.marrom,secreta:!0},primeira_nota:{icone:`feather`,cor:c.verde,secreta:!1},diario_em_dia:{icone:`notes`,cor:c.azul,secreta:!1},cem_paginas:{icone:`book-2`,cor:c.roxo,secreta:!1},inspirado:{icone:`sparkles`,cor:c.ambar,secreta:!1},prevenido:{icone:`shield-check`,cor:c.anil,secreta:!1}},u=new Map,d=new s(`Conquistas`,async()=>{u=new Map((await e()).map(e=>[e.conquista,e]))});t(`conquistas`,()=>d.esquecer());function f(e){let t=l[e],o=u.get(e),s=o===void 0&&t.secreta,c=s?a.conquistas.secreta:r(`conquista`,e),d=s?a.conquistas.secretaTexto:a.conquistas.descricoes[e];return i`
    <li
      class="medalha"
      data-conquista=${e}
      ?data-ganha=${o!==void 0}
      style=${`--medalha: ${t.cor}`}
    >
      <span class="medalha__disco" aria-hidden="true">
        <kk-icon name=${s?`lock`:t.icone}></kk-icon>
      </span>
      <span class="medalha__nome">${c}</span>
      <span class="medalha__texto">${d}</span>
      <span class="medalha__quando">
        ${o===void 0?a.conquistas.falta:a.conquistas.ganha(n(o.dia))}
      </span>
    </li>
  `}var p={conteudo(){let e=d.espera();if(e!==null)return e;let t=o.conquista,n=[...t.filter(e=>u.has(e)),...t.filter(e=>!u.has(e))];return i`
      <p class="conquistas__resumo">
        <kk-progress-bar
          value=${Math.round(u.size/t.length*100)}
          label=${a.conquistas.resumo(u.size,t.length)}
        ></kk-progress-bar>
        <span>${a.conquistas.resumo(u.size,t.length)}</span>
      </p>
      <ul class="medalhas">${n.map(f)}</ul>
    `}};export{p as telaConquistas};