<script setup lang="ts">
// The Fonts page's last section: UIDS tabs for getting the fonts (the `fonts` slot), using them
// in code, and copying the page's guidance as Markdown (app/assets/md/fonts.md).
//
// The tabs are UIDS's own: its markup, its styles (::uids-css) and its script, src/assets/js/tabs.js.
import tabsScript from '../../../../src/assets/js/tabs.js?url';
import guidance from '~/assets/md/fonts.md?raw';

defineProps<{
  codeIntro: string;
  columns: string[];
  rows: string[][];
  code: string;
  markdownIntro: string;
}>();

const tabs = ['Fonts', 'Code', 'Markdown'];
const root = ref<HTMLElement>();
// What each copy button last said.
const status = reactive({ code: '', md: '' });
// Shown only when copying fails, so the reader can select the text.
const showMarkdown = ref(false);

async function copy(key: 'code' | 'md', text: string) {
  status[key] = '';
  try {
    await navigator.clipboard.writeText(text);
    status[key] = 'Copied.';
  } catch {
    if (key === 'md') showMarkdown.value = true;
    status[key] = 'Could not copy. Select the text below and copy it.';
  }
}

onMounted(() => {
  // tabs.js sets up every .tabs-collection on the page as it loads, so it is loaded once the
  // tabs are on the page. It opens the first panel; reopen the selected tab's (a #hash tab's).
  const script = document.createElement('script');
  script.src = tabsScript;
  script.onload = () => {
    root.value?.querySelectorAll('[role="tab"]').forEach((tab) => {
      const panel = document.getElementById(tab.getAttribute('aria-controls')!);
      if (panel) panel.hidden = tab.getAttribute('aria-selected') !== 'true';
    });
    script.remove();
  };
  document.head.append(script);
});
</script>

<template>
  <section class="ty-use">
    <slot />
    <div
      id="use-tabs"
      ref="root"
      class="tabs-collection"
    >
      <div
        role="tablist"
        aria-label="Use in your work"
      >
        <button
          v-for="(tab, i) in tabs"
          :id="`use-tabs__tab--${i}`"
          :key="tab"
          type="button"
          class="tab__button"
          role="tab"
          :aria-selected="i === 0 ? 'true' : 'false'"
          :aria-controls="`use-tabs__panel--${i}`"
          :tabindex="i === 0 ? undefined : -1"
        >
          {{ tab }}
        </button>
      </div>
      <div
        id="use-tabs__panel--0"
        class="tab__content ty-text"
        role="tabpanel"
        tabindex="0"
        aria-labelledby="use-tabs__tab--0"
      >
        <slot name="fonts" />
      </div>
      <div
        id="use-tabs__panel--1"
        class="tab__content ty-text"
        role="tabpanel"
        tabindex="0"
        aria-labelledby="use-tabs__tab--1"
        hidden
      >
        <p>{{ codeIntro }}</p>
        <table class="ty-ref">
          <thead>
            <tr>
              <th
                v-for="c in columns"
                :key="c"
                scope="col"
              >
                {{ c }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in rows"
              :key="row[0]"
            >
              <td
                v-for="(cell, i) in row"
                :key="i"
              >
                <code v-if="i > 0 && cell !== '—'">{{ cell }}</code
                ><template v-else>{{ cell }}</template>
              </td>
            </tr>
          </tbody>
        </table>
        <pre class="ty-code"><code>{{ code.trimEnd() }}</code></pre>
        <p class="ty-actions">
          <button
            type="button"
            class="bttn bttn--tertiary bttn--small bttn--light-font"
            @click="copy('code', code.trimEnd())"
          >
            Copy code<i
              class="fa-regular fa-copy"
              aria-hidden="true"
            /></button
          ><span
            class="ty-md-status"
            role="status"
            >{{ status.code }}</span
          >
        </p>
      </div>
      <div
        id="use-tabs__panel--2"
        class="tab__content ty-text"
        role="tabpanel"
        tabindex="0"
        aria-labelledby="use-tabs__tab--2"
        hidden
      >
        <p>{{ markdownIntro }}</p>
        <p class="ty-actions">
          <button
            type="button"
            class="bttn bttn--tertiary bttn--small bttn--light-font"
            @click="copy('md', guidance)"
          >
            Copy typography guidance<i
              class="fa-regular fa-copy"
              aria-hidden="true"
            /></button
          ><span
            class="ty-md-status"
            role="status"
            >{{ status.md }}</span
          >
        </p>
        <pre
          class="ty-md"
          :hidden="!showMarkdown"
        ><code>{{ guidance }}</code></pre>
      </div>
    </div>
  </section>
</template>
