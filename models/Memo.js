const mongoose = require("mongoose");

const MemoSchema = new mongoose.Schema({
  userId: String,   // 누가 썼는지
  content: String,  // 메모 내용
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Memo", MemoSchema);