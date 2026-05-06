import { prisma } from '../lib/prisma.js'

export const createPayment = async (req, res) => {
  try {
    const { customerID, productID, transactionID, status } = req.body

    // validasi
    if (!customerID || !productID || !transactionID || !status) {
      return res.status(400).json({
        message: 'Semua field wajib diisi'
      })
    }


    const customer = await prisma.customer.findUnique({
      where: { id: Number(customerID) }
    })

    const product = await prisma.product.findUnique({
      where: { id: Number(productID) }
    })

    const transaction = await prisma.transaction.findUnique({
      where: { id: Number(transactionID) }
    })

    if (!customer || !product || !transaction) {
      return res.status(404).json({
        message: 'Relasi data tidak ditemukan'
      })
    }


    const payment = await prisma.payment.create({
      data: {
        status,
        customerID: Number(customerID),
        productID: Number(productID),
        transactionID: Number(transactionID)
      }
    })

    return res.json({
      message: 'Payment berhasil dibuat',
      data: payment
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}


export const getAllPayment = async (req, res) => {
  try {
    const payments = await prisma.payment.findMany({
      include: {
        customer: true,
        product: true,
        transaction: true
      }
    })

    return res.json({
      message: 'Data payment berhasil diambil',
      data: payments
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}


export const getPaymentById = async (req, res) => {
  try {
    const { id } = req.params

    const payment = await prisma.payment.findUnique({
      where: { id: Number(id) },
      include: {
        customer: true,
        product: true,
        transaction: true
      }
    })

    if (!payment) {
      return res.status(404).json({
        message: 'Payment tidak ditemukan'
      })
    }

    return res.json({
      message: 'Detail payment',
      data: payment
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}


export const updatePayment = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    const payment = await prisma.payment.update({
      where: { id: Number(id) },
      data: { status }
    })

    return res.json({
      message: 'Payment berhasil diupdate',
      data: payment
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}


export const deletePayment = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.payment.delete({
      where: { id: Number(id) }
    })

    return res.json({
      message: 'Payment berhasil dihapus'
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}