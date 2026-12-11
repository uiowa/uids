import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{K as t,at as n,mt as r}from"./iframe-iDwReAPh.js";import{c as i,i as a,l as o,o as s,r as c,s as l,t as u}from"./tokenDisplay-CY0zCNr0.js";function d(e){let t=e.trim();t=t.replace(_,x).replace(v,x),t=t.replace(b,`\0`);let n=0,r=t.length;for(;t.charAt(n)===`\0`;)n++;if(n===r)return[];for(;t.charAt(r-1)===`\0`;)r--;return t.slice(n,r).split(/\0/g)}function f(e){let t=d(e);for(let e=0;e<t.length;e++){let n=t[e],r=y.exec(n);if(r){let i=r.index+(r[1]??r[2]).length;t.splice(e,1,n.slice(0,i),n.slice(i))}}return t}function p(e,t){let[n,r,i]=g(e,t);return n+r.map(h(t?.locale)).join(t?.delimiter??` `)+i}function m(e,t){return p(e,{delimiter:`-`,...t})}function h(e){return e===!1?e=>e.toLowerCase():t=>t.toLocaleLowerCase(e)}function g(e,t={}){let n=t.split??(t.separateNumbers?f:d),r=t.prefixCharacters??S,i=t.suffixCharacters??S,a=0,o=e.length;for(;a<e.length;){let t=e.charAt(a);if(!r.includes(t))break;a++}for(;o>a;){let t=o-1,n=e.charAt(t);if(!i.includes(n))break;o=t}return[e.slice(0,a),n(e.slice(a,o)),e.slice(o)]}var _,v,y,b,x,S;function C(){return(C=e((()=>{_=/([\p{Ll}\d])(\p{Lu})/gu,v=/(\p{Lu})([\p{Lu}][\p{Ll}])/gu,y=/(\d)\p{Ll}|(\p{L})\d/u,b=/[^\p{L}\d]+/giu,x=`$1\0$2`,S=``})))()}function w(e,t,n){if(!/^[a-z][a-z0-9-]*$/.test(n))throw Error(`${t.join(`.`)} declares an invalid variant name "${n}"`);let r=`.${t[0]}--${n}`,i=e;for(let e of t.slice(0,-1))i=i?.[e],r=i?.$extensions?.[`edu.uiowa.variants`]?.[n]??r;return r}function T(e,t){let n=new Set,r=`breakpoint.${e}`,i;for(;;){if(n.has(r))throw Error(`responsive breakpoint "${e}" has a circular reference at "${r}"`);n.add(r);let a=t(r);if(!a)throw Error(`responsive breakpoint "${e}" references unknown token "${r}"`);i=a.$value;let o=E(i);if(!o)break;r=o}if(!i||i.unit!==`px`||typeof i.value!=`number`)throw Error(`responsive breakpoint "${e}" did not resolve to a px dimension`);return i.value}var E;function D(){return(D=e((()=>{E=e=>{let t=typeof e==`string`&&/^\{([^{}]+)\}$/.exec(e);return t?t[1]:null}})))()}function O(e,t,n){let r=Object.entries(e.$extensions?.[N]??{}).map(([e,t])=>{let n=T(e,z);return{id:`bp:${e}`,label:`At ${n}px and up (${e})`,px:n,ref:I(t),literal:L(t)}}).sort((e,t)=>e.px-t.px),i=Object.entries(e.$extensions?.[P]??{}).map(([e,r])=>({id:`variant:${e}`,label:`${w(n,t,e)} (${e} variant)`,ref:I(r),literal:L(r)}));return[...r,...i]}function k(e,t,n,r,i){let a=e.$type??n;if(`$value`in e){let n=t.at(-1);r.push({path:t,name:F(t),ref:I(e.$value),literal:L(e.$value),kind:u[n]?n:a===`color`?`color`:`other`,overrides:O(e,t,i)})}else for(let[n,o]of Object.entries(e))!n.startsWith(`$`)&&typeof o==`object`&&o&&k(o,[...t,n],a,r,i)}function A(e){let t=e.overrides.length?e.ref:e.name;return[{key:e.name,label:e.name,override:!1,kind:e.kind,ref:e.ref,value:t?c(t):e.literal,css:B(t,e.literal)},...e.overrides.map(t=>({key:`${e.name}|${t.id}`,label:t.label,override:!0,kind:e.kind,ref:t.ref,value:t.ref?c(t.ref):t.literal,css:B(t.ref,t.literal)}))]}function j(e){let t=[];return k(e,[],void 0,t,e),t}function M(e){let t=j(e),i=Object.keys(e).filter(e=>!e.startsWith(`$`));if(i.length!==1)throw Error(`componentTokensStory expects one component group in its token file, found ${i.length?i.join(`, `):`none`}`);let[a]=i,o=`${a[0].toUpperCase()}${a.slice(1).replace(/-/g,` `)}`;return{name:`Tokens`,parameters:{layout:`fullscreen`,controls:{disable:!0},html:{disable:!0},docs:{source:{code:null}}},render:()=>({setup(){let e=r([]);n(()=>{e.value=V.map(({title:e,preview:n,has:r})=>({title:e,preview:n,rows:t.filter(e=>r(e.kind)).flatMap(A)})).filter(e=>e.rows.length)});let i=t.some(e=>e.overrides.length);return{sections:e,title:o,hasOverrides:i,specimenStyle:e=>({[u[e.kind]]:e.css})}},template:`
        <div class="tk">
          <h1>{{ title }} tokens</h1>
          <p>Each preview is drawn by the token it references.</p>
          <p v-if="hasOverrides" class="tk__note">
            An indented row is a value that replaces the token's default at a breakpoint or when a
            modifier class is on the component.
          </p>

          <template v-for="section in sections" :key="section.title">
            <h2>{{ section.title }}</h2>
            <table>
              <thead>
                <tr><th>Token</th><th>References</th><th>Resolves to</th><th v-if="section.preview">{{ section.preview }}</th></tr>
              </thead>
              <tbody>
                <tr v-for="row in section.rows" :key="row.key" :class="{ tk__override: row.override }">
                  <td><code :class="{ tk__note: row.override }">{{ row.label }}</code></td>
                  <td><code class="tk__note">{{ row.ref }}</code></td>
                  <td><code>{{ row.value }}</code></td>
                  <td v-if="section.title === 'Color'"><span class="tk__swatch" :style="{ background: row.css }"></span></td>
                  <td v-else-if="section.preview">
                    <span v-if="row.kind === 'line-height'" class="tk__leading" :style="specimenStyle(row)">Aa Hawkeye Aa Hawkeye Aa Hawkeye</span>
                    <span v-else class="tk__specimen" :style="specimenStyle(row)">Aa Hawkeye</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </template>
        </div>
      `})}}var N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{t(),C(),o(),l(),D(),a(),N=`edu.uiowa.responsive`,P=`edu.uiowa.variant`,F=e=>`--${m([`uiowa`,...e].join(` `))}`,I=e=>{let t=E(e);return t?F(t.split(`.`)):null},L=e=>I(e)?null:typeof e==`object`&&e&&`unit`in e?`${e.value}${e.unit}`:String(e),R={breakpoint:{...i.breakpoint,...s.breakpoint}},z=e=>e.split(`.`).reduce((e,t)=>e?.[t],R),B=(e,t)=>e?`var(${e})`:t,V=[{title:`Color`,preview:`Swatch`,has:e=>e===`color`},{title:`Typography`,preview:`Specimen`,has:e=>!!u[e]},{title:`Other`,preview:null,has:e=>e===`other`}]})))()}export{H as n,M as t};