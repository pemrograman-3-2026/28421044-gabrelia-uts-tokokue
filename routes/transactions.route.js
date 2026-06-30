import express from "express"
import {getAllTransaction, updateTransaction, deleteTransaction, gettransactionsByID, create } from "../controllers/transactions.controller.js"

const router = express.Router()
router.post('/create', create)
router.get('/getAll', getAllTransaction)
router.get('/getById/:id', gettransactionsByID)
router.put('/update/:id', updateTransaction)
router.delete('/delete/:id', deleteTransaction)

export default router