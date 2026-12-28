function saveOtherInformation(data) {

  const sheet = SpreadsheetApp
    .openById("1MkWcX7Bs5pV71oH6dH7P_2AKDdv94tCh--4gsfY3pUY")
    .getSheetByName("OtherInfo");

  sheet.appendRow([
    new Date(),

    data.firstName || "",
    data.lastName || "",

    data.learnerInfo || "",

    data.favoriteSubjects || "",

    data.challengingSubjects || "",

    (data.activities || []).join(", "),

    data.careerGoals || "",

    data.ncaaInterest || "",

    data.additionalInfo || ""

  ]);

}
