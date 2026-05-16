const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('환경 변수 MONGO_URI가 설정되지 않았습니다.');
}

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB 연결 성공');
  })
  .catch((err) => {
    console.error('MongoDB 연결 실패:', err);
  });

app.get('/', (req, res) => {
  res.send('App API Server is Running');
});

app.use('/auth', authRoutes);

app.get('/profile', authMiddleware, (req, res) => {
  res.json({
    message: '인증 성공',
    userId: req.user.userId
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`서버 실행 중: 포트 ${PORT}`);
});
