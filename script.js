const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.primary-nav');

navToggle.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !isOpen);
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation');
  });
});

const menuItems = {
  coffee: [
    ['House flat white', 'Double espresso, silky steamed milk', '£3.40'],
    ['Maple oat latte', 'Our espresso, oat milk, a little maple', '£4.10'],
    ['Slow morning matcha', 'Ceremonial matcha, your milk of choice', '£4.30'],
    ['Seasonal iced tea', 'Cold brewed, fruit-led, made in house', '£3.80']
  ],
  brunch: [
    ['Smashed avo toast', 'Whipped feta, chilli oil, sourdough', '£9.50'],
    ['The big little breakfast', 'Free-range eggs, greens, toasted sourdough', '£12.50'],
    ['Mushroom melt', 'Garlic mushrooms, mature cheddar, herbs', '£10.00'],
    ['Granola & good things', 'House granola, seasonal fruit, thick yoghurt', '£7.80']
  ],
  sweet: [
    ['Brown butter banana bread', 'Toasted, with a little salted butter', '£4.20'],
    ['Pistachio morning bun', 'Flaky layers, cardamom sugar', '£4.50'],
    ['Olive oil citrus cake', 'Seasonal citrus, soft crumb', '£4.60'],
    ['Cookie of the day', 'Big, golden and baked this morning', '£3.40']
  ]
};

const menuList = document.querySelector('#menu-list');
const tabs = document.querySelectorAll('.menu-tab');

function renderMenu(category) {
  menuList.innerHTML = menuItems[category].map(([name, description, price]) => `
    <article class="menu-item">
      <div><h3>${name}</h3><p>${description}</p></div>
      <strong>${price}</strong>
    </article>
  `).join('');
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(item => {
      const active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });
    renderMenu(tab.dataset.menu);
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
