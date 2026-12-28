function saveSelfDirectedStudy(data) {

  const sheet = SpreadsheetApp
    .openById("1MkWcX7Bs5pV71oH6dH7P_2AKDdv94tCh--4gsfY3pUY")
    .getSheetByName("SelfDirectedStudy");

  sheet.appendRow([

    new Date(),

    data.firstName || "",
    data.lastName || "",

    data.interested || "",

    data.subjectArea || "",

    data.focusArea || "",

    data.coursePlan || "",

    data.collegeCredit || ""

  ]);

}
