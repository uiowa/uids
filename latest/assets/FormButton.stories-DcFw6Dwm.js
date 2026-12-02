import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import"./button-BX6pD8dG.js";import"./form-BR6lvTAd.js";import{n as t,t as n}from"./FormContainer-DOPLJIy3.js";var r,i,a,o,s;function c(){return(c=e((()=>{t(),r={title:`Elements/Form`,parameters:{docs:{source:{code:null}}},tags:[`!autodocs`],argTypes:{compact:{name:`Compact`,table:{category:`Modifiers`}},large:{name:`Large`,table:{category:`Modifiers`}},disabled:{name:`Disabled`,control:{type:`boolean`},table:{category:`States`}},type:{table:{disable:!0}},name:{table:{disable:!0}},id:{table:{disable:!0}},label:{table:{disable:!0}}},render:e=>({setup(){return{args:e}},components:{UidsFormContainer:n},template:`
      <div class="layout-container">
        <form class="form">
          <uids-form-container
            :compact="args.compact"
            :large="args.large"
          >
            <div class="form-item">
              <input
                :type="args.type"
                :name="args.id"
                :id="args.id"
                :value="args.label"
                :disabled="args.disabled"
                class="bttn"
                :class="{
                  error: args.error,
                  'bttn--primary': args.type === 'submit',
                }"
              >
            </div>
          </uids-form-container>
        </form>
      </div>
    `})},i={args:{disabled:!1,compact:!1,large:!1,type:`button`,id:`continue`,label:`Continue`}},a={args:{...i.args,type:`reset`,id:`reset`,label:`Reset`}},o={args:{...i.args,type:`submit`,id:`submit`,label:`Submit`}},s=[`Button`,`Reset`,`Submit`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: false,
    compact: false,
    large: false,
    type: 'button',
    id: 'continue',
    label: 'Continue'
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    ...Button.args,
    type: 'reset',
    id: 'reset',
    label: 'Reset'
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    ...Button.args,
    type: 'submit',
    id: 'submit',
    label: 'Submit'
  }
}`,...o.parameters?.docs?.source}}}})))()}c();export{i as Button,a as Reset,o as Submit,s as __namedExportsOrder,r as default};