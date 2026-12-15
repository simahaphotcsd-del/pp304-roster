/** Bound Google Sheets app. Deploy as user accessing; restrict access to authorized accounts. */
const TABS = {Officers:['id','name','position','active'], Rosters:['id','period_start','period_end','updated_at','status','json'], Audit:['time','email','action','id']};
function setup(){
  const ss=SpreadsheetApp.getActiveSpreadsheet(); if(!ss) throw Error('เปิด Apps Script จาก Google Sheets ก่อน');
  PropertiesService.getScriptProperties().setProperty('SHEET_ID',ss.getId());
  Object.keys(TABS).forEach(n=>{let sh=ss.getSheetByName(n)||ss.insertSheet(n); if(sh.getLastRow()===0){sh.appendRow(TABS[n]);sh.setFrozenRows(1);sh.getRange(1,1,1,TABS[n].length).setFontWeight('bold').setBackground('#183047').setFontColor('#ffffff');}});
  return ss.getUrl();
}
function db_(){const id=PropertiesService.getScriptProperties().getProperty('SHEET_ID');if(!id)throw Error('กรุณารัน setup จาก Apps Script ก่อน');const ss=SpreadsheetApp.openById(id);if(!Session.getActiveUser().getEmail())throw Error('ต้องเข้าสู่ระบบด้วยบัญชี Google ที่ได้รับอนุญาต');return ss;}
function doGet(){return HtmlService.createHtmlOutputFromFile('Index').setTitle('PP304 COMMAND | ระบบจัดเวร');}
function rows_(s){return s.getLastRow()<2?[]:s.getRange(2,1,s.getLastRow()-1,s.getLastColumn()).getDisplayValues();}
function getData(){const ss=db_();return {officers:rows_(ss.getSheetByName('Officers')).map(r=>({id:r[0],name:r[1],position:r[2],active:r[3]!=='FALSE'})),rosters:rows_(ss.getSheetByName('Rosters')).map(r=>({id:r[0],start:r[1],end:r[2],updated:r[3],status:r[4]}))};}
function safe_(s){s=String(s||'').trim();return /^[=+\-@]/.test(s)?"'"+s:s;}
function audit_(ss,action,id){ss.getSheetByName('Audit').appendRow([new Date(),Session.getActiveUser().getEmail(),action,id]);}
function lock_(fn){const lock=LockService.getScriptLock();lock.waitLock(20000);try{return fn();}finally{lock.releaseLock();}}
function saveOfficer(p){return lock_(()=>{const ss=db_(),s=ss.getSheetByName('Officers');if(!String(p.name||'').trim())throw Error('ระบุชื่อ');const id=p.id||Utilities.getUuid(),r=rows_(s).findIndex(x=>x[0]===id);const v=[id,safe_(p.name),safe_(p.position),p.active!==false];if(r<0)s.appendRow(v);else s.getRange(r+2,1,1,4).setValues([v]);audit_(ss,'officer',id);return getData();});}
function saveRoster(p){return lock_(()=>{const ss=db_(),s=ss.getSheetByName('Rosters');if(!/^\d{4}-\d{2}-\d{2}$/.test(p.start)||!/^\d{4}-\d{2}-\d{2}$/.test(p.end)||p.start>p.end)throw Error('ห้วงเวลาไม่ถูกต้อง');if(p.status!=='draft')throw Error('รุ่นนี้รองรับบันทึกร่างเท่านั้น');const id=p.id||Utilities.getUuid(),r=rows_(s).findIndex(x=>x[0]===id);const json=JSON.stringify({...p,id});if(json.length>45000)throw Error('ข้อมูลยาวเกินขนาดเซลล์');const v=[id,"'"+p.start,"'"+p.end,new Date(),p.status,json];if(r<0)s.appendRow(v);else s.getRange(r+2,1,1,6).setValues([v]);audit_(ss,'save_draft',id);return id;});}
function loadRoster(id){const ss=db_(),r=rows_(ss.getSheetByName('Rosters')).find(x=>x[0]===id);if(!r)throw Error('ไม่พบร่าง');return JSON.parse(r[5]);}
