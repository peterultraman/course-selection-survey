function doGet() {
  return ContentService.createTextOutput("Script is running");
}

function doPost(e) {

  const lock = LockService.getScriptLock();

  try {

    const data = JSON.parse(e.postData.contents);

    // Saves take turns, so two students submitting at once
    // cannot overwrite each other's row.
    lock.waitLock(20000);

    // A survey page that retries sends the same submissionId again.
    // If that submission is already saved, do not add a second row.
    // The ID is kept as hidden metadata on the saved row.
    const submissionId = String(data.submissionId || "").slice(-12);
    const spreadsheet = SpreadsheetApp.openById(SUBMISSION_SHEET_ID);

    if (submissionId && isAlreadySaved(spreadsheet, submissionId)) {
      return ContentService.createTextOutput("SUCCESS");
    }

    switch (data.formType) {

      case "math":
        saveMath(data);
        break;

      case "science":
        saveScience(data);
        break;

      case "socialScience":
        saveSocialScience(data);
        break;

      case "worldLanguage":
        saveWorldLanguage(data);
        break;

      case "elective":
        saveElective(data);
        break;

      case "selfDirectedStudy":
        saveSelfDirectedStudy(data);
        break;

      case "otherInformation":
        saveOtherInformation(data);
        break;

      default:
        throw new Error(
          "Unknown form type: " + data.formType
        );

    }

    // Finish writing the row before the next save starts.
    SpreadsheetApp.flush();

    if (submissionId) {
      try {
        markAsSaved(spreadsheet, data.formType, submissionId);
      } catch (markError) {
        // The answers are saved, so this must not show an error.
        console.warn(markError);
      }
    }

    return ContentService.createTextOutput("SUCCESS");

  }

  catch (error) {

    return ContentService.createTextOutput(
      "ERROR: " + error.toString()
    );

  }

  finally {

    if (lock.hasLock()) {
      lock.releaseLock();
    }

  }

}

const SUBMISSION_SHEET_ID = "1MkWcX7Bs5pV71oH6dH7P_2AKDdv94tCh--4gsfY3pUY";

const SUBMISSION_TABS = {
  math: "Math",
  science: "Science",
  socialScience: "SocialScience",
  worldLanguage: "WorldLanguage",
  elective: "Elective",
  selfDirectedStudy: "SelfDirectedStudy",
  otherInformation: "OtherInfo"
};

function isAlreadySaved(spreadsheet, submissionId) {
  return spreadsheet
    .createDeveloperMetadataFinder()
    .withKey("sid")
    .withValue(submissionId)
    .find()
    .length > 0;
}

function markAsSaved(spreadsheet, formType, submissionId) {
  const sheet = spreadsheet.getSheetByName(SUBMISSION_TABS[formType]);
  const row = sheet.getLastRow();
  sheet.getRange(row + ":" + row).addDeveloperMetadata("sid", submissionId);
  SpreadsheetApp.flush();
}
