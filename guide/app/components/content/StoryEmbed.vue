<script setup lang="ts">
// A Storybook story, embedded from the Storybook published beside the guide at storybook/. It
// is on the same site, so the frame can be read and sized to its story. Where there is no
// Storybook build (a dev server without one), a note says so instead of framing a missing page.
//   :story-embed{id="components-alert--info" title="Info alert"}
const props = defineProps<{ id: string; title: string }>();
const storybook = useRuntimeConfig().app.baseURL + 'storybook/';
const src = computed(
  () =>
    `${storybook}iframe.html?id=${encodeURIComponent(props.id)}&viewMode=story`,
);
const link = computed(
  () => `${storybook}index.html?path=/story/${encodeURIComponent(props.id)}`,
);

// null while unknown (and on the server), then whether the build is there.
const available = ref<boolean | null>(null);
const frame = ref<HTMLIFrameElement>();
let observer: ResizeObserver | undefined;

function size() {
  const f = frame.value;
  const doc = f?.contentDocument;
  if (!f || !doc?.body || doc.URL === 'about:blank' || f.dataset.sized) return;
  f.dataset.sized = 'true';
  // Storybook pads the story; the embed sits flush with the page.
  doc.head.insertAdjacentHTML(
    'beforeend',
    '<style>.sb-show-main.sb-main-padded { padding: 0; }</style>',
  );
  const fit = () => {
    f.style.height = `${doc.documentElement.scrollHeight}px`;
  };
  observer = new ResizeObserver(fit);
  observer.observe(doc.body);
  fit();
}

onMounted(async () => {
  try {
    // Storybook writes project.json beside iframe.html. A missing file can still answer with the
    // guide's own HTML, so the type is checked too.
    const res = await fetch(`${storybook}project.json`, { method: 'HEAD' });
    available.value =
      res.ok && (res.headers.get('content-type') ?? '').includes('json');
  } catch {
    available.value = false;
  }
  await nextTick();
  if (frame.value?.contentDocument?.readyState === 'complete') size();
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <figure class="sb-embed">
    <iframe
      v-if="available !== false"
      ref="frame"
      :src="src"
      :title="`${title}, from Storybook`"
      loading="lazy"
      @load="size"
    />
    <div
      v-else
      class="sb-missing"
      role="note"
    >
      <p>
        <strong>{{ title }}</strong
        >: there is no Storybook build to show the story <code>{{ id }}</code
        >. Run <code>yarn production</code> in the repository root to make one.
      </p>
    </div>
    <figcaption>
      <a :href="link">{{ title }} in Storybook</a>
    </figcaption>
  </figure>
</template>
