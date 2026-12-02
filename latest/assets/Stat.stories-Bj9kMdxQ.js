import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,K as n,Q as r,Y as i,Z as a,et as o,gt as s,nt as c,ot as l,vt as u}from"./iframe-ojZXdOFn.js";import"./_background-D8ocNrXj.js";import{n as d,t as f}from"./background-wkJ2lPjv.js";import{i as p,n as m,r as h,t as g}from"./GridItem-B5_LkbGB.js";var _,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),d(),_={key:0},v={class:`stat__title`},y={key:0,class:`headline__prefix`},b={key:1,class:`headline__suffix`},x=[`innerHTML`],S=[`innerHTML`],C=c({__name:`Stat`,props:{stat_title:{type:String,default:``},stat_summary:{type:String,default:``},stat_content:{type:String,default:``},stat_prefix:{type:String,default:``},stat_suffix:{type:String,default:``},stat_hover:{type:Boolean,default:!0},display:{type:String,default:`default`,validator:e=>[`default`,`horizontal`].includes(e)},...f.props},setup(e){let n=e,c=t(()=>{let e=[];return f.addBackgroundClass(e,n),n.display===`horizontal`?e.push(`stat--horizontal`,`stat__grid`):e.push(`element--flex-center`),n.stat_hover||e.push(`stat--static`),e});return(t,n)=>(l(),r(`div`,{class:s([`stat`,`stat__grid`,`stat--transform`,...c.value])},[e.stat_title?(l(),r(`div`,_,[i(`h2`,v,[e.stat_prefix?(l(),r(`span`,y,u(e.stat_prefix),1)):a(``,!0),o(` `+u(e.stat_title)+` `,1),e.stat_suffix?(l(),r(`span`,b,u(e.stat_suffix),1)):a(``,!0)])])):a(``,!0),e.stat_summary?(l(),r(`span`,{key:1,class:`stat__description`,innerHTML:e.stat_summary},null,8,x)):a(``,!0),e.stat_content?(l(),r(`p`,{key:2,class:`stat__content`,innerHTML:e.stat_content},null,8,S)):a(``,!0)],2))}})})))()}var T;function E(){return(E=e((()=>{w(),T=C,C.__docgenInfo=Object.assign({displayName:C.name??C.__name},{exportName:`default`,displayName:`Stat`,description:``,tags:{},props:[{name:`stat_title`,type:{name:`string`},defaultValue:{func:!1,value:`''`}},{name:`stat_summary`,type:{name:`string`},defaultValue:{func:!1,value:`''`}},{name:`stat_content`,type:{name:`string`},defaultValue:{func:!1,value:`''`}},{name:`stat_prefix`,type:{name:`string`},defaultValue:{func:!1,value:`''`}},{name:`stat_suffix`,type:{name:`string`},defaultValue:{func:!1,value:`''`}},{name:`stat_hover`,type:{name:`boolean`},defaultValue:{func:!1,value:`true`}},{name:`display`,type:{name:`string`},defaultValue:{func:!1,value:`'default'`},values:[`default`,`horizontal`]}],sourceFiles:[`/home/runner/work/uids/uids/src/components/stat/Stat.vue`]})})))()}var D,O,k,A,j,M,N;function P(){return(P=e((()=>{E(),d(),p(),m(),D={title:`Components/Stat`,component:T,tags:[`autodocs`],argTypes:{display:{control:`select`,name:`Display`,options:[`default`,`horizontal`]},stat_title:{control:`text`,name:`Title`},stat_summary:{control:`text`,name:`Summary`},stat_content:{control:`text`,name:`Content`},stat_prefix:{control:`text`,name:`Prefix`},stat_suffix:{control:`text`,name:`Suffix`},stat_hover:{name:`Hover`},...f.argTypes}},O=e=>({components:{UidsStat:T},setup(){return{args:e}},template:`<uids-stat v-bind="args" />`}),k=O.bind({}),k.args={display:`default`,stat_title:`15:1`,stat_summary:`student-to-faculty ratio`,stat_content:`Among the top 2% of universities worldwide.`,stat_prefix:``,stat_suffix:`+`,stat_hover:!0},A=O.bind({}),A.args={display:`horizontal`,stat_title:`15:1`,stat_summary:`student-to-faculty<br /> ratio`,stat_content:`Among the top 2% of universities worldwide.`,stat_hover:!0},j=e=>({components:{UidsGrid:h,UidsGridItem:g,UidsStat:T},setup(){return{args:e}},template:`
    <div style="padding-top: 2rem; padding-bottom: 2rem;">
      <uids-grid :type="args.grid_type">
        <uids-grid-item v-for="item in args.record_count" :key="item">
          <uids-stat
            :display="args.display || 'default'"
            :stat_title="args.stat_title"
            :stat_summary="args.stat_summary"
            :stat_content="args.stat_content"
            :stat_prefix="args.stat_prefix"
            :stat_suffix="args.stat_suffix"
            :stat_hover="args.stat_hover"
          />
        </uids-grid-item>
      </uids-grid>
    </div>
  `}),M=j.bind({}),M.args={display:`default`,grid_type:`threecol--33-34-33`,record_count:6,stat_title:`15:1`,stat_summary:`student-to-faculty ratio`,stat_content:`Among the top 2% of universities worldwide.`,stat_prefix:``,stat_suffix:`+`,stat_hover:!0},N=[`Default`,`Horizontal`,`Grid`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`args => ({
  components: {
    UidsStat
  },
  setup() {
    return {
      args
    };
  },
  template: '<uids-stat v-bind="args" />'
})`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`args => ({
  components: {
    UidsStat
  },
  setup() {
    return {
      args
    };
  },
  template: '<uids-stat v-bind="args" />'
})`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`args => ({
  // Components used in your story \`template\` are defined in the \`components\` object
  components: {
    UidsGrid,
    UidsGridItem,
    UidsStat
  },
  // The story's \`args\` need to be mapped into the template through the \`setup()\` method
  setup() {
    return {
      args
    };
  },
  // And then the \`args\` are bound to your component with \`v-bind="args"\`
  template: \`
    <div style="padding-top: 2rem; padding-bottom: 2rem;">
      <uids-grid :type="args.grid_type">
        <uids-grid-item v-for="item in args.record_count" :key="item">
          <uids-stat
            :display="args.display || 'default'"
            :stat_title="args.stat_title"
            :stat_summary="args.stat_summary"
            :stat_content="args.stat_content"
            :stat_prefix="args.stat_prefix"
            :stat_suffix="args.stat_suffix"
            :stat_hover="args.stat_hover"
          />
        </uids-grid-item>
      </uids-grid>
    </div>
  \`
})`,...M.parameters?.docs?.source}}}})))()}P();export{k as Default,M as Grid,A as Horizontal,N as __namedExportsOrder,D as default};