const loadReusableTableHTML = function (htmlFile, elementName, tableID) {
  fetch(htmlFile)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to load nav: ${response.status}`);
      }
      return response.text();
    })
    .then((HTML) => {
      const Element = document.getElementById(elementName);
      if (Element) {
        Element.innerHTML = HTML;
        const getTableID = document.getElementById(tableID);
        new DataTable(getTableID);
      }
    })
    .catch((error) => {
      console.error("Error loading table:", error);
    });
};

loadReusableTableHTML(
  `${base}/reusable/division-iii.html`,
  "d-iii-table",
  "division-iii",
);
loadReusableTableHTML(
  `${base}/reusable/division-ii.html`,
  "d-ii-table",
  "division-ii",
);
loadReusableTableHTML(
  `${base}/reusable/division-i-fcs.html`,
  "d-i-fcs-table",
  "division-i-fcs",
);
loadReusableTableHTML(
  `${base}/reusable/postseason-composition.html`,
  "d-i-postseason-table",
  "postseason-composition",
);
loadReusableTableHTML(
  `${base}/reusable/playoff-appearances.html`,
  "playoff-appearances-table",
  "playoff-appearances",
);
loadReusableTableHTML(
  `${base}/reusable/former-division-i-fbs-teams.html`,
  "former-d-i-fbs-teams-table",
  "former-fbs-teams",
);
loadReusableTableHTML(
  `${base}/reusable/playoff-drought.html`,
  "playoff-drought-table",
  "playoff-drought",
);
loadReusableTableHTML(
  `${base}/reusable/longest-streaks.html`,
  "longest-streak-table",
  "longest-streaks",
);
loadReusableTableHTML(
  `${base}/reusable/active-longest-streak.html`,
  "longest-active-streak-table",
  "current-longest-active-streak",
);
loadReusableTableHTML(
  `${base}/reusable/active-fbs-teams-no-appearances.html`,
  "active-teams-no-appearance-table",
  "active-teams-no-appearance",
);
