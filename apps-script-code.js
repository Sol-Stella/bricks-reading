// Bricks_Reading_Quiz_Log — Google Apps Script Web App (doPost + doGet)
// 시트 상단 메뉴 [확장 프로그램 → Apps Script]의 Code.gs에 붙여 넣고
// [배포 → 새 배포 → 웹 앱 / 실행: 나 / 액세스: 모든 사용자]로 배포한 /exec 주소를
// app-config.js 또는 앱의 어머님용 기록장에 입력하세요.
// (기존 Daily Why News / Storybook Reader의 Logs 10열 스키마와 100% 동일합니다.)

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Logs');
    if (!sheet) {
      sheet = ss.insertSheet('Logs');
      sheet.appendRow([
        'Timestamp', 'Vol', 'Question', 'Word', 'Type',
        'FirstTryCorrect', 'Retries', 'ChosenAnswer', 'CorrectAnswer', 'DurationSec'
      ]);
    }
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var data = JSON.parse(raw);
    var rows = Array.isArray(data) ? data : [data];

    rows.forEach(function(item) {
      sheet.appendRow([
        item.timestamp || new Date().toISOString(),
        item.vol || '',
        item.question || '',
        item.word || '',
        item.type || '',
        item.firstTryCorrect === true ? 'TRUE' : 'FALSE',
        Number(item.retries || 0),
        item.chosenAnswer || '',
        item.correctAnswer || '',
        Number(item.durationSec || 0)
      ]);
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, added: rows.length }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Logs');
    if (!sheet) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, logs: [] }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    var values = sheet.getDataRange().getValues();
    if (values.length <= 1) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, logs: [] }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    var headers = values[0];
    var limit = (e && e.parameter && e.parameter.limit) ? Number(e.parameter.limit) : 2000;
    var startIdx = Math.max(1, values.length - limit);
    var logs = [];
    for (var i = startIdx; i < values.length; i++) {
      var row = values[i];
      var obj = {};
      for (var c = 0; c < headers.length; c++) {
        obj[String(headers[c]).trim()] = row[c];
      }
      logs.push(obj);
    }
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, logs: logs }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
