const express = require('express');
// 建立路由物件
const router = express.Router();

// 前台首頁
router.get('/home', (req, res) => {
    res.send('這是前台首頁');
});

// 前台搜尋
router.get('/search', (req, res) => {
    res.send('這是前台搜尋頁面');
});

// 匯出路由物件
module.exports = router;