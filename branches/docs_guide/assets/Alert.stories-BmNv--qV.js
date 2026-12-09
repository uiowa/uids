import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,K as n,Q as r,Y as i,Z as a,_t as o,ct as s,et as c,nt as l,ot as u}from"./iframe-CKNJjsHk.js";import{n as d,t as f}from"./utlity-BiGDFcJX.js";var p,m,h,g;function _(){return(_=e((()=>{n(),d(),p={key:0,class:`alert__icon`},m={class:`fa-stack fa-1x`},h={key:1,"data-dismiss":`alert`},g=l({__name:`Alert`,props:{type:{type:String,default:`info`,validator:e=>[`info`,`success`,`warning`,`danger`].indexOf(e)!==-1},centered:{type:Boolean},iconVisible:{type:Boolean},dismissible:{type:Boolean},verticallyCentered:{type:Boolean}},setup(e){let n=e,l=t(()=>{switch(n.type){case`success`:return`check`;case`warning`:return`exclamation-triangle`;case`danger`:return`exclamation`;default:return`info`}}),d=t(()=>{let e=[`alert`];return n.type&&e.push(`alert--${f(n.type)}`),n.verticallyCentered&&e.push(`alert--vertically-centered`),n.iconVisible&&e.push(`alert--icon`),[`centered`,`dismissible`].forEach(t=>{n[t]===!0&&e.push(`alert--${f(t)}`)}),e});return(e,t)=>(u(),r(`div`,{class:o(d.value)},[n.iconVisible?(u(),r(`div`,p,[i(`span`,m,[t[0]||=i(`span`,{role:`presentation`,class:`fas fa-circle fa-stack-2x`},null,-1),i(`span`,{role:`presentation`,class:o(`fas fa-stack-1x fa-inverse fa-`+l.value)},null,2)])])):a(``,!0),s(e.$slots,`default`,{class:`alert__content`},()=>[t[1]||=c(`Body`,-1)]),n.dismissible?(u(),r(`button`,h,[...t[2]||=[i(`i`,{class:`fas fa-times`},null,-1)]])):a(``,!0)],2))}})})))()}var v;function y(){return(y=e((()=>{_(),v=g,g.__docgenInfo=Object.assign({displayName:g.name??g.__name},{exportName:`default`,displayName:`Alert`,description:``,tags:{},props:[{name:`type`,description:`Type of alert.`,type:{name:`string`},defaultValue:{func:!1,value:`'info'`}},{name:`centered`,description:`Content alignment.`,type:{name:`boolean`}},{name:`iconVisible`,description:`Icon visible.`,type:{name:`boolean`}},{name:`dismissible`,description:`Alert is removable.`,type:{name:`boolean`}},{name:`verticallyCentered`,description:`Vertically center alert.`,type:{name:`boolean`}}],slots:[{name:`default`,scoped:!0,bindings:[{name:`class`,title:`binding`}]}],sourceFiles:[`/home/runner/work/uids/uids/src/components/alert/Alert.vue`]})})))()}var b,x,S,C,w,T,E;function D(){return(D=e((()=>{y(),b={title:`Components/Alert`,parameters:{docs:{source:{code:null}}},component:v,tags:[`autodocs`],argTypes:{type:{name:`Type`,options:[`info`,`success`,`warning`,`danger`],control:{type:`select`,labels:{info:`Info`,success:`Success`,warning:`Warning`,danger:`Danger`}},table:{category:`Display options`}},centered:{name:`Centered`,table:{category:`Display options`}},iconVisible:{name:`Display Icon`,table:{category:`Display options`}},dismissible:{name:`Dismissible`,table:{category:`Properties`}},verticallyCentered:{name:`Center Alert Vertically`,table:{category:`Display options`}},default:{name:`Content`,control:{type:`text`},table:{category:`Content`}}}},x=e=>({components:{UidsAlert:v},setup(){return{args:e}},template:`
    <uids-alert
      :type="args.type"
      :centered="args.centered"
      :iconVisible="args.iconVisible"
      :dismissible="args.dismissible"
      :verticallyCentered="args.verticallyCentered"
    >
      <div v-html="args.default"></div>
    </uids-alert>`}),S=x.bind({}),S.args={type:`info`,centered:!1,iconVisible:!0,dismissible:!1,verticallyCentered:!1,default:`
    <h2 class="headline headline--serif">
      Alert title
    </h2>
    <p>Lorem ipsum sit dolor amet.</p>
`},C=x.bind({}),C.args={...S.args,type:`success`},w=x.bind({}),w.args={...S.args,type:`warning`},T=x.bind({}),T.args={...S.args,type:`danger`},E=[`Info`,`Success`,`Warning`,`Danger`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`args => ({
  components: {
    UidsAlert
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <uids-alert
      :type="args.type"
      :centered="args.centered"
      :iconVisible="args.iconVisible"
      :dismissible="args.dismissible"
      :verticallyCentered="args.verticallyCentered"
    >
      <div v-html="args.default"></div>
    </uids-alert>\`
})`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`args => ({
  components: {
    UidsAlert
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <uids-alert
      :type="args.type"
      :centered="args.centered"
      :iconVisible="args.iconVisible"
      :dismissible="args.dismissible"
      :verticallyCentered="args.verticallyCentered"
    >
      <div v-html="args.default"></div>
    </uids-alert>\`
})`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`args => ({
  components: {
    UidsAlert
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <uids-alert
      :type="args.type"
      :centered="args.centered"
      :iconVisible="args.iconVisible"
      :dismissible="args.dismissible"
      :verticallyCentered="args.verticallyCentered"
    >
      <div v-html="args.default"></div>
    </uids-alert>\`
})`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`args => ({
  components: {
    UidsAlert
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <uids-alert
      :type="args.type"
      :centered="args.centered"
      :iconVisible="args.iconVisible"
      :dismissible="args.dismissible"
      :verticallyCentered="args.verticallyCentered"
    >
      <div v-html="args.default"></div>
    </uids-alert>\`
})`,...T.parameters?.docs?.source}}}})))()}D();export{T as Danger,S as Info,C as Success,w as Warning,E as __namedExportsOrder,b as default};