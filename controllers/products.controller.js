import { prisma } from '../lib/prisma.js'
import {title} from 'process'
import { existsSync, unlinkSync } from "fs"

const removeFilesFromStatic = async (filename) => {
   existsSync(`./uploads/${filename}`) && unlinkSync(`./uploads/${filename}`);
}

export const create = async (req,res) => {
    const filename = req.file.filename
    const body = req.body

    await prisma.product.create({
        data : {
            name : body.name,
            category : body.category,
            price: body.price,
            stok: body.stok,
            image: filename
        }
    }
    )

    return res.json ({
        message : "products terdaftar"
    })
}

export const getAllProduct = async (req, res) => {
    const data = await prisma.product.findMany({})

    res.json(data)
}


export const getProductByID = async (req, res) => {

    const id = req.params.id

    const data = await prisma.product.findUnique({
        where: {
            id: Number(id)
        }
    })
    res.json(data)
}

export const updateProduct= async (req, res) => {
    const id = Number (req.params.id)

    await prisma.product.update({
        where:{
            id: id
        },
        data: req.body
    })
    res.json({
        message: 'Data was updated successfully'
    })
}

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.product.delete({
      where: { id: Number(id) }
    })

    return res.json({
      message: 'product berhasil dihapus'
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}