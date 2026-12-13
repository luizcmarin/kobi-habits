import{Dt as e,Ot as t,_t as n,p as r,tt as i,vt as a,wt as o}from"./index-_pGhyGM_.js";function s(e){return e.target.value}function c({duvida:n,frase:r}){return(i,a)=>{let c=a.conferidos.has(i)?n(i,a.valor):void 0,l=c!==void 0,u=c===void 0?a.ajuda??``:r(c),d=e=>{a.aoMudar(s(e)),a.conferidos.delete(i)&&l&&o()},f=()=>{a.conferidos.has(i)||(a.conferidos.add(i),n(i,a.valor)!==void 0&&o())};return a.linhas===void 0?e`
      <kk-input
        name=${i}
        type=${a.tipo??`text`}
        inputmode=${a.modo??t}
        label=${a.rotulo}
        help-text=${u}
        placeholder=${a.placeholder??t}
        maxlength=${a.maximo??t}
        autocapitalize=${a.palavras===!0?`words`:t}
        ?required=${a.obrigatorio===!0}
        ?data-aviso=${l}
        .value=${a.valor}
        @kk-input=${d}
        @kk-blur=${f}
      ></kk-input>
    `:e`
        <kk-textarea
          name=${i}
          label=${a.rotulo}
          rows=${a.linhas}
          help-text=${u}
          placeholder=${a.placeholder??t}
          ?data-aviso=${l}
          .value=${a.valor}
          @kk-input=${d}
          @kk-blur=${f}
        ></kk-textarea>
      `}}function l(e){let t=Number(e.trim().replace(`,`,`.`));return Number.isFinite(t)?t:0}var u=class{constructor(e,t,n=()=>{}){this.casa=e,this.nome=t,this.depois=n}casa;nome;depois;conferidos=new Set;valor=null;motivo=``;gravando=!1;depoisDesta;get atual(){return this.valor}get aberta(){return this.valor!==null}get recusa(){return this.motivo}abrir=(e,t)=>{this.valor={...e},this.motivo=``,this.depoisDesta=t,this.conferidos.clear(),o()};fechar=()=>{this.esquecer(),o()};esquecer=()=>{this.valor=null,this.motivo=``};alterar=e=>{this.valor!==null&&(this.valor={...this.valor,...e})};recusar=e=>{this.motivo=e,o()};aoVoltar=()=>this.valor!==null&&(this.fechar(),!0);async gravar(e){if(this.gravando)return!1;this.gravando=!0;let t;try{t=await e.operacao()}catch(t){let n=e.recusa?.(t)??``;return n===``?(console.error(`${this.nome}: a grava\xE7\xE3o falhou.`,t),this.casa.avisar(e.falha,`danger`),o(),!1):(this.recusar(n),!1)}finally{this.gravando=!1}if(t===!1)return!1;let{depois:n}=e,r=t;return this.esquecer(),this.casa.avisar(e.feito,e.variante??`success`),await this.terminar(n===void 0?void 0:()=>n(r)),!0}async excluir(e){let{depois:t,...r}=e,i=this.casa.frases();return await n(i,{rotuloConfirmar:i.excluir,variante:`danger`,...r,avisar:this.casa.avisar})?(this.esquecer(),await this.terminar(t),!0):!1}desenhar(e){if(this.valor===null)return t;let{salvar:n,excluir:r,...i}=e(this.valor),o=e=>()=>{this.valor!==null&&(this.motivo=``,e(this.valor))};return a(this.casa.frases(),{...i,recusa:this.motivo,fechar:this.fechar,salvar:o(n),excluir:r===void 0?void 0:o(r)})}async terminar(e){await(e??this.depoisDesta??this.depois)(),o()}};function d(e){return(t,n)=>new u(e,t,n)}function f(t){let{carga:n,ficha:r,novo:i}=t,a=()=>{let n=t.frases();return e`
      <kk-empty-state icon=${t.icone} heading=${n.vazio}>
        ${n.vazioTexto}
        <kk-button slot="action" name="novo" variant="primary" @click=${i}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${n.novo}
        </kk-button>
      </kk-empty-state>
    `};return{aoVoltar:()=>r.aoVoltar(),acoes(){if(n.terminou)return e`
        <kk-icon-button name="plus" label=${t.frases().novo} @click=${i}></kk-icon-button>
      `},conteudo(){let r=n.espera();return r===null?e`${t.vazio()?a():t.lista()} ${t.dialogo()}`:r}}}var p=d({frases:()=>i.acoes,avisar:r});export{c as i,f as n,l as r,p as t};