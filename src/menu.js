// menu.js
function makeMenu() {
  const ul = document.createElement('ul');
  ['Kimchi Ramen', 'Pork Ramen', 'Cold Ramen'].forEach(food => {
    const li = document.createElement('li');
    li.textContent = food;
    ul.appendChild(li);
  });
  return ul;
}

function makeHeader() {
  const h = document.createElement('header');
  h.textContent = 'Check Out Our Delectable Dishes';
  return h;
}

function backBtn() {
  const btn = document.createElement('button');
  btn.id = 'backBtn';
  btn.textContent = 'Back';
  return btn;
}

export default function menuPage() {
  const wrapper = document.createElement('div');
  wrapper.append(makeHeader(), makeMenu(), backBtn());
  return wrapper; // ← important
}
