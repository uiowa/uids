// Storybook used to be at the site root. An old link to a story (?path= or ?id= on the root
// page) goes to storybook/. public/iframe.html does the same for an old embed.
export default defineNuxtPlugin(() => {
  const base = useRuntimeConfig().app.baseURL;
  if (location.pathname === base && /[?&](path|id)=/.test(location.search)) {
    location.replace(`${base}storybook/${location.search}${location.hash}`);
  }
});
