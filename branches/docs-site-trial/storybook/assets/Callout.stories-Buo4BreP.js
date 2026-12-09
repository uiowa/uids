import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n,r}from"./iframe-h_vxdHWR.js";import{n as i,t as a}from"./background-wkJ2lPjv.js";import{n as o,t as s}from"./Callout-CKQ_K-Dn.js";var c=t({Callout:()=>d,__namedExportsOrder:()=>f,default:()=>l}),l,u,d,f;function p(){return(p=e((()=>{o(),i(),n(),l={title:`Components/Callout`,component:s,tags:[`autodocs`],argTypes:{...a.argTypes,default:{name:`Content`,control:{type:`text`}}},parameters:{docs:{source:{code:null}},viewport:{viewports:r.parameters.viewport.viewports,defaultViewport:`tablet`}}},u=e=>({components:{UidsCallout:s},setup(){return{args:e}},template:`
    <uids-callout
      :background="args.background"
    >
    <template v-if="args.default"><div v-html="args.default" ></div></template>
    </uids-callout>
  `}),d=u.bind({}),d.args={default:`<h4 class="headline block__headline headline headline--serif headline--underline block__headline headline--center"> <span class="headline__heading"> Title </span> </h4> <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce feugiat ante non efficitur laoreet. Suspendisse laoreet cursus dui, eget vehicula massa.</p>`,background:`gray`},f=[`Callout`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`args => ({
  // Components used in your story \`template\` are defined in the \`components\` object
  components: {
    UidsCallout
  },
  // The story's \`args\` need to be mapped into the template through the \`setup()\` method
  setup() {
    return {
      args
    };
  },
  // And then the \`args\` are bound to your component with \`v-bind="args"\`
  template: \`
    <uids-callout
      :background="args.background"
    >
    <template v-if="args.default"><div v-html="args.default" ></div></template>
    </uids-callout>
  \`
})`,...d.parameters?.docs?.source}}}})))()}export{p as n,c as t};