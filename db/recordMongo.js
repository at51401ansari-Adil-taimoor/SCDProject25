// db/recordMongo.js
const mongoose = require('./mongo'); // import mongoose connection

const recordSchema = new mongoose.Schema({
  name: { type: String, required: true },
  value: { type: String, required: true },
  created: { type: Date, default: Date.now }
});

// Export the model
module.exports = mongoose.model('Record', recordSchema);

