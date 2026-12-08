import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./_border-fPBd6WKM.js";import{n as r,t as i}from"./UserMenuExample-DRMUHIux.js";import{n as a,t as o}from"./BrandBarDocs-ByeaU2z1.js";import{n as s,t as c}from"./componentTokens-DzcM_2E0.js";var l;function u(){return(u=e((()=>{l={"brand-bar":{$extensions:{"edu.uiowa.variants":{small:`.iowa-bar--small`,medium:`.iowa-bar--medium`}},$description:`IOWA brand bar.`,background:{$type:`color`,$value:`{color.background.gold}`,$description:`Bar fill.`},"site-name":{color:{$type:`color`,$value:`{color.link.gold}`},"font-family":{$type:`fontFamily`,$value:`{typography.font-family.roboto}`},"font-weight":{$type:`fontWeight`,$value:`{typography.font-weight.light}`},"line-height":{$type:`number`,$value:`{typography.line-height.100}`},"font-size":{$type:`dimension`,$value:`{typography.font-size.165}`,$extensions:{"edu.uiowa.responsive":{md:`{typography.font-size.195}`,standard:`{typography.font-size.220}`},"edu.uiowa.variant":{small:`{typography.font-size.120}`,medium:`{typography.font-size.145}`}}}}}}})))()}var d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),r(),a(),u(),s(),d={title:`Components/Branding/Brand Bar`,component:t,tags:[`autodocs`],decorators:[()=>({template:`<div class="sb-brand-bar-stories"><story /></div>`})],argTypes:{site_name:{control:{type:`text`},name:`Site name`},site_url:{control:{type:`text`},name:`Site URL`},site_name_element:{control:{type:`select`},options:[`h1`,`span`],name:`Site name element`},default:{name:`Content`},size:{options:[`small`,`medium`,`large`],control:{type:`select`,labels:{small:`Small`,medium:`Medium`,large:`Large`}},name:`Size`},healthcare:{control:{type:`boolean`},name:`Healthcare`}},parameters:{html:{root:`.sb-brand-bar-stories`},docs:{source:{code:null},page:o}}},f={...c(l),tags:[`!autodocs`,`noAddonsDrawer`]},p={render:e=>({components:{UidsIowaBar:t,UserMenuExample:i},setup(){return{args:e}},template:`
      <uids-iowa-bar
        :healthcare="args.healthcare"
        :size="args.size"
        :site_name="args.site_name"
        :site_url="args.site_url"
        :site_name_element="args.site_name_element"
      >${e.default}
      </uids-iowa-bar>
    `})},m={...p,args:{site_name:``,site_url:`#`,site_name_element:`h1`,size:`large`,healthcare:!1,default:``}},h={...p,args:{...m.args,site_name:`Brand`,size:`small`}},g={...p,args:{...h.args,size:`medium`}},_={...p,args:{...h.args,size:`large`}},v={render:e=>({components:{UidsIowaBar:t,UserMenuExample:i},setup(){return{args:e}},template:`
      <uids-iowa-bar
        :healthcare="args.healthcare"
        :size="args.size"
        :site_name="args.site_name"
        :site_url="args.site_url"
        :site_name_element="args.site_name_element"
      >${e.default}
      </uids-iowa-bar>
      <div class="sb-brand-bar-stories__row">
        <div class="sb-brand-bar-stories__row-container">
          <div class="site-name">Icon Browser</div>
        </div>
      </div>
    `})},y={...v,args:{...h.args}},b={...v,args:{...h.args,default:`<user-menu-example />`}},x=[`Tokens`,`Default`,`Small`,`Medium`,`Large`,`WithParentSiteTitle`,`UserMenu`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  ...componentTokensStory(brandBarTokens),
  tags: ['!autodocs', 'noAddonsDrawer']
}`,...f.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    site_name: '',
    site_url: '#',
    site_name_element: 'h1',
    size: 'large',
    healthcare: false,
    default: ''
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    ...Default.args,
    site_name: 'Brand',
    size: 'small'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    ...Small.args,
    size: 'medium'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    ...Small.args,
    size: 'large'
  }
}`,..._.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...ContentTemplate,
  args: {
    ...Small.args
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...ContentTemplate,
  args: {
    ...Small.args,
    default: \`<user-menu-example />\`
  }
}`,...b.parameters?.docs?.source}}}})))()}S();export{m as Default,_ as Large,g as Medium,h as Small,f as Tokens,b as UserMenu,y as WithParentSiteTitle,x as __namedExportsOrder,d as default};