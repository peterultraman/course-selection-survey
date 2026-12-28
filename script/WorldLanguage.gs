function saveWorldLanguage(data) {

  const sheet = SpreadsheetApp
    .openById("1MkWcX7Bs5pV71oH6dH7P_2AKDdv94tCh--4gsfY3pUY")
    .getSheetByName("WorldLanguage");

  const rankings = data.rankings || {};

  sheet.appendRow([
    new Date(),
    data.firstName || "",
    data.lastName || "",

    (data.completedCourses || []).join(", "),

    rankings["Chinese I"] || "",
    rankings["Chinese II"] || "",

    rankings["Hawaiian I"] || "",
    rankings["Hawaiian II"] || "",

    rankings["Japanese I"] || "",
    rankings["Japanese II"] || "",
    rankings["Japanese III"] || "",

    rankings["Other Language"] || "",
    data.otherLanguage || "",

    rankings["No World Language Requested"] || ""

  ]);

}
