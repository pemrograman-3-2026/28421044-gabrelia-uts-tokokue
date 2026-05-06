import express from "express"
import { createPayment, getAllPayment, getPaymentById, updatePayment, deletePayment } from "../controllers/payment.controller.js"

const router = express.Router()
router.post('/create', createPayment)
router.get('/getAll', getAllPayment)
router.get('/getById', getPaymentById)
router.put('/update', updatePayment)
router.delete('/delete', deletePayment)

export default router