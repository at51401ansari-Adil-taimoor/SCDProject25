const fs = require('fs');
const path = require('path');
const vaultEvents = require('../events');
const recordUtils = require('./record');
const Record = require('./recordMongo');

// Create backups folder if it doesn't exist
const backupDir = path.join(__dirname, '..', 'backups');
if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir);

async function addRecord({ name, value }) {
  recordUtils.validateRecord({ name, value });
  const newRecord = new Record({ name, value });
  await newRecord.save();
  vaultEvents.emit('recordAdded', newRecord);
  backupVault(); // automatic backup
  return newRecord;
}

async function listRecords() {
  return await Record.find();
}

async function updateRecord(id, newName, newValue) {
  const record = await Record.findById(id);
  if (!record) return null;
  record.name = newName;
  record.value = newValue;
  await record.save();
  vaultEvents.emit('recordUpdated', record);
  return record;
}

async function deleteRecord(id) {
  const record = await Record.findByIdAndDelete(id);
  if (record) {
    vaultEvents.emit('recordDeleted', record);
    backupVault(); // automatic backup
  }
  return record;
}

async function searchRecords(keyword) {
  const lowerKeyword = keyword.toString().toLowerCase();
  const allRecords = await Record.find();
  return allRecords.filter(r =>
    r.name.toLowerCase().includes(lowerKeyword) ||
    r._id.toString() === lowerKeyword
  );
}

async function sortRecords(field, order) {
  const allRecords = await Record.find();
  const sorted = [...allRecords].sort((a, b) => {
    if (field === 'name') {
      return order === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    } else if (field === 'date') {
      const dateA = new Date(a.created || 0);
      const dateB = new Date(b.created || 0);
      return order === 'asc' ? dateA - dateB : dateB - dateA;
    }
  });
  return sorted;
}

async function exportVaultData() {
  const data = await Record.find();
  const now = new Date();
  const header = `Export Date: ${now.toISOString()}\nTotal Records: ${data.length}\nFile: export.txt\n\n`;
  const content = data.map(r => `ID: ${r._id} | Name: ${r.name} | Value: ${r.value}`).join('\n');

  fs.writeFileSync(path.join(__dirname, '..', 'export.txt'), header + content);
  console.log('Data exported successfully to export.txt.');
}

async function backupVault() {
  const data = await Record.find();
  const now = new Date();
  const filename = `backup_${now.toISOString().replace(/[:.]/g, '-')}.json`;
  fs.writeFileSync(path.join(backupDir, filename), JSON.stringify(data, null, 2));
  console.log(`Backup created: ${filename}`);
}

async function viewVaultStats() {
  const data = await Record.find();
  if (data.length === 0) {
    console.log('Vault is empty.');
    return;
  }

  const totalRecords = data.length;
  const lastModified = new Date(Math.max(...data.map(r => new Date(r.created || 0))));
  const longestNameRecord = data.reduce((a, b) => a.name.length > b.name.length ? a : b);
  const dates = data.map(r => new Date(r.created || 0));
  const earliest = new Date(Math.min(...dates));
  const latest = new Date(Math.max(...dates));

  console.log(`Vault Statistics:
--------------------------
Total Records: ${totalRecords}
Last Modified: ${lastModified.toISOString()}
Longest Name: ${longestNameRecord.name} (${longestNameRecord.name.length} characters)
Earliest Record: ${earliest.toISOString().split('T')[0]}
Latest Record: ${latest.toISOString().split('T')[0]}`);
}

module.exports = { addRecord, listRecords, updateRecord, deleteRecord, searchRecords, sortRecords, exportVaultData, viewVaultStats };

