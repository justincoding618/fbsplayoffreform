//the base variable is dependent on app.js being implemented first before implementing other js files through script html tags

let seasons = [];

const buildSeasonNavigationInfobox = function () {
  const presentPath = window.location.pathname;
  const index = seasons.findIndex((s) => presentPath.includes(s.path));

  if (index === -1) {
    return;
  }

  const previous = index > 0 ? seasons[index - 1] : null;
  const current = seasons[index];
  const next = index < seasons.length - 1 ? seasons[index + 1] : null;

  const infoboxTitle = document.querySelector(".infobox-title");
  infoboxTitle.innerHTML = `${current.infoboxTitle}`;

  const navigation = document.createElement("div");
  navigation.className = "infobox-nav";
  navigation.innerHTML = `
    <span class="infobox-nav-title">${current.navTitle}</span>
    <div class="infobox-nav-links">
      ${previous ? `<a href="${previous.path}">&#171; ${previous.year}</a>` : `<span class="nav-disabled"></span>`} 
      ${next ? `<a href="${next.path}"> ${next.year} &#187;</a>` : `<span class="nav-disabled"></span>`} 
    </div>
    `;

  const infobox = document.querySelector(".infobox");
  if (infobox) {
    infobox.appendChild(navigation);
  }
};

fetch(`${base}/json/season-nav-infobox.json`)
  .then((response) => response.json())
  .then((data) => {
    seasons = data.map((season) => ({
      ...season,
      path: `${base}${season.path}`,
    }));
    buildSeasonNavigationInfobox();
  })
  .catch((error) => console.error("Error fetching JSON:", error));
