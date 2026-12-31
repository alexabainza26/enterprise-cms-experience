// A simplified CMS editor. Shared components are stored once and referenced by name,
// so one edit changes every page that uses them.
const shared = {
  header: { type: 'Header', fields: { name: 'Northbank Water' } },
  notice: { type: 'Service notice', fields: { message: 'Works on Harbour Road until 6 pm today. Your supply may be interrupted.' } },
};

const pages = {
  Home: ['header', 'notice',
    { type: 'Hero', fields: { heading: 'Water, bills and repairs.', introduction: 'Manage your account, report a problem or tell us you’re moving.' } },
    { type: 'Topic links', fields: { first: 'Pay a bill', second: 'Report a leak', third: 'Move home' } }],
  Billing: ['header', 'notice',
    { type: 'Hero', fields: { heading: 'Understand your bill.', introduction: 'See what each charge means and choose how you want to pay.' } }],
  Contact: ['header', 'notice',
    { type: 'Hero', fields: { heading: 'Talk to us.', introduction: 'Call for urgent leaks. For anything else, send us a message.' } }],
};

const pageNames = Object.keys(pages);
const status = Object.fromEntries(pageNames.map((name) => [name, 'Published']));
const nextStep = {
  Published: { label: 'Unpublish to draft', status: 'Draft' },
  Draft: { label: 'Send for review', status: 'In review' },
  'In review': { label: 'Approve and publish', status: 'Published' },
};

const isShared = (entry) => typeof entry === 'string';
const component = (entry) => (isShared(entry) ? shared[entry] : entry);

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// How each component type looks on the page. Text is always set as text, never as HTML.
const draw = {
  Header({ name }) {
    const node = element('div', 'c-header');
    node.append(element('span', '', name), element('span', '', 'Menu'));
    return node;
  },
  'Service notice': ({ message }) => element('div', 'c-notice', message),
  Hero({ heading, introduction }) {
    const node = element('div', 'c-hero');
    node.append(element('strong', '', heading), element('p', '', introduction));
    return node;
  },
  'Topic links'(fields) {
    const node = element('div', 'c-links');
    node.append(...Object.values(fields).map((label) => element('div', '', label)));
    return node;
  },
};

export function startCmsDemo(root) {
  const part = (name) => root.querySelector(`[data-cms="${name}"]`);
  let page = 'Home';
  let selected = 1;

  const editEntry = () => pages[page][selected];

  function drawPage() {
    part('page').replaceChildren(...pages[page].map((entry, index) => {
      const { type, fields } = component(entry);
      const block = element('div', index === selected ? 'block selected' : 'block');
      block.append(draw[type](fields), element('span', 'tag', type));
      // The component list does the same job for keyboard users.
      block.addEventListener('click', () => { selected = index; update(); });
      return block;
    }));
  }

  function drawStatus() {
    part('problem').textContent = '';
    part('status').textContent = status[page];
    part('step').textContent = nextStep[status[page]].label;
  }

  function drawButtons(list, labels, isCurrent, choose) {
    list.replaceChildren(...labels.map((label, index) => {
      const button = element('button', '', label);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(isCurrent(index)));
      button.addEventListener('click', () => {
        choose(index);
        update();
        list.children[index].focus();
      });
      return button;
    }));
  }

  function drawFields() {
    const entry = editEntry();
    const { type, fields } = component(entry);
    part('title').textContent = `Edit ${type.toLowerCase()}`;
    part('fields').replaceChildren(...Object.keys(fields).map((key) => {
      const label = element('label', '', key[0].toUpperCase() + key.slice(1));
      const isLong = key === 'message' || key === 'introduction';
      const input = element(isLong ? 'textarea' : 'input');
      if (isLong) input.rows = 4;
      input.value = fields[key];
      input.addEventListener('input', () => {
        fields[key] = input.value;
        const affected = isShared(entry) ? pageNames : [page];
        for (const name of affected) status[name] = 'Draft';
        drawPage();
        drawStatus();
      });
      label.append(input);
      return label;
    }));
    part('shared').hidden = !isShared(entry);
    part('shared').textContent = `Shared component. Editing it changes ${pageNames.length} pages.`;
  }

  function update() {
    const entries = pages[page];
    drawButtons(part('pages'), pageNames, (index) => pageNames[index] === page, (index) => {
      page = pageNames[index];
      selected = Math.min(selected, pages[page].length - 1);
    });
    drawButtons(part('components'), entries.map((entry) => component(entry).type), (index) => index === selected, (index) => { selected = index; });
    drawFields();
    part('up').disabled = selected === 0;
    part('down').disabled = selected === entries.length - 1;
    drawPage();
    drawStatus();
  }

  function move(offset) {
    const entries = pages[page];
    [entries[selected], entries[selected + offset]] = [entries[selected + offset], entries[selected]];
    selected += offset;
    status[page] = 'Draft';
    update();
  }

  // Review can't start while a text field on the page is empty.
  function findEmptyComponent() {
    return pages[page].findIndex((entry) => Object.values(component(entry).fields).some((text) => !text.trim()));
  }

  part('up').addEventListener('click', () => move(-1));
  part('down').addEventListener('click', () => move(1));
  part('step').addEventListener('click', () => {
    const empty = status[page] === 'Draft' ? findEmptyComponent() : -1;
    if (empty !== -1) {
      selected = empty;
      update();
      part('problem').textContent = `Fill in every field in the ${component(pages[page][empty]).type.toLowerCase()} before sending this page for review.`;
      return;
    }
    status[page] = nextStep[status[page]].status;
    drawStatus();
  });

  update();
  root.hidden = false;
}
