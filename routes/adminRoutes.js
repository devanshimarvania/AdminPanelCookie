const express = require('express');

const router = express.Router();

const adminCtl = require('../controllers/adminController');

const Admin = require('../models/adminModel');

const auth = require('../middleware/authMiddleware');

console.log(Admin.uploadImage); 

router.get('/login', adminCtl.signInPage);
router.get('/register', adminCtl.signUpPage);
router.post('/login-user', adminCtl.loginUser);
router.post('/register-user', adminCtl.registerUser);
router.get('/logout', adminCtl.logoutUser);
router.get('/', auth.checkAuth, adminCtl.dashboardPage);
router.get('/addAdmin', auth.checkAuth,adminCtl.addAdminPage);
router.get('/viewAdmin', auth.checkAuth, adminCtl.viewAdminPage);
router.post('/insertAdmin', auth.checkAuth,Admin.uploadImage, adminCtl.insertAdminData);
router.get('/editAdmin/:id', auth.checkAuth, adminCtl.editAdminPage);
router.post('/updateAdmin/:id', auth.checkAuth, Admin.uploadImage, adminCtl.updateAdminData);
router.get('/deleteAdmin/:id',auth.checkAuth, adminCtl.deleteAdmin);

module.exports = router;