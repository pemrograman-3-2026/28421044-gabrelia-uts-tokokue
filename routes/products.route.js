import express from "express"
import {createProduct, getAllProduct, getProductById, updateProduct, deleteProduct } from "../controllers/products.controller.js"

const router = express.Router()
router.post('/create', createProduct)
router.get('/getAll', getAllProduct)
router.get('/getById', getProductById)
router.put('/update', updateProduct)
router.delete('/delete', deleteProduct)

export default router