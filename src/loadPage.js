// loadPage.js
export default function loadPage() {
  const root = document.createElement('div');

  function makeHeader() {
    const header = document.createElement('header');
    header.textContent = '🍜 My Restaurant';
    return header;
  }

  function makeNav() {
    const nav = document.createElement('nav');
    const link = (text, id) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'nav-btn';
      b.id = id;
      b.textContent = text;
      return b;
    };
    nav.append(
      link('Home', 'homeBtn'),
      link('Menu', 'menuBtn'),
      link('Contact', 'contactBtn')
    );
    return nav;
  }

  function makeMain() {
    const main = document.createElement('main');
    const h = document.createElement('h2');
    const p = document.createElement('p');
    h.textContent = 'Welcome!';
    p.textContent = 'Best noodles in town.';
    main.append(h, p);
    return main;
  }

  root.append(makeHeader(), makeNav(), makeMain());
  return root; // ← important
}
