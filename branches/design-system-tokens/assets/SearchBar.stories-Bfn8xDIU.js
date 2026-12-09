import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./FormContainer-CMdl8-gt.js";import{n}from"./FormFieldset-BZYqpYSS.js";import{n as r}from"./FormCheckboxOrRadioGroup-B09M1M_o.js";import{i,n as a,r as o}from"./FormItem-DN84vDlu.js";var s,c,l;function u(){return(u=e((()=>{i(),n(),a(),r(),t(),s={title:`Components`,parameters:{docs:{source:{code:null}}},tags:[`!autodocs`],argTypes:{compact:{name:`Compact`,table:{category:`Modifiers`}},large:{name:`Large`,table:{category:`Modifiers`}}}},c={render:e=>({components:{ExampleSearch:o},setup(){return{args:e}},template:`
      <div class="layout-container">
        <example-search :class="{
          'form--compact': args.compact,
          'form--large': args.large,
        }"></example-search>
      </div>
    `}),args:{compact:!1,large:!1}},l=[`SearchBar`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      ExampleSearch
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <div class="layout-container">
        <example-search :class="{
          'form--compact': args.compact,
          'form--large': args.large,
        }"></example-search>
      </div>
    \`
  }),
  args: {
    compact: false,
    large: false
  }
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as SearchBar,l as __namedExportsOrder,s as default};