import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,K as n,Q as r,Y as i,Z as a,_t as o,ct as s,et as c,ft as l,nt as u,ot as d,tt as f,yt as p}from"./iframe-D1DEG6hE.js";import"./_background-CUl_go6U.js";import{n as m,t as h}from"./utlity-BiGDFcJX.js";import{n as g,t as _}from"./background-wkJ2lPjv.js";import{n as v,t as y}from"./Button-DNR-78F1.js";import{n as b,t as x}from"./Headline-B8XbzwKm.js";var S,C,w,T,E,D;function O(){return(O=e((()=>{n(),b(),v(),g(),m(),S={class:`cta__container`},C={key:0,class:`cta__title`},w={class:`headline__heading`},T={key:1,class:`cta__content`},E={key:0,class:`cta__link`},D=u({__name:`Cta`,props:{headline_style:{type:String,default:``},url:{type:String},details:{type:String},orientation:{type:String,default:``},button_align_right:{type:Boolean,default:!1},button_label:{type:String},button_icon:{type:String,default:``},..._.props},setup(e){let n=e,u=t(()=>{let e=[`cta`];return _.addBackgroundClass(e,n),[`button_align_right`].forEach(t=>{n[t]===!0&&e.push(`cta--${h(t)}`)}),n.orientation&&e.push(`cta--${h(n.orientation)}`),e}),m=t(()=>[``]);return(t,n)=>(d(),r(`div`,{class:o(u.value)},[i(`div`,S,[t.$slots.title?(d(),r(`div`,C,[f(x,{text_style:e.headline_style},{default:l(()=>[i(`span`,w,[s(t.$slots,`title`,{},()=>[n[0]||=c(`Title`,-1)])])]),_:3},8,[`text_style`])])):a(``,!0),e.details?(d(),r(`div`,T,[s(t.$slots,`details`,{},()=>[c(p(e.details),1)])])):a(``,!0)]),e.button_label?(d(),r(`footer`,E,[f(y,{class:o(m.value),url:e.url,size:`medium`},{default:l(()=>[s(t.$slots,`button_label`,{},()=>[c(p(e.button_label),1)]),s(t.$slots,`button_icon`)]),_:3},8,[`class`,`url`])])):a(``,!0)],2))}})})))()}var k;function A(){return(A=e((()=>{O(),k=D,D.__docgenInfo=Object.assign({displayName:D.name??D.__name},{exportName:`default`,displayName:`Cta`,description:``,tags:{},props:[{name:`headline_style`,description:`Title style for the headline.`,type:{name:`string`},defaultValue:{func:!1,value:`''`}},{name:`url`,type:{name:`string`}},{name:`details`,type:{name:`string`}},{name:`orientation`,type:{name:`string`},defaultValue:{func:!1,value:`''`}},{name:`button_align_right`,type:{name:`boolean`},defaultValue:{func:!1,value:`false`}},{name:`button_label`,type:{name:`string`}},{name:`button_icon`,type:{name:`string`},defaultValue:{func:!1,value:`''`}}],slots:[{name:`title`},{name:`details`},{name:`button_label`},{name:`button_icon`}],sourceFiles:[`/home/runner/work/uids/uids/src/components/cta/Cta.vue`]})})))()}var j,M,N,P,F,I;function L(){return(L=e((()=>{A(),g(),j={title:`Components/CTA`,parameters:{docs:{source:{code:null}}},component:k,tags:[`autodocs`],argTypes:{headline_style:{name:`Title style`,options:[`uppercase`,`serif`,``],control:{type:`select`,labels:{uppercase:`Antonio (default)`,serif:`Zilla Slab`,"":`Roboto`}},table:{category:`Display options`}},orientation:{name:`Orientation`,options:[``,`left`,`inline`],control:{type:`select`,labels:{"":`Centered (default)`,left:`Left`,inline:`Inline`}},table:{category:`Display options`}},url:{control:{type:`text`}},title:{control:{type:`text`}},details:{control:{type:`text`}},button_label:{control:{type:`text`}},button_icon:{control:{type:`text`}},button_align_right:{name:`Align button to right`,table:{category:`Display options`}},..._.argTypes}},M=e=>({components:{UidsCta:k},setup(){return{args:e}},template:`
    <uids-cta
      :url="args.url"
      :background="args.background"
      :title="args.title"
      :button_label="args.button_label"
      :button_icon="args.button_icon"
      :button_align_right="args.button_align_right"
      :details="args.details"
      :headline_style="args.headline_style"
      :orientation="args.orientation"
    >
    <template #details v-if="args.details"><div v-html="args.details" ></div></template>
    <template #title v-if="args.title">{{ args.title }}</template>
    <template #button_icon v-if="args.button_icon"><span v-html="args.button_icon" ></span></template>
    </uids-cta>
  `}),N=M.bind({}),N.args={url:`https://uiowa.edu/`,title:`Be a Hawkeye`,details:`<p>Iowa is where great stories begin. It's time to start yours. Find out how.</p>`,button_label:`Request Information`,button_icon:`<i class="fas fa-arrow-right"></i>`,button_align_right:!1,headline_style:`uppercase`,background:`gray`,orientation:``},P=M.bind({}),P.args={...N.args,orientation:`inline`},F=M.bind({}),F.args={...N.args,orientation:`left`},I=[`Centered`,`Inline`,`Left`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`args => ({
  // Components used in your story \`template\` are defined in the \`components\` object
  components: {
    UidsCta
  },
  // The story's \`args\` need to be mapped into the template through the \`setup()\` method
  setup() {
    return {
      args
    };
  },
  // And then the \`args\` are bound to your component with \`v-bind="args"\`
  template: \`
    <uids-cta
      :url="args.url"
      :background="args.background"
      :title="args.title"
      :button_label="args.button_label"
      :button_icon="args.button_icon"
      :button_align_right="args.button_align_right"
      :details="args.details"
      :headline_style="args.headline_style"
      :orientation="args.orientation"
    >
    <template #details v-if="args.details"><div v-html="args.details" ></div></template>
    <template #title v-if="args.title">{{ args.title }}</template>
    <template #button_icon v-if="args.button_icon"><span v-html="args.button_icon" ></span></template>
    </uids-cta>
  \`
})`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`args => ({
  // Components used in your story \`template\` are defined in the \`components\` object
  components: {
    UidsCta
  },
  // The story's \`args\` need to be mapped into the template through the \`setup()\` method
  setup() {
    return {
      args
    };
  },
  // And then the \`args\` are bound to your component with \`v-bind="args"\`
  template: \`
    <uids-cta
      :url="args.url"
      :background="args.background"
      :title="args.title"
      :button_label="args.button_label"
      :button_icon="args.button_icon"
      :button_align_right="args.button_align_right"
      :details="args.details"
      :headline_style="args.headline_style"
      :orientation="args.orientation"
    >
    <template #details v-if="args.details"><div v-html="args.details" ></div></template>
    <template #title v-if="args.title">{{ args.title }}</template>
    <template #button_icon v-if="args.button_icon"><span v-html="args.button_icon" ></span></template>
    </uids-cta>
  \`
})`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`args => ({
  // Components used in your story \`template\` are defined in the \`components\` object
  components: {
    UidsCta
  },
  // The story's \`args\` need to be mapped into the template through the \`setup()\` method
  setup() {
    return {
      args
    };
  },
  // And then the \`args\` are bound to your component with \`v-bind="args"\`
  template: \`
    <uids-cta
      :url="args.url"
      :background="args.background"
      :title="args.title"
      :button_label="args.button_label"
      :button_icon="args.button_icon"
      :button_align_right="args.button_align_right"
      :details="args.details"
      :headline_style="args.headline_style"
      :orientation="args.orientation"
    >
    <template #details v-if="args.details"><div v-html="args.details" ></div></template>
    <template #title v-if="args.title">{{ args.title }}</template>
    <template #button_icon v-if="args.button_icon"><span v-html="args.button_icon" ></span></template>
    </uids-cta>
  \`
})`,...F.parameters?.docs?.source}}}})))()}L();export{N as Centered,P as Inline,F as Left,I as __namedExportsOrder,j as default};