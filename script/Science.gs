function saveScience(data) {

  const sheet = SpreadsheetApp
    .openById("1MkWcX7Bs5pV71oH6dH7P_2AKDdv94tCh--4gsfY3pUY")
    .getSheetByName("Science");

  const rankings = data.rankings || {};

  sheet.appendRow([
    new Date(),
    data.firstName || "",
    data.lastName || "",

    (data.completedCourses || []).join(", "),

    rankings["Integrated Science"] || "",
    rankings["Biology"] || "",
    rankings["Chemistry"] || "",
    rankings["Environmental Science"] || "",
    rankings["Anatomy & Physiology"] || "",
    rankings["Conceptual Physics"] || "",
    rankings["Physics / AP Physics"] || "",
    rankings["Experimental Design"] || "",
    rankings["No Science Requested"] || "",

    data.experimentalDesignProposal || ""
  ]);

}
