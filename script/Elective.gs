function saveElective(data) {

  const sheet = SpreadsheetApp
    .openById("1MkWcX7Bs5pV71oH6dH7P_2AKDdv94tCh--4gsfY3pUY")
    .getSheetByName("Elective");

  const rankings = data.rankings || {};

  sheet.appendRow([
    new Date(),
    data.firstName || "",
    data.lastName || "",

    (data.completedCourses || []).join(", "),

    rankings["Art"] || "",
    rankings["Robotics"] || "",
    rankings["Design Studio"] || "",
    rankings["Fitness & Weight Training"] || "",
    rankings["Life Skills"] || "",
    rankings["Hula"] || "",
    rankings["Photography & Videography"] || "",
    rankings["Yearbook"] || "",
    rankings["Leadership (Student Senate)"] || "",
    rankings["Learning Strategies"] || ""
  ]);

}
