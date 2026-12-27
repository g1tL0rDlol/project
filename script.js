const filmsData = [
  {
    id: 1,
    title: "Семь",
    origTitle: "Se7en",
    year: 1995,
    era: "1990",
    genre: "Неонуар, триллер",
    rating: "8.6",
    poster: "media/seven.jpg",
    shortDesc: "Два детектива идут по следу серийного убийцы, использующего семь смертных грехов.",
    analysis: "Эталон мрачной цветовой палитры Финчера: постоянный дождь, серебристо-зеленые оттенки (техника bleach bypass) и гнетущий саунд-дизайн."
  },
  {
    id: 2,
    title: "Игра",
    origTitle: "The Game",
    year: 1997,
    era: "1990",
    genre: "Психологический триллер",
    rating: "8.0",
    poster: "media/thegame.jpg",
    shortDesc: "Миллионер получает в подарок участие в загадочной игре, стирающей грань между реальностью и постановкой.",
    analysis: "Холодная архитектура Сан-Франциско и параноидальное построение кадра, где герой постоянно находится в центре геометрических ловушек."
  },
  {
    id: 3,
    title: "Бойцовский клуб",
    origTitle: "Fight Club",
    year: 1999,
    era: "1990",
    genre: "Драма, триллер",
    rating: "8.8",
    poster: "media/fightclubjpg.jpg",
    shortDesc: "Клерк, страдающий бессонницей, создает подпольный клуб вместе с харизматичным Тайлером Дёрденом.",
    analysis: "Клиповый монтаж, 25-е кадры, пролеты виртуальной камеры сквозь стены и грязно-зеленый цветокор, подчеркивающий кризис общества потребления."
  },
  {
    id: 4,
    title: "Комната страха",
    origTitle: "Panic Room",
    year: 2002,
    era: "2000",
    genre: "Триллер",
    rating: "7.3",
    poster: "media/panicroom.jpg",
    shortDesc: "Мать и дочь укрываются в потайной комнате своего нового дома от троих грабителей.",
    analysis: "Виртуозное использование CGI-камеры, проходящей сквозь замочные скважины, перекрытия и ручку кофейника для создания единого пространства."
  },
  {
    id: 5,
    title: "Зодиак",
    origTitle: "Zodiac",
    year: 2007,
    era: "2000",
    genre: "Детектив, драма",
    rating: "7.7",
    poster: "media/zodiac.jpg",
    shortDesc: "Многолетнее расследование дела неуловимого убийцы глазами журналистов и детективов.",
    analysis: "Первый фильм Финчера, снятый полностью на цифровую камеру Thomson Viper. Документальная точность реконструкции эпохи 1970-х."
  },
  {
    id: 6,
    title: "Загадочная история Бенджамина Баттона",
    origTitle: "The Curious Case of Benjamin Button",
    year: 2008,
    era: "2000",
    genre: "Драма, фэнтези",
    rating: "8.1",
    poster: "media/tccobb..jpg",
    shortDesc: "История человека, который родился стариком и проживал жизнь в обратном направлении.",
    analysis: "Теплая, янтарная цветовая гамма (нетипичная для Финчера) и прорывные технологии захвата мимики для создания образа главного героя."
  },
  {
    id: 7,
    title: "Социальная сеть",
    origTitle: "The Social Network",
    year: 2010,
    era: "2010",
    genre: "Биография, драма",
    rating: "7.8",
    poster: "media/tsnetwor.jpg",
    shortDesc: "История создания Facebook и судебных тяжб вокруг авторства идеи.",
    analysis: "Стремительный темп диалогов Аарона Соркина, снятый со строгой симметрией, холодным освещением Гарварда и электронным саундтреком Трента Резнора."
  },
  {
    id: 8,
    title: "Исчезнувшая",
    origTitle: "Gone Girl",
    year: 2014,
    era: "2010",
    genre: "Триллер, детектив",
    rating: "8.1",
    poster: "media/gonegirl.jpg",
    shortDesc: "В день годовщины свадьбы бесследно пропадает жена, а все улики указывают на ее мужа.",
    analysis: "Стерильная, безупречная картинка американского пригорода, скрывающая психологическую манипуляцию и влияние СМИ на общественное мнение."
  },
  {
    id: 9,
    title: "Убийца",
    origTitle: "The Killer",
    year: 2023,
    era: "2020",
    genre: "Неонуар, триллер",
    rating: "6.8",
    poster: "media/killer.jpg",
    shortDesc: "После проваленного задания хладнокровный киллер вынужден вступить в схватку со своими заказчиками.",
    analysis: "Минимализм, закадровый монолог-мантра героя и сверхточный монтаж, превращающий работу наемника в метафору режиссерского перфекционизма."
  }
];

const filmsGrid = document.getElementById("filmsGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".retro-btn");
const modal = document.getElementById("filmModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModal");

let currentEra = "all";
let currentQuery = "";

function renderFilms() {
  const filtered = filmsData.filter((film) => {
    const matchesEra = currentEra === "all" || film.era === currentEra;
    const matchesQuery =
      film.title.toLowerCase().includes(currentQuery) ||
      film.origTitle.toLowerCase().includes(currentQuery);
    return matchesEra && matchesQuery;
  });

  if (filtered.length === 0) {
    filmsGrid.innerHTML = `<p style="color: #5e6f87; grid-column: 1 / -1;">[ 0 результатов по запросу ]</p>`;
    return;
  }

  filmsGrid.innerHTML = filtered
    .map(
      (film) => `
      <article class="film-card">
        <div>
          <div class="film-card__poster-wrap">
            <img src="${film.poster}" alt="${film.title}" class="film-card__poster">
          </div>
          <div class="film-card__meta">
            <span>${film.year} // ${film.genre}</span>
            <span>★ ${film.rating}</span>
          </div>
          <h3 class="film-card__title">${film.title}</h3>
          <p class="film-card__orig">${film.origTitle}</p>
          <p class="film-card__desc">${film.shortDesc}</p>
        </div>
        <button class="film-card__btn" onclick="openFilmModal(${film.id})">разбор стиля</button>
      </article>
    `
    )
    .join("");
}

function openFilmModal(id) {
  const film = filmsData.find((item) => item.id === id);
  if (!film) return;

  modalBody.innerHTML = `
    <p style="color: #5fa3c7; font-size: 12px;">[ ${film.year} // ${film.origTitle} ]</p>
    <h2 style="color: #dce6f2; font-size: 18px; margin: 6px 0 12px;">&gt; ${film.title}</h2>
    <p style="color: #b0becf; font-size: 13px; margin-bottom: 12px;">${film.shortDesc}</p>
    <p style="color: #4d8fd6; font-size: 12.5px; margin-bottom: 4px;">// разбор режиссерского стиля:</p>
    <p style="color: #b0becf; font-size: 13px;">${film.analysis}</p>
    <span class="modal__tag">IMDB / КП: ★ ${film.rating}</span>
  `;
  modal.classList.add("open");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentEra = btn.dataset.era;
    renderFilms();
  });
});

searchInput.addEventListener("input", (e) => {
  currentQuery = e.target.value.trim().toLowerCase();
  renderFilms();
});

closeModalBtn.addEventListener("click", () => {
  modal.classList.remove("open");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("open");
  }
});

renderFilms();
