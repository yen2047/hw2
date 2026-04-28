const express = require('express');
const router = express.Router();

// 後台首頁
router.get('/admin', (req, res) => {
    res.send('這是後台首頁');
});

// 匯出
module.exports = router;