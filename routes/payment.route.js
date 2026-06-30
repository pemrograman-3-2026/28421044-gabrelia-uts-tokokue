import express from "express"
import { create, getAllPayment, updatePayment, deletePayment, getPaymentByID } from "../controllers/payment.controller.js"


const router = express.Router()
router.post('/create', create)
router.get('/getAll', getAllPayment)
router.get('/getById/:id', getPaymentByID)
router.put('/update/:id', updatePayment)
router.delete('/delete/:id', deletePayment)

export default router