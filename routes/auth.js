const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const router = express.Router();

const SECRET_KEY = "1234";

const User = mongoose.model("User", {
  userId: String,
  password: String
});

router.post("/signup", async (req, res) => {

  const { userId, password } = req.body;

  const exist = await User.findOne({ userId });

  if (exist) {
    return res.json({ message: "이미 존재하는 아이디" });
  }

  const hash = await bcrypt.hash(password, 10);

  await User.create({
    userId,
    password: hash
  });

  res.json({ message: "회원가입 성공" });
});

router.post("/login", async (req, res) => {

  const { userId, password } = req.body;

  const user = await User.findOne({ userId });

  if (!user) {
    return res.json({ message: "아이디 없음" });
  }

  const ok = await bcrypt.compare(password, user.password);

  if (!ok) {
    return res.json({ message: "비밀번호 틀림" });
  }

  const token = jwt.sign(
    { userId: user.userId },
    SECRET_KEY,
    { expiresIn: "1h" }
  );

  res.json({
    message: "로그인 성공",
    token
  });
});

module.exports = router;