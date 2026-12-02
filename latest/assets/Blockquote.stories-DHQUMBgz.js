import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,K as n,Q as r,Y as i,Z as a,ct as o,et as s,gt as c,nt as l,ot as u,q as d,vt as f}from"./iframe-ojZXdOFn.js";import"./_background-D8ocNrXj.js";import{n as p,t as m}from"./utlity-BiGDFcJX.js";import{n as h,t as g}from"./background-wkJ2lPjv.js";import"./_media-CWNPS27k.js";var _,v,y,b,x,S;function C(){return(C=e((()=>{n(),h(),p(),_={key:0,class:`blockquote__media media--circle`},v={class:`blockquote__content`},y={key:0,class:`blockquote__paragraph`},b={key:0,class:`blockquote__media media--circle`},x={key:0,href:`{{ url }}`},S=l({__name:`Blockquote`,props:{media_position_bottom:{type:Boolean,default:!0},content:{type:String},footer:{type:String},url:{type:String},cite_text:{type:String},orientation:{type:String,default:``},...g.props},setup(e){let n=e,l=t(()=>{let e=[`blockquote`];return g.addBackgroundClass(e,n),n.orientation&&e.push(`blockquote--${m(n.orientation)}`),e});return(t,n)=>(u(),r(`blockquote`,{class:c([...l.value,{[`blockquote--img-${e.media_position_bottom?`below`:`above`}`]:t.$slots.media}])},[e.media_position_bottom?a(``,!0):(u(),r(d,{key:0},[t.$slots.media?(u(),r(`div`,_,[o(t.$slots,`media`)])):a(``,!0)],64)),i(`div`,v,[e.content?(u(),r(`div`,y,[o(t.$slots,`content`,{},()=>[s(f(e.content),1)])])):a(``,!0),i(`footer`,null,[e.media_position_bottom?(u(),r(d,{key:0},[t.$slots.media?(u(),r(`div`,b,[o(t.$slots,`media`)])):a(``,!0)],64)):a(``,!0),i(`div`,null,[o(t.$slots,`footer`,{},()=>[s(f(e.footer),1)]),i(`cite`,null,[e.url?(u(),r(`a`,x,f(e.cite_text),1)):(u(),r(d,{key:1},[s(f(e.cite_text),1)],64))])])])])],2))}})})))()}var w;function T(){return(T=e((()=>{C(),w=S,S.__docgenInfo=Object.assign({displayName:S.name??S.__name},{exportName:`default`,displayName:`Blockquote`,description:``,tags:{},props:[{name:`media_position_bottom`,type:{name:`boolean`},defaultValue:{func:!1,value:`true`}},{name:`content`,type:{name:`string`}},{name:`footer`,type:{name:`string`}},{name:`url`,type:{name:`string`}},{name:`cite_text`,type:{name:`string`}},{name:`orientation`,type:{name:`string`},defaultValue:{func:!1,value:`''`}}],slots:[{name:`media`},{name:`content`},{name:`footer`}],sourceFiles:[`/home/runner/work/uids/uids/src/components/blockquote/Blockquote.vue`]})})))()}var E;function D(){return(D=e((()=>{E=`/latest/assets/herky-square-loMo5jDD.jpg`})))()}var O,k,A,j,M,N;function P(){return(P=e((()=>{T(),h(),D(),O={title:`Components/Blockquote`,parameters:{docs:{source:{code:null}}},component:w,tags:[`autodocs`],argTypes:{orientation:{name:`Orientation`,options:[``,`center`,`right`],control:{type:`select`,labels:{"":`Left (default)`,center:`Center`,right:`Right`}},table:{category:`Display options`}},url:{control:{type:`text`}},media_position_bottom:{control:{type:`boolean`}},footer:{control:{type:`text`}},cite_text:{control:{type:`text`}},content:{control:{type:`text`}},media:{name:`Media`,control:`text`,table:{category:`Media`}},...g.argTypes}},k=e=>({components:{UidsBlockquote:w},setup(){return{args:e}},template:`
    <uids-blockquote
      :url="args.url"
      :background="args.background"
      :content="args.content"
      :footer="args.footer"
      :cite_text="args.cite_text"
      :media_position_bottom="args.media_position_bottom"
      :orientation="args.orientation"
    >
      <template #media v-if="args.media"><span v-html="args.media" ></span></template>
      <template #content v-if="args.content"><div v-html="args.content" ></div></template>
      <template #footer v-if="args.footer"><div :class="getClasses" v-html="args.footer" ></div></template>
    </uids-blockquote>
  `}),A=k.bind({}),A.args={url:`https://uiowa.edu/`,cite_text:`Be a Hawkeye`,content:`<p>Since his birth 60 years ago, Herky has symbolized intercollegiate athletics at the UI and epitomized University life in Iowa City. He even donned a military uniform during the Korean War and became the insignia of the 124th Fighting Squadron.</p>`,footer:`<p>Herky the Hawk,<br/><strong>University of Iowa Mascot</strong></p>`,media_position_bottom:!1,background:``,orientation:``,media:`<img src="`+E+`" alt="Alt">`},j=k.bind({}),j.args={...A.args,orientation:`center`},M=k.bind({}),M.args={...A.args,orientation:`right`},N=[`Left`,`Centered`,`Right`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`args => ({
  // Components used in your story \`template\` are defined in the \`components\` object
  components: {
    UidsBlockquote
  },
  // The story's \`args\` need to be mapped into the template through the \`setup()\` method
  setup() {
    return {
      args
    };
  },
  // And then the \`args\` are bound to your component with \`v-bind="args"\`
  template: \`
    <uids-blockquote
      :url="args.url"
      :background="args.background"
      :content="args.content"
      :footer="args.footer"
      :cite_text="args.cite_text"
      :media_position_bottom="args.media_position_bottom"
      :orientation="args.orientation"
    >
      <template #media v-if="args.media"><span v-html="args.media" ></span></template>
      <template #content v-if="args.content"><div v-html="args.content" ></div></template>
      <template #footer v-if="args.footer"><div :class="getClasses" v-html="args.footer" ></div></template>
    </uids-blockquote>
  \`
})`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`args => ({
  // Components used in your story \`template\` are defined in the \`components\` object
  components: {
    UidsBlockquote
  },
  // The story's \`args\` need to be mapped into the template through the \`setup()\` method
  setup() {
    return {
      args
    };
  },
  // And then the \`args\` are bound to your component with \`v-bind="args"\`
  template: \`
    <uids-blockquote
      :url="args.url"
      :background="args.background"
      :content="args.content"
      :footer="args.footer"
      :cite_text="args.cite_text"
      :media_position_bottom="args.media_position_bottom"
      :orientation="args.orientation"
    >
      <template #media v-if="args.media"><span v-html="args.media" ></span></template>
      <template #content v-if="args.content"><div v-html="args.content" ></div></template>
      <template #footer v-if="args.footer"><div :class="getClasses" v-html="args.footer" ></div></template>
    </uids-blockquote>
  \`
})`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`args => ({
  // Components used in your story \`template\` are defined in the \`components\` object
  components: {
    UidsBlockquote
  },
  // The story's \`args\` need to be mapped into the template through the \`setup()\` method
  setup() {
    return {
      args
    };
  },
  // And then the \`args\` are bound to your component with \`v-bind="args"\`
  template: \`
    <uids-blockquote
      :url="args.url"
      :background="args.background"
      :content="args.content"
      :footer="args.footer"
      :cite_text="args.cite_text"
      :media_position_bottom="args.media_position_bottom"
      :orientation="args.orientation"
    >
      <template #media v-if="args.media"><span v-html="args.media" ></span></template>
      <template #content v-if="args.content"><div v-html="args.content" ></div></template>
      <template #footer v-if="args.footer"><div :class="getClasses" v-html="args.footer" ></div></template>
    </uids-blockquote>
  \`
})`,...M.parameters?.docs?.source}}}})))()}P();export{j as Centered,A as Left,M as Right,N as __namedExportsOrder,O as default};