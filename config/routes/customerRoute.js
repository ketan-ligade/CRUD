// routes/customerRoutes.js
const express = require('express');
const router = express.Router();
const controller = require('../controller/Customer');

// Routes:
/*
POST   /api/customers        -> create
GET    /api/customers        -> read all
GET    /api/customers/:id    -> read one
PUT    /api/customers/:id    -> update
DELETE /api/customers/:id    -> delete
*/

router.post('/', controller.createCustomer);
router.get('/', controller.getAllCustomers);
router.get('/:id', controller.getCustomerById);
router.put('/:id', controller.updateCustomer);
router.delete('/:id', controller.deleteCustomer);

module.exports = router;
