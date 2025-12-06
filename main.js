const readline = require('readline');
const db = require('./db');
require('./events/logger'); // Initialize event logger

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Wrap rl.question in a promise to use async/await
function questionAsync(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

// Utility to print section header
function printHeader(title) {
  console.log(`\n===== ${title} =====`);
}

async function menu() {
  printHeader('NodeVault');
  console.log(`
1. Add Record
2. List Records
3. Update Record
4. Delete Record
5. Search Records
6. Sort Records
7. Export Vault Data
8. View Vault Statistics
9. Exit
`);

  const ans = await questionAsync('Choose option: ');

  switch (ans.trim()) {
    case '1': {
      const name = await questionAsync('Enter name: ');
      const value = await questionAsync('Enter value: ');
      const record = await db.addRecord({ name, value });
      console.log(`\n Record added! ID: ${record._id} | Name: ${record.name}\n`);
      break;
    }

    case '2': {
      const records = await db.listRecords();
      if (!records.length) console.log('\nNo records found.\n');
      else {
        console.log('\n Records:');
        records.forEach(r => console.log(`ID: ${r._id} | Name: ${r.name} | Value: ${r.value}`));
        console.log('');
      }
      break;
    }

    case '3': {
      const updateId = await questionAsync('Enter record ID to update: ');
      const newName = await questionAsync('New name: ');
      const newValue = await questionAsync('New value: ');
      const updated = await db.updateRecord(updateId, newName, newValue);
      console.log(updated ? `\n Record updated! ID: ${updated._id}\n` : '\n Record not found.\n');
      break;
    }

    case '4': {
      const deleteId = await questionAsync('Enter record ID to delete: ');
      const deleted = await db.deleteRecord(deleteId);
      console.log(deleted ? `\n Record deleted! ID: ${deleted._id}\n` : '\n Record not found.\n');
      break;
    }

    case '5': {
      const keyword = await questionAsync('Enter search keyword (ID or Name): ');
      const results = await db.searchRecords(keyword);
      if (!results.length) console.log('\nNo records found.\n');
      else {
        console.log(`\n Found ${results.length} record(s):`);
        results.forEach((r, idx) => {
          console.log(`${idx + 1}. ID: ${r._id} | Name: ${r.name} | Value: ${r.value}`);
        });
        console.log('');
      }
      break;
    }

    case '6': {
      const field = await questionAsync('Sort by (name/date): ');
      const order = await questionAsync('Order (asc/desc): ');
      const sorted = await db.sortRecords(field.toLowerCase(), order.toLowerCase());
      if (!sorted.length) console.log('\nNo records to sort.\n');
      else {
        console.log('\n📑 Sorted Records:');
        sorted.forEach((r, idx) => {
          console.log(`${idx + 1}. ID: ${r._id} | Name: ${r.name} | Value: ${r.value} | Created: ${r.created.toISOString()}`);
        });
        console.log('');
      }
      break;
    }

    case '7': {
      await db.exportVaultData();
      console.log('\n Vault data exported successfully!\n');
      break;
    }

    case '8': {
      await db.viewVaultStats();
      break;
    }

    case '9':
      console.log('\n👋 Exiting NodeVault...');
      rl.close();
      return;

    default:
      console.log('\n Invalid option.\n');
  }

  menu(); // show menu again
}

menu();

