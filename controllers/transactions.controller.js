import { prisma } from '../lib/prisma.js'


export const createTransaction = async (req, res) => {
  try {
    const { jumlah, metode_pembayaran, customerID } = req.body

    if (!jumlah || !metode_pembayaran || !customerID) {
      return res.status(400).json({
        message: 'Semua field wajib diisi'
      })
    }


    const customer = await prisma.customer.findUnique({
      where: { id: Number(customerID) }
    })

    if (!customer) {
      return res.status(404).json({
        message: 'Customer tidak ditemukan'
      })
    }

    const transaction = await prisma.transaction.create({
      data: {
        jumlah,
        metode_pembayaran,
        customerID: Number(customerID)
      }
    })

    return res.json({
      message: 'Transaction berhasil dibuat',
      data: transaction
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}

export const getAllTransaction = async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      include: {
        customer: true,
        payments: true
      }
    })

    return res.json({
      message: 'Data transaction berhasil diambil',
      data: transactions
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}

export const getTransactionById = async (req, res) => {
  try {
    const { id } = req.params

    const transaction = await prisma.transaction.findUnique({
      where: { id: Number(id) },
      include: {
        customer: true,
        payments: true
      }
    })

    if (!transaction) {
      return res.status(404).json({
        message: 'Transaction tidak ditemukan'
      })
    }

    return res.json({
      message: 'Detail transaction',
      data: transaction
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}

export const updateTransaction = async (req, res) => {
  try {
    const { id } = req.params
    const { jumlah, metode_pembayaran } = req.body

    const transaction = await prisma.transaction.update({
      where: { id: Number(id) },
      data: {
        jumlah: jumlah ? Number(jumlah) : undefined,
        metode_pembayaran
      }
    })

    return res.json({
      message: 'Transaction berhasil diupdate',
      data: transaction
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}


export const deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.transaction.delete({
      where: { id: Number(id) }
    })

    return res.json({
      message: 'Transaction berhasil dihapus'
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}