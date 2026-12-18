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
  "/reusable/division-iii.html",
  "d-iii-table",
  "division-iii",
);
loadReusableTableHTML(
  "/reusable/division-ii.html",
  "d-ii-table",
  "division-ii",
);
loadReusableTableHTML(
  "/reusable/division-i-fcs.html",
  "d-i-fcs-table",
  "division-i-fcs",
);
loadReusableTableHTML(
  "/reusable/postseason-composition.html",
  "d-i-postseason-table",
  "postseason-composition",
);
loadReusableTableHTML(
  "/reusable/playoff-appearances.html",
  "playoff-appearances-table",
  "playoff-appearances",
);
loadReusableTableHTML(
  "/reusable/former-division-i-fbs-teams.html",
  "former-d-i-fbs-teams-table",
  "former-fbs-teams",
);
loadReusableTableHTML(
  "/reusable/playoff-drought.html",
  "playoff-drought-table",
  "playoff-drought",
);
loadReusableTableHTML(
  "/reusable/longest-streaks.html",
  "longest-streak-table",
  "longest-streaks",
);
loadReusableTableHTML(
  "/reusable/active-longest-streak.html",
  "longest-active-streak-table",
  "current-longest-active-streak",
);
loadReusableTableHTML(
  "/reusable/active-fbs-teams-no-appearances.html",
  "active-teams-no-appearance-table",
  "active-teams-no-appearance",
);
