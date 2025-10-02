function debugK2ForNewSheet() {
  const ss = SpreadsheetApp.openById('13ssaFzoo-i9Soa9R9oBWsZOT4BpSnQzzTw2nS8-Cn3I');
  const sheet = ss.getSheetByName('data'); // make sure your tab is named “data”
  const rawValue = sheet.getRange("K2").getValue();
  const displayValue = sheet.getRange("K2").getDisplayValue();

  Logger.log("K2 getValue(): " + JSON.stringify(rawValue));
  Logger.log("K2 getDisplayValue(): " + JSON.stringify(displayValue));
  
  SpreadsheetApp.getActive().toast("Check Logs: K2 raw & display values", "Debug K2", 5);
}
