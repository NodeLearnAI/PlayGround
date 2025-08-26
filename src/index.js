// index.js
import loadPage from './loadPage';
import menuPage from './menu';
import contactPage from './contact'



document.addEventListener('DOMContentLoaded', () => {
  const content = document.getElementById('content');

  function renderHome() {
    content.replaceChildren(loadPage());
    wireNav();
  }

  function renderMenu() {
    content.replaceChildren(menuPage());
    wireBack();
  }

    function renderContact() {
    content.replaceChildren(contactPage());
    wireBack();
  }

  function wireNav() {
    const menuBtn = document.getElementById('menuBtn');
    if (menuBtn) menuBtn.addEventListener('click', renderMenu);

    const contactBtn = document.getElementById('contactBtn')
    if (contactBtn) contactBtn.addEventListener('click', renderContact)
  }

  function wireBack() {
    const backBtn = document.getElementById('backBtn');
    if (backBtn) backBtn.addEventListener('click', renderHome);
  }

  renderHome(); // initial page
});
