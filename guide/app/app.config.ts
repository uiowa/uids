// What the shell shows around every page. The version is UIDS's own, from the root package.json.
import { version } from '../../package.json';

export default defineAppConfig({
  docs: {
    title: 'Design System',
    version,
    // The footer's contact lines. The shell prints them as text, one line each (guide.css).
    footer:
      '300 Plaza Centre One\nIowa City, Iowa 52242\n319-384-0019\nosc-brand@uiowa.edu',
  },
});
