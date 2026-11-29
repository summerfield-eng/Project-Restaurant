const content = document.querySelector('#content');
const navButtons = document.querySelectorAll('.nav-button');

const pages = {
  home: `
    <section class="hero" id="home" aria-labelledby="hero-title">
      <div class="hero-text">
        <p class="eyebrow">A neighborhood kitchen · Est. 2018</p>
        <h1 id="hero-title">Good food.<br />Good company.</h1>
        <p class="hero-copy">Seasonal plates, honest ingredients, and a warm seat waiting for you. Come as you are; stay for one more bite.</p>
        <a class="primary-link" href="#visit">Come say hello <span aria-hidden="true">→</span></a>
      </div>
      <div class="hero-art" role="img" aria-label="A colorful seasonal vegetable plate">
        <div class="plate"><span aria-hidden="true">✳</span></div>
        <span class="art-caption">Fresh from the garden</span>
      </div>
    </section>
    <section class="welcome-note">
      <p class="eyebrow">Pull up a chair</p>
      <h2>Simple ingredients, lovingly made.</h2>
      <p>Lunch, dinner, and little moments worth slowing down for.</p>
    </section>
  `,
  menu: `
    <section class="simple-page" aria-labelledby="page-title">
      <p class="eyebrow">Fresh from our kitchen</p>
      <h1 id="page-title">A little taste of the menu</h1>
      <p>Roasted tomato toast · Garden herb pasta · Honey-glazed carrots · Warm apple tart. Our menu changes with the seasons, so there is always something new to share.</p>
    </section>
  `,
  about: `
    <section class="simple-page" aria-labelledby="page-title">
      <p class="eyebrow">Our kind of place</p>
      <h1 id="page-title">Made for gathering</h1>
      <p>Olive &amp; Ember is a small neighborhood restaurant built around good ingredients, familiar faces, and meals that bring people together. We are glad you found us.</p>
    </section>
  `,
};

function showPage(page) {
  content.innerHTML = pages[page] ?? pages.home;
  navButtons.forEach((button) => {
    const isActive = button.dataset.page === page;
    button.classList.toggle('active', isActive);
    if (isActive) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
}

navButtons.forEach((button) => {
  button.addEventListener('click', () => showPage(button.dataset.page));
});

showPage('home');
