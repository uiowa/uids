import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,K as n,_t as r,mt as i,vt as a}from"./iframe-D7dHyVG6.js";import{n as o,t as s}from"./Accordion-DWNW0VSd.js";import"./_background-BxO5gDTB.js";import{n as c,t as l}from"./Badge-Dtpx0Mln.js";import{n as u,t as d}from"./Button-BwoSZEGT.js";import{n as f,t as p}from"./Headline-CJBJsIck.js";import"./_grid-RnZl3l9M.js";import{i as m,n as h,r as g,t as _}from"./GridItem-S3VeOtE-.js";import{n as v,t as y}from"./BrandBar-Dj9gO3uL.js";import{n as b,t as x}from"./Card-CSlCP_o5.js";import"./form-Qj0k-EXL.js";import"./pager-DA-OuMsc.js";import"./_flexbox-Clf6ylvX.js";function S(e,t,n=`checkbox`){return t.map((t,r)=>`
  <div class="form-item--${n} form-item">
    <input id="jobs-${e}-${r}" name="${e}" type="${n}">
    <label for="jobs-${e}-${r}">${t}</label>
  </div>`).join(``)}function C(){let e=r(N.map(e=>({...e})));return{jobs:e,savedCount:t(()=>e.filter(e=>e.saved).length),filters:P}}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{n(),v(),o(),c(),u(),b(),m(),h(),f(),w={small:`Small · 16px`,medium:`Medium · 19px`,large:`Large · 24px`},T=`
  .ht__bar { position: sticky; top: 0; z-index: 10; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px;
    padding: 10px 20px; background: var(--uiowa-color-background-gray);
    border-bottom: 1px solid var(--uiowa-color-border-default); font: 500 14px/1.4 Roboto, sans-serif;
    color: var(--uiowa-color-text-default); }
  .ht__seg { display: flex; gap: 6px; }
  .ht__seg button { font: inherit; padding: 6px 14px; border: 1px solid var(--uiowa-color-border-default);
    border-radius: var(--uiowa-radius-full); background: var(--uiowa-color-neutral-0); color: inherit; cursor: pointer; }
  .ht__seg button[aria-pressed="true"] { background: var(--uiowa-color-brand-black);
    border-color: var(--uiowa-color-brand-black); color: var(--uiowa-color-neutral-0); }
  .ht__note { font-weight: 400; }
  .ht__band { padding-block: calc(var(--uiowa-type-base) * 4); }
  /* 34 body sizes, about 70 characters a line at every hierarchy; the article's 37, about 77. */
  .ht__measure { font-family: var(--uiowa-typography-body-font-family); font-size: var(--uiowa-type-base); max-width: 34em; }
  .ht__measure--article { max-width: 37em; }
  /* The class is doubled to outweigh the base headings' :not(:first-child) margins. */
  .ht__stack.ht__stack > * { margin-block: 0; }
  .ht__stack.ht__stack > * + * { margin-block-start: var(--uiowa-type-space-related); }
  .ht__stack.ht__stack > .type-headline + *,
  .ht__stack.ht__stack > .ht__signup { margin-block-start: var(--uiowa-type-space-break); }
  .ht__figure { margin-inline: 0; }
  .ht__figure figcaption { margin-block-start: var(--uiowa-type-space-compact); }
  .ht__photo { aspect-ratio: 16 / 9; background: var(--uiowa-color-border-default); }
  .ht__form { display: grid; gap: var(--uiowa-type-space-related); max-width: 32rem;
    margin-block-start: var(--uiowa-type-space-break); }
  .ht__form .form-item { margin: 0; }
  .ht__actions { display: flex; flex-wrap: wrap; gap: 12px; }
  /* Proposed: forms follow the hierarchy. The standard form's 16px text, 0.5rem padding and 48px field become multiples
     of the body, so Small is today's form. */
  .ht .form {
    --form-label-font-size: var(--uiowa-type-base);
    --form-input-font-size: var(--uiowa-type-base);
    --form-input-padding: calc(var(--uiowa-type-base) * 0.5);
    --form-input-height: calc(var(--uiowa-type-base) * 3);
  }
  .ht .form .form-item--checkbox input, .ht .form .form-item--radio input {
    height: calc(var(--uiowa-type-base) * 1.2); min-width: calc(var(--uiowa-type-base) * 1.2); }
  /* Proposed: buttons follow the hierarchy, their text in Label Large at 0.875 × the body. The box is today's button at
     Medium (64px tall, 32px each side) scaled with the body; --ht-px is 1px at Medium. */
  .ht .bttn {
    --ht-px: calc(var(--uiowa-type-base) / 19);
    --bttn-height: calc(var(--ht-px) * 64);
    padding: var(--bttn-padding-block) calc(var(--ht-px) * 32);
    font-family: var(--uiowa-typography-label-large-font-family);
    font-weight: var(--uiowa-typography-label-large-font-weight);
    font-size: calc(var(--uiowa-type-base) * 0.875);
    line-height: var(--uiowa-typography-label-large-line-height);
    letter-spacing: var(--uiowa-typography-label-large-letter-spacing);
    text-transform: none;
  }
  .ht__signup { padding: calc(var(--uiowa-type-base) * 2); }
  .ht__signup > * { margin: 0; }
  .ht__signup > * + * { margin-block-start: var(--uiowa-type-space-related); }
  .ht__later { margin-block-start: calc(var(--uiowa-type-base) * 4); }
  .ht__section-head { margin: 0 0 var(--uiowa-type-space-related); }
  .ht__list { list-style: none; margin: 0; padding: 0; }
  .ht__list li { margin: 0; padding-block: var(--uiowa-type-space-related);
    border-top: 1px solid var(--uiowa-color-border-default); }
  .ht__list li > *, .ht__card > * { margin: 0; }
  .ht__list li > * + *, .ht__card > * + * { margin-block-start: var(--uiowa-type-space-compact); }

  /* Find a job */
  .jobs__account { display: flex; align-self: center; gap: 24px; margin-inline-start: auto; font-size: 1.2rem; }
  .jobs__account a { color: var(--uiowa-color-brand-black); }
  .jobs__main { padding-block: calc(var(--uiowa-type-base) * 2) calc(var(--uiowa-type-base) * 4); }
  .jobs__search { margin-block: var(--uiowa-type-space-break); }
  .jobs__search .form-item, .jobs__search .form__actions { margin-bottom: 0; }
  .jobs__filters-head { display: flex; align-items: baseline; justify-content: space-between; }
  .jobs__filters .badge { margin-block-start: var(--uiowa-type-space-related); }
  .jobs__results > h2, .jobs__filters-head > h2 { margin: 0; }
  .jobs__results > p { margin-block: var(--uiowa-type-space-compact) var(--uiowa-type-space-related); }
  .jobs__toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
    gap: var(--uiowa-type-space-related); padding-block-end: var(--uiowa-type-space-related);
    border-bottom: 1px solid var(--uiowa-color-border-default); }
  .jobs__filtered { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
  .jobs__filtered > span { font-weight: 700; }
  .jobs__chip { display: inline-flex; align-items: center; gap: 12px; padding: 4px 16px; font: inherit;
    color: inherit; background: var(--uiowa-color-background-white); border: 1px solid var(--uiowa-color-border-strong);
    border-radius: var(--uiowa-radius-full); cursor: pointer; }
  .jobs__sort .form-item { display: flex; align-items: center; gap: 12px; margin: 0; }
  .jobs__sort label { margin: 0; }
  .jobs__list { list-style: none; margin: 0; padding: 0; }
  .jobs__list > li { position: relative; padding-block: var(--uiowa-type-space-related);
    border-bottom: 1px solid var(--uiowa-color-border-default); }
  .jobs__list .card { padding-inline-end: calc(var(--uiowa-type-base) * 3); }
  .jobs__until { margin-inline-start: 24px; }
  .jobs__save { position: absolute; inset-inline-end: 0; top: 50%; translate: 0 -50%; width: 48px; height: 48px;
    font-size: 1.5rem; color: var(--uiowa-color-brand-black); background: none; border: 0; cursor: pointer; }
  .jobs__pages { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
    gap: var(--uiowa-type-space-related); margin-block-start: var(--uiowa-type-space-break); }
  .jobs__pages > *, .jobs__pages .pager { margin: 0; }
`,E=`
  <div class="ht__bar">
    <span id="ht-label">Hierarchy</span>
    <div class="ht__seg" role="group" aria-labelledby="ht-label">
      <button v-for="(label, id) in HIERARCHIES" :key="id" type="button" :aria-pressed="String(h === id)"
        @click="h = id">{{ label }}</button>
    </div>
    <span class="ht__note">Proposed for after PR 1099: buttons, in Label Large, and forms follow the hierarchy.</span>
  </div>
`,D=`Individuals with disabilities are encouraged to attend all University of Iowa–sponsored events. If you are a person with a disability who requires a reasonable accommodation in order to participate in this program, please contact the event organizer in advance at 319-000-0000.`,O=`
  <brand-bar :narrow="false" :healthcare="false"><p class="site-name">Iowa Now</p></brand-bar>
  <main class="layout-container ht__band">
    <article class="ht__measure ht__measure--article ht__stack">
      <p class="type-eyebrow">Research</p>
      <h1 class="type-headline">Mapping the river that shaped Iowa City</h1>
      <p class="element--intro">Geography students spent a semester charting how the Iowa River has moved over two
        centuries, and where its next flood could reach.</p>
      <p class="type-small-print">By Jane Doe · December 4, 2026</p>
      <figure class="ht__figure">
        <div class="ht__photo" role="img" aria-label="Photo placeholder"></div>
        <figcaption class="type-small-print">Students survey the riverbank below the Iowa Memorial Union. Photo by
          John Doe.</figcaption>
      </figure>
      <div class="type-rich-text">
        <p>The Iowa River has never stayed in one place for long. Old survey maps, aerial photos and soil cores show a
          channel that has wandered across its floodplain for as long as anyone has measured it, and students in this
          fall’s field methods course set out to trace every one of those moves.</p>
        <p>Working in teams of four, they matched survey notes from the 1840s to laser scans flown last spring, then
          walked the banks to check what the data said against what they could see.</p>
        <h2>What the maps show</h2>
        <p>The finished maps place the river’s main channel in at least five different paths since the first survey.
          Most of the movement came during large floods, when the water cut new routes across low ground and left the
          old ones behind as ponds and wetlands.</p>
        <ul>
          <li>Where the channel ran in each survey since 1840</li>
          <li>How far each major flood reached, from 1851 to 2008</li>
          <li>Which buildings and roads now sit on former channels</li>
        </ul>
        <h3>How the class worked</h3>
        <p>Each team took one stretch of river and one period of time. The teams shared a map template, so their work
          could be joined at the end, and they presented their sections to city planners in the last week of the
          semester.</p>
        <p>The maps are now in the university’s public map library, where anyone can compare the river’s paths one
          decade at a time.</p>
      </div>
      <section class="ht__signup bg--gray" aria-labelledby="ht-signup-title">
        <h2 id="ht-signup-title" class="type-subhead-2 type-subhead-2--emphasis">Get Iowa Now in your inbox</h2>
        <p class="type-body">A weekly email with the university’s top stories, research and events.</p>
        <form class="ht__form form" @submit.prevent>
          <div class="form-item">
            <label for="ht-first">First name</label>
            <input id="ht-first" type="text" autocomplete="given-name">
          </div>
          <div class="form-item">
            <label class="form--required" for="ht-email">Email address</label>
            <input id="ht-email" type="email" autocomplete="email" required>
          </div>
          <div class="form-item--checkbox form-item">
            <input id="ht-events" type="checkbox">
            <label for="ht-events" class="checkbox">Also send me event announcements</label>
          </div>
          <div class="ht__actions"><uids-button url="#" color="primary">Sign up</uids-button></div>
        </form>
        <p class="type-small-print">Unsubscribe at any time from the link in every email.</p>
      </section>
      <p class="type-small-print">{{ ACCESSIBILITY }}</p>
    </article>
  </main>
`,k=[[`Transcript to Example University`,`Electronic, sent November 18, 2026.`,`Request 000-0001 · Delivered`],[`Transcript to Example Licensing Board`,`Paper by mail, two copies.`,`Request 000-0002 · Processing`],[`Enrollment verification`,`Electronic, sent October 2, 2026.`,`Request 000-0003 · Delivered`]],A=`
  <brand-bar :narrow="false" :healthcare="false"><p class="site-name">Office of the Registrar</p></brand-bar>
  <main class="layout-container ht__band">
    <div class="ht__measure ht__stack">
      <h1 class="type-headline">Request a transcript</h1>
      <p class="type-body">Order an official transcript for a school, employer or licensing board. Electronic
        transcripts are usually sent within one business day, and paper copies within five.</p>
    </div>
    <form class="ht__form form" @submit.prevent>
      <div class="form-item">
        <label class="form--required" for="ht-name">Full name</label>
        <input id="ht-name" type="text" required>
      </div>
      <div class="form-item">
        <label class="form--required" for="ht-id">University ID</label>
        <input id="ht-id" type="text" inputmode="numeric" required>
        <p class="form-item__description">The eight-digit number on your Iowa One Card.</p>
      </div>
      <div class="form-item">
        <label for="ht-delivery">Delivery</label>
        <select id="ht-delivery"><option>Electronic (PDF)</option><option>Paper by mail</option></select>
      </div>
      <div class="form-item">
        <label for="ht-copies">Copies</label>
        <select id="ht-copies"><option v-for="n in 5" :key="n">{{ n }}</option></select>
        <p class="form-item__description">Up to five copies per request.</p>
      </div>
      <div class="ht__actions">
        <uids-button url="#" color="primary">Continue</uids-button>
        <uids-button url="#" color="secondary">Cancel</uids-button>
      </div>
    </form>
    <section class="ht__measure ht__later">
      <h2 class="type-subhead ht__section-head">Your requests</h2>
      <ul class="ht__list">
        <li v-for="r in REQUESTS" :key="r[2]">
          <p class="type-subhead-2 type-subhead-2--emphasis">{{ r[0] }}</p>
          <p class="type-body">{{ r[1] }}</p>
          <p class="type-small-print">{{ r[2] }}</p>
        </li>
      </ul>
    </section>
  </main>
`,j=[[`Start building in year one`,`First-year students design, build and test a project in their own lab section.`,`See first-year projects`],[`Learn from researchers`,`Faculty who lead national research centers teach undergraduate courses every semester.`,`Meet the faculty`],[`Work before you graduate`,`Most students complete an internship or co-op, with help from our career team.`,`Explore careers`]],M=`
  <brand-bar :narrow="false" :healthcare="false"><p class="site-name">College of Engineering</p></brand-bar>
  <main>
    <section class="bg--black ht__band">
      <div class="layout-container">
        <div class="ht__measure ht__stack">
          <p class="type-eyebrow">Undergraduate admissions</p>
          <h1 class="type-headline">Build what comes next.</h1>
          <p class="type-subhead">Hands-on projects from your first semester, in labs open to every student.</p>
          <p><uids-button url="#" color="primary">Plan a visit</uids-button></p>
        </div>
      </div>
    </section>
    <section class="layout-container ht__band">
      <h2 class="type-subhead ht__section-head">Why engineering at Iowa</h2>
      <uids-grid type="threecol--33-34-33">
        <uids-grid-item v-for="r in REASONS" :key="r[0]">
          <div class="ht__card">
            <h3 class="type-subhead-2 type-subhead-2--emphasis">{{ r[0] }}</h3>
            <p class="type-body">{{ r[1] }}</p>
            <p class="type-body"><a href="#">{{ r[2] }}</a></p>
          </div>
        </uids-grid-item>
      </uids-grid>
    </section>
    <section class="bg--gray ht__band">
      <div class="layout-container">
        <div class="ht__measure ht__stack">
          <h2 class="type-subhead">Visit campus</h2>
          <p class="type-body">Tour our engineering buildings, see the labs and talk with current students. Visits run
            most weekdays and on selected Saturdays.</p>
          <p><uids-button url="#" color="primary">Schedule a visit</uids-button></p>
          <p class="type-small-print">{{ ACCESSIBILITY }}</p>
        </div>
      </div>
    </section>
  </main>
`,N=[[`PRN Staff Nurse - OBGYN - Downtown Campus`,`11/27/2026`,`Obstetrics and Gynecology · As needed (PRN) · Posted Nov 13`],[`Advanced Registered Nurse Practitioner - Plastic and Reconstruction Surgery`,`position is filled`,`Plastic and Reconstructive Surgery · Full time · Posted Oct 2`],[`Staff Nurse Float – UI Health Care Community Clinics 100%`,`position is filled`,`Community Clinics · Full time · Posted Sep 18`],[`Staff Nurse - Nursing Float Pool - Adult Acute Care Tier 2 Night Shifts`,`position is filled`,`Nursing Float Pool · Full time, nights · Posted Aug 28`,!0],[`Staff Nurse - Nursing Float Pool - Adult Critical Care Tier 2 Day Shifts`,`position is filled`,`Nursing Float Pool · Full time, days · Posted Aug 28`],[`Staff Nurse - Nursing Float Pool - Adult Critical Care Tier 3 Night Shifts`,`position is filled`,`Nursing Float Pool · Full time, nights · Posted Sep 4`],[`Surgical Technologist II - OR - North Liberty Hospital`,`position is filled`,`Operating Room · Full time · Posted Oct 20`],[`Nurse Clinician (Nurse Navigator/Case Manager) Downtown Campus - 100%`,`position is filled`,`Care Coordination · Full time · Posted Nov 5`,!0]].map(([e,t,n,r=!1])=>({title:e,until:t,details:n,saved:r})),P=[[`career-area`,`Career area`,[`Health care`,`Information technology`,`Research`]],[`setting`,`Health care or academic`,[`Health care`,`Academic`]],[`function`,`Job function`,[`Nursing`,`Clinical support`,`Administration`]],[`campus`,`Health care campus`,[`Downtown Campus`,`North Liberty Hospital`,`Community Clinics`]],[`remote`,`Remote or on-site`,[`On-site`,`Hybrid`,`Remote`]],[`college`,`College or department`,[`Nursing`,`Medicine`,`Liberal Arts and Sciences`]],[`time`,`Full or part time`,[`Full time`,`Part time`,`As needed (PRN)`]],[`posted`,`Date posted`,[`Past week`,`Past month`,`Any time`],`radio`],[`category`,`Staff category`,[`Professional and Scientific`,`Merit`,`Faculty`]],[`location`,`Location`,[`Iowa City`,`North Liberty`,`Coralville`]]].map(([e,t,n,r],i)=>({id:`jobs-filter-${e}`,title:t,open:i===0,content:S(e,n,r)})),F=`
  <brand-bar :narrow="false" :healthcare="false">
    <p class="site-name"><a href="#">Jobs@UIowa</a></p>
    <nav class="jobs__account" aria-label="Account">
      <a href="#">Saved jobs ({{ savedCount }})</a>
      <a href="#">Sign in</a>
    </nav>
  </brand-bar>
  <main class="layout-container jobs__main">
    <uids-headline level="h1" text_style="serif" underline>Find a job</uids-headline>

    <form class="form jobs__search" role="search" @submit.prevent>
      <label for="jobs-keyword">Search by keyword</label>
      <div class="form--flex">
        <div class="form-item">
          <input id="jobs-keyword" type="search" value="Nurse" aria-describedby="jobs-keyword-help">
        </div>
        <div class="form__actions"><button type="submit" class="bttn bttn--primary">Search</button></div>
      </div>
      <p id="jobs-keyword-help" class="form-item__description">Job title, category or topic</p>
    </form>

    <div class="flex flex--wrap flex--gap__md">
      <form class="form flex--1 jobs__filters" aria-labelledby="jobs-filters-title" @submit.prevent>
        <div class="jobs__filters-head">
          <h2 id="jobs-filters-title" class="type-subhead-2 type-subhead-2--emphasis">Filters</h2>
          <a href="#">Clear all</a>
        </div>
        <uids-accordion multiselectable :items="filters" />
        <uids-badge type="primary" text="Placeholder options" />
      </form>

      <section class="flex--3 jobs__results" aria-labelledby="jobs-results-title">
        <h2 id="jobs-results-title" class="type-subhead-2 type-subhead-2--emphasis">530 jobs for “Nurse”</h2>
        <p class="type-body">That is a long list. Add a filter to narrow it.</p>
        <div class="jobs__toolbar">
          <div class="jobs__filtered">
            <span>Filtered by</span>
            <button type="button" class="jobs__chip" aria-label="Remove filter: Nurse">
              “Nurse” <span class="fa-solid fa-xmark" aria-hidden="true"></span>
            </button>
            <a href="#">Clear all</a>
          </div>
          <form class="form jobs__sort" @submit.prevent>
            <div class="form-item">
              <label for="jobs-sort">Sort</label>
              <select id="jobs-sort">
                <option>Relevance</option>
                <option>Date posted</option>
                <option>Closing date</option>
              </select>
            </div>
          </form>
        </div>

        <ul class="jobs__list">
          <li v-for="job in jobs" :key="job.title">
            <uids-card url="#" :link_indicator="false" borderless>
              <template #title>{{ job.title }}</template>
              <template #meta>
                <span><span class="fa-solid fa-location-dot" aria-hidden="true"></span> Iowa City, IA</span>
                <span class="jobs__until">Open until: {{ job.until }}</span>
              </template>
              <p>{{ job.details }}</p>
            </uids-card>
            <button type="button" class="jobs__save" :aria-pressed="String(job.saved)"
              :aria-label="'Save ' + job.title" @click="job.saved = !job.saved">
              <span :class="[job.saved ? 'fa-solid' : 'fa-regular', 'fa-star']" aria-hidden="true"></span>
            </button>
          </li>
        </ul>

        <div class="jobs__pages">
          <nav class="pager" aria-label="Search results pages">
            <ul class="pager__items">
              <li class="pager__item"><span class="disabled">Previous</span></li>
              <li class="pager__item is-active">
                <a href="#" aria-current="page"><span class="element-invisible">Current page</span>1</a>
              </li>
              <li class="pager__item"><a href="#"><span class="element-invisible">Page</span>2</a></li>
              <li class="pager__item"><a href="#"><span class="element-invisible">Page</span>3</a></li>
              <li class="pager__item ellipsis" aria-hidden="true"></li>
              <li class="pager__item"><a href="#"><span class="element-invisible">Page</span>36</a></li>
              <li class="pager__item"><a href="#">Next<span class="element-invisible"> page</span></a></li>
            </ul>
          </nav>
          <p class="type-body">Page 1 of 36</p>
        </div>
      </section>
    </div>
  </main>
`,I=(e,t=()=>({}))=>n=>({components:{BrandBar:y,UidsAccordion:s,UidsBadge:l,UidsButton:d,UidsCard:x,UidsGrid:g,UidsGridItem:_,UidsHeadline:p},setup(){let e=a(n.hierarchy);return i(()=>n.hierarchy,t=>{e.value=t}),{h:e,css:T,HIERARCHIES:w,ACCESSIBILITY:D,REQUESTS:k,REASONS:j,...t()}},template:`
    <div :class="['ht', 'type-scale--' + h]">
      <component :is="'style'">{{ css }}</component>
      ${E}
      ${e}
    </div>
  `}),L={title:`Tokens (typography)`,tags:[`!autodocs`],parameters:{layout:`fullscreen`,docs:{source:{code:null}}},args:{hierarchy:`medium`},argTypes:{hierarchy:{name:`Hierarchy`,control:{type:`inline-radio`,labels:w},options:Object.keys(w)}}},R={name:`Hierarchy examples · Article`,render:I(O)},z={name:`Hierarchy examples · Application`,render:I(A)},B={name:`Hierarchy examples · Landing page`,render:I(M)},V={name:`Hierarchy examples · Find a job`,render:I(F,C)},H=[`HierarchyArticle`,`HierarchyApplication`,`HierarchyLandingPage`,`HierarchyFindAJob`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Hierarchy examples · Article',
  render: page(ARTICLE)
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Hierarchy examples · Application',
  render: page(APPLICATION)
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Hierarchy examples · Landing page',
  render: page(LANDING)
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Hierarchy examples · Find a job',
  render: page(FIND_A_JOB, jobsState)
}`,...V.parameters?.docs?.source}}}})))()}U();export{z as HierarchyApplication,R as HierarchyArticle,V as HierarchyFindAJob,B as HierarchyLandingPage,H as __namedExportsOrder,L as default};