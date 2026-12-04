import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./_border-1LMKYJ1w.js";import{n as r,t as i}from"./UserMenuExample-D8hBF5Vv.js";import{n as a,t as o}from"./BrandBarDocs-e2RkVbEL.js";import{n as s,t as c}from"./componentTokens-B2ASKiHH.js";var l;function u(){return(u=e((()=>{l={"brand-bar":{$extensions:{"edu.uiowa.variants":{small:`.iowa-bar--small`,medium:`.iowa-bar--medium`}},$description:`IOWA brand bar.`,background:{$type:`color`,$value:`{color.background.gold}`,$description:`Bar fill.`},"site-name":{color:{$type:`color`,$value:`{color.link.gold}`},"font-family":{$type:`fontFamily`,$value:`{typography.font-family.roboto}`},"font-weight":{$type:`fontWeight`,$value:`{typography.font-weight.light}`},"line-height":{$type:`number`,$value:`{typography.line-height.100}`},"font-size":{$type:`dimension`,$value:`{typography.font-size.165}`,$extensions:{"edu.uiowa.responsive":{md:`{typography.font-size.195}`,standard:`{typography.font-size.220}`},"edu.uiowa.variant":{small:`{typography.font-size.120}`,medium:`{typography.font-size.145}`}}}}}}})))()}var d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),r(),a(),u(),s(),d={title:`Components/Branding/Brand Bar`,component:t,tags:[`autodocs`],decorators:[()=>({template:`<div class="sb-brand-bar-stories"><story /></div>`})],argTypes:{site_name:{control:{type:`text`},name:`Site name`},site_url:{control:{type:`text`},name:`Site URL`},site_name_element:{control:{type:`select`},options:[`h1`,`span`],name:`Site name element`},default:{name:`Content`,options:[`UserMenuExample`],control:{type:`select`,labels:{UserMenuExample:`User menu`}}},size:{options:[`small`,`medium`,`large`],control:{type:`select`,labels:{small:`Small`,medium:`Medium`,large:`Large`}},name:`Size`},healthcare:{control:{type:`boolean`},name:`Healthcare`}},parameters:{html:{root:`.sb-brand-bar-stories`},docs:{source:{code:null},page:o}}},f={...c(l),tags:[`!autodocs`,`noAddonsDrawer`]},p=e=>({components:{UidsIowaBar:t,UserMenuExample:i},setup(){return{args:e}},template:`
    <uids-iowa-bar
      :healthcare="args.healthcare"
      :size="args.size"
      :site_name="args.site_name"
      :site_url="args.site_url"
      :site_name_element="args.site_name_element"
    >
      <component v-if="args.default" :is="args.default" />
    </uids-iowa-bar>
  `}),m=p.bind({}),m.args={site_name:``,site_url:`#`,site_name_element:`h1`,size:`large`,healthcare:!1},h=p.bind({}),h.args={...m.args,site_name:`Brand`,size:`small`},g=p.bind({}),g.args={...h.args,size:`medium`},_=p.bind({}),_.args={...h.args,size:`large`},v=e=>({components:{UidsIowaBar:t,UserMenuExample:i},setup(){return{args:e}},template:`
    <uids-iowa-bar
      :healthcare="args.healthcare"
      :size="args.size"
      :site_name="args.site_name"
      :site_url="args.site_url"
      :site_name_element="args.site_name_element"
    >
      <component v-if="args.default" :is="args.default" />
    </uids-iowa-bar>
    <div class="sb-brand-bar-stories__row">
      <div class="sb-brand-bar-stories__row-container">
        <div class="site-name">Icon Browser</div>
      </div>
    </div>
  `}),y=v.bind({}),y.args={...h.args},b=p.bind({}),b.args={...h.args,default:`UserMenuExample`},x=[`Tokens`,`Default`,`Small`,`Medium`,`Large`,`WithParentSiteTitle`,`ContentExamples`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  ...componentTokensStory(brandBarTokens),
  tags: ['!autodocs', 'noAddonsDrawer']
}`,...f.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`args => ({
  components: {
    UidsIowaBar,
    UserMenuExample
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <uids-iowa-bar
      :healthcare="args.healthcare"
      :size="args.size"
      :site_name="args.site_name"
      :site_url="args.site_url"
      :site_name_element="args.site_name_element"
    >
      <component v-if="args.default" :is="args.default" />
    </uids-iowa-bar>
  \`
})`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`args => ({
  components: {
    UidsIowaBar,
    UserMenuExample
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <uids-iowa-bar
      :healthcare="args.healthcare"
      :size="args.size"
      :site_name="args.site_name"
      :site_url="args.site_url"
      :site_name_element="args.site_name_element"
    >
      <component v-if="args.default" :is="args.default" />
    </uids-iowa-bar>
  \`
})`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`args => ({
  components: {
    UidsIowaBar,
    UserMenuExample
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <uids-iowa-bar
      :healthcare="args.healthcare"
      :size="args.size"
      :site_name="args.site_name"
      :site_url="args.site_url"
      :site_name_element="args.site_name_element"
    >
      <component v-if="args.default" :is="args.default" />
    </uids-iowa-bar>
  \`
})`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`args => ({
  components: {
    UidsIowaBar,
    UserMenuExample
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <uids-iowa-bar
      :healthcare="args.healthcare"
      :size="args.size"
      :site_name="args.site_name"
      :site_url="args.site_url"
      :site_name_element="args.site_name_element"
    >
      <component v-if="args.default" :is="args.default" />
    </uids-iowa-bar>
  \`
})`,..._.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`args => ({
  components: {
    UidsIowaBar,
    UserMenuExample
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <uids-iowa-bar
      :healthcare="args.healthcare"
      :size="args.size"
      :site_name="args.site_name"
      :site_url="args.site_url"
      :site_name_element="args.site_name_element"
    >
      <component v-if="args.default" :is="args.default" />
    </uids-iowa-bar>
    <div class="sb-brand-bar-stories__row">
      <div class="sb-brand-bar-stories__row-container">
        <div class="site-name">Icon Browser</div>
      </div>
    </div>
  \`
})`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`args => ({
  components: {
    UidsIowaBar,
    UserMenuExample
  },
  setup() {
    return {
      args
    };
  },
  template: \`
    <uids-iowa-bar
      :healthcare="args.healthcare"
      :size="args.size"
      :site_name="args.site_name"
      :site_url="args.site_url"
      :site_name_element="args.site_name_element"
    >
      <component v-if="args.default" :is="args.default" />
    </uids-iowa-bar>
  \`
})`,...b.parameters?.docs?.source}}}})))()}S();export{b as ContentExamples,m as Default,_ as Large,g as Medium,h as Small,f as Tokens,y as WithParentSiteTitle,x as __namedExportsOrder,d as default};