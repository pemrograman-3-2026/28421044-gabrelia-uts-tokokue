import express from "express"
import {createTransaction, getAllTransaction, getTransactionById, updateTransaction, deleteTransaction } from "../controllers/transactions.controller.js"

const router = express.Router()
router.post('/create', createTransaction)
router.get('/getAll', getAllTransaction)
router.get('/getById', getTransactionById)
router.put('/update', updateTransaction)
router.delete('/delete', deleteTransaction)

export default router