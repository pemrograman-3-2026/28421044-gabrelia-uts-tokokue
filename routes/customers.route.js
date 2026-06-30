import express from "express"
import { registerCustomer, loginCustomer, getAllcustomer } from "../controllers/customers.controller.js"

const router = express.Router()
router.post('/register', registerCustomer)
router.post('/login', loginCustomer)
router.get('/get-all', getAllcustomer)

export default router