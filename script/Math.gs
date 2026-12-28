function saveMath(data) {

  const sheet = SpreadsheetApp
    .openById("1MkWcX7Bs5pV71oH6dH7P_2AKDdv94tCh--4gsfY3pUY")
    .getSheetByName("Math");

  const rankings = data.rankings || {};

  sheet.appendRow([
    new Date(),
    data.firstName || "",
    data.lastName || "",

    (data.completedCourses || []).join(", "),

    rankings["Algebra III"] || "",
    rankings["Practical Math"] || "",
    rankings["Statistics / AP Statistics"] || "",
    rankings["Pre-Calculus / AP Pre-Calculus"] || "",
    rankings["Calculus / AP Calculus"] || "",
    rankings["No Math Requested"] || "",

    data.doubleMathInterest || "",
    data.doubleMathCourses || ""
  ]);

}
