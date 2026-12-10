import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import"./_background-BxO5gDTB.js";import{n as t,t as n}from"./Button-BwoSZEGT.js";import"./_headline-XTs9zyMN.js";import"./_grid-RnZl3l9M.js";import{n as r,t as i}from"./BrandBar-Dj9gO3uL.js";import"./form-Qj0k-EXL.js";import{n as a,t as o}from"./Menu-JRpe0-Cf.js";import"./_border-DrvZ268i.js";import"./_flexbox-Clf6ylvX.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{t(),r(),a(),s={title:`Showcase/Application`,tags:[`!autodocs`],parameters:{layout:`fullscreen`,docs:{source:{code:null}}}},c=[{label:`Home`,url:`#`,icon:`fas fa-house`},{label:`Directories`,url:`#`,icon:`fas fa-users`,children:[]},{label:`Reports`,url:`#`,icon:`fas fa-file-lines`},{label:`Roles`,url:`#`,icon:`fas fa-user-gear`},{label:`Contact`,url:`#`,icon:`fas fa-mobile-screen`}],l=[{label:`Preview`,url:`#`},{label:`Status`,url:`#`},{label:`Memberships`,url:`#`},{label:`Introduction`,url:`#`,active:!0},{label:`Profile Photo`,url:`#`},{label:`Contacts`,url:`#`},{label:`Websites`,url:`#`},{label:`Positions`,url:`#`},{label:`Education`,url:`#`},{label:`Graduate Program Affiliations`,url:`#`},{label:`Center, Program, and Institute Affiliations`,url:`#`},{label:`Research Interests`,url:`#`},{label:`Licenses & Certifications`,url:`#`},{label:`Publications`,url:`#`}],u={render:e=>({components:{UidsButton:n,BrandBar:i,UidsMenu:o},setup(){return{args:e,horizontalMenuItems:c,sidebarMenuItems:l}},template:`
      <main>
      <brand-bar
        :narrow='true'
        :healthcare='false'
      >
        <h1 class="site-name flex--10">Profiles</h1>
        <div class="user-menu-toggle bg--gold">
          <uids-button
            :url=""
            :color='link'
            :size='small'
            :borderless='true'
            :full='false'
            :transparent='true'
            :light_font='true'
          ><i style="color: var(--uiowa-color-brand-black)" class="fas fa-user"></i> HawkID <i style="color: var(--uiowa-color-brand-black)" class="fas fa-caret-down"></i></uids-button>
          <ul class="menu">
            <li><a href="/">Sign out</a></li>
          </ul>
        </div>
      </brand-bar>
      <nav class="menu--container">
        <div class="layout-container">
          <uids-menu
            variant="horizontal"
            :items="horizontalMenuItems"
            label="Main"
            top
          />
        </div>
      </nav>
      <div class="layout-container element--margin__top--extra">
        <div class="content flex flex--wrap flex--gap__md">
          <div class="sidebar flex--2 bg--gray">
            <uids-menu
              variant="vertical"
              :items="sidebarMenuItems"
              label="Sidebar menu"
              top
            />
          </div>
          <div class="main-panel flex--8" role="region" aria-label="Main content">
            <div class="breadcrumb">
              Directory
            </div>
            <h1 class="headline headline--serif">Francois Abboud</h1>
            <p class="element--light-intro">Introduction</p>
            <form class="form element--margin__top--extra">
              <div class="flex flex--wrap flex--gap__sm">
                <div class="form-item flex--3">
                  <label for="first">First</label>
                  <input type="text" id="first" placeholder="First">
                </div>
                <div class="form-item flex--1">
                  <label for="middle">Middle</label>
                  <input type="text" id="middle" placeholder="Middle">
                </div>
                <div class="form-item flex--3">
                  <label for="last">Last</label>
                  <input type="text" id="last" placeholder="Last">
                </div>
                <div class="form-item flex--1">
                  <label for="suffix">Suffix</label>
                  <input type="text" id="suffix" placeholder="Jr, Sr, III">
                </div>
              </div>
              <div class="flex flex--wrap flex--gap__sm">
                <div class="form-item flex--1">
                  <label for="credentials">Credentials</label>
                  <input type="text" id="credentials" placeholder="BS, MS, PhD">
                  <div class="form-item__description">No periods in degrees – PhD, not Ph.D.</div>
                </div>
                <div class="form-item flex--1">
                  <label for="email">Email</label>
                  <input type="text" id="email" placeholder="first-last@uiowa.edu">
                  <div class="form-item__description">UI email address</div>
                </div>
              </div>
              <div class="form-item">
                <label for="title">Directory Title</label>
                <input type="text" id="title" placeholder="Professor of Microbiology">
                <div class="form-item__description">Most prominent UI role (e.g. Dean, DEO, Director, Endowed Position)</div>
              </div>
              <div class="form-item">
                <label for="introduction">Introduction</label>
                <textarea id="introduction" name="textarea" rows="5" cols="60"
                          aria-describedby="introduction--description"></textarea>
                <div id="introduction--description" class="form-item__description">Textarea description goes here.</div>
              </div>
            </form>
          </div>
        </div>
      </div>
      </main>
    `})},d={...u},f=[`Form`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  ...Template
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Form,f as __namedExportsOrder,s as default};