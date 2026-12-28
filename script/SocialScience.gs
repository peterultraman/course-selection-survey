function saveSocialScience(data) {

  const sheet = SpreadsheetApp
    .openById("1MkWcX7Bs5pV71oH6dH7P_2AKDdv94tCh--4gsfY3pUY")
    .getSheetByName("SocialScience");

  const rankings = data.rankings || {};

  sheet.appendRow([
    new Date(),
    data.firstName || "",
    data.lastName || "",

    (data.completedCourses || []).join(", "),

    rankings["Civics & Hawaiian Studies"] || "",
    rankings["US History"] || "",
    rankings["World History"] || "",
    rankings["Humanities"] || "",
    rankings["Modern Hawaiian History"] || "",
    rankings["Philosophy"] || "",
    rankings["Conflict & Diplomacy (Semester)"] || "",
    rankings["Geography (Semester)"] || "",
    rankings["History of Aviation (Semester)"] || "",
    rankings["Maritime History (Semester)"] || "",
    rankings["No Social Science Requested"] || ""
  ]);

}
