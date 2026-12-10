import '../../scss/components/callout.scss';

const body = `
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
  ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
  laboris nisi ut aliquip ex ea commodo consequat.</p>
  <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
  nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
  deserunt mollit anim id est laborum.</p>
`;

const aside = `
  <h3>When to use</h3>
  <ul>
    <li>Headlines and titles</li>
    <li>Callouts and key messages</li>
    <li>Facts, rankings, and statistics</li>
  </ul>
`;

const twoColumn = (grid, first, second) => `
  <div class="list-container ${grid}">
    <div class="list-container__inner">
      <div class="grid__column">${first}</div>
      <div class="grid__column">${second}</div>
    </div>
  </div>
`;

const render = (template) => () => ({ template: `<div class="layout-container">${template}</div>` });

export default {
  title: 'Elements/Borders',
  parameters: {
    docs: {
      description: {
        component: 'Utility classes for a border on one side of an element. The borders add no padding, so put them on an element that has its own, such as a callout. Side borders start at the sm breakpoint (768px), where two-column grids sit side by side. Below it, elements stack and have no side border.',
      },
    },
  },
};

export const BorderInlineStart = {
  name: 'Border, inline start',
  render: render(twoColumn('grid--twocol--67-33', body, `<div class="callout element--border-inline-start">${aside}</div>`)),
  parameters: {
    docs: {
      description: {
        story: '<code>.element--border-inline-start</code> adds a border on the leading edge (the left, in English) from the sm breakpoint up.',
      },
    },
  },
};

export const BorderInlineEnd = {
  name: 'Border, inline end',
  render: render(twoColumn('grid--twocol--50-50', `<div class="callout element--border-inline-end">${aside}</div>`, body)),
  parameters: {
    docs: {
      description: {
        story: '<code>.element--border-inline-end</code> adds a border on the trailing edge from the sm breakpoint up.',
      },
    },
  },
};

export const BorderBlock = {
  name: 'Border, block start and end',
  render: render(`
    <div class="callout element--border-block-start">${aside}</div>
    <div class="callout element--border-block-end">${body}</div>
  `),
  parameters: {
    docs: {
      description: {
        story: '<code>.element--border-block-start</code> and <code>.element--border-block-end</code> add a top or bottom border at every width.',
      },
    },
  },
};
