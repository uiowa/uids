import '../../scss/components/_border.scss';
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
        component: '<code>.border</code> draws a border on every side; <code>.border--top</code>, <code>.border--right</code>, <code>.border--bottom</code> and <code>.border--left</code> draw one side, in the same color. They add no padding, so put them on an element that has its own, such as a callout. The left and right borders start at the sm breakpoint (768px), where two-column grids sit side by side. Below it, elements stack and have no side border.',
      },
    },
  },
};

export const BorderLeft = {
  name: 'Border, left',
  render: render(twoColumn('grid--twocol--67-33', body, `<div class="callout border--left">${aside}</div>`)),
  parameters: {
    docs: {
      description: {
        story: '<code>.border--left</code> adds a border on the left from the sm breakpoint up.',
      },
    },
  },
};

export const BorderRight = {
  name: 'Border, right',
  render: render(twoColumn('grid--twocol--50-50', `<div class="callout border--right">${aside}</div>`, body)),
  parameters: {
    docs: {
      description: {
        story: '<code>.border--right</code> adds a border on the right from the sm breakpoint up.',
      },
    },
  },
};

export const BorderTopBottom = {
  name: 'Border, top and bottom',
  render: render(`
    <div class="callout border--top">${aside}</div>
    <div class="callout border--bottom">${body}</div>
  `),
  parameters: {
    docs: {
      description: {
        story: '<code>.border--top</code> and <code>.border--bottom</code> add a top or bottom border at every width.',
      },
    },
  },
};
