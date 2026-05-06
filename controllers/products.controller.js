import { prisma } from '../lib/prisma.js'


export const createProduct = async (req, res) => {
  try {
    const { name, category, price, stok } = req.body

    if (!name || !category || !price || !stok) {
      return res.status(400).json({
        message: 'Semua field wajib diisi'
      })
    }

    const product = await prisma.product.create({
      data: {
        name,
        category,
        price,
        stok
      }
    })

    return res.json({
      message: 'Product berhasil dibuat',
      data: product
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}

export const getAllProduct = async (req, res) => {
  try {
    const products = await prisma.product.findMany()

    return res.json({
      message: 'Data product berhasil diambil',
      data: products
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params

    const product = await prisma.product.findUnique({
      where: { id: Number(id) }
    })

    if (!product) {
      return res.status(404).json({
        message: 'Product tidak ditemukan'
      })
    }

    return res.json({
      message: 'Detail product',
      data: product
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params
    const { name, category, price, stok } = req.body

    const product = await prisma.product.update({
      where: { id: Number(id) },
      data: {
        name,
        category,
        price: price ? Number(price) : undefined,
        stok: stok ? Number(stok) : undefined
      }
    })

    return res.json({
      message: 'Product berhasil diupdate',
      data: product
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}


export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.product.delete({
      where: { id: Number(id) }
    })

    return res.json({
      message: 'Product berhasil dihapus'
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}