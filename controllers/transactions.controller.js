import { prisma } from '../lib/prisma.js'


export const create = async (req,res) => {
    const body = req.body

    await prisma.transaction.create({
        data : {
            id: body.id,
            jumlah : body.jumlah,
            metode_pembayaran : body.metode_pembayaran,
            tanggal_transaksi: body.tanggal_transaksi,
            customerID: body.customerID
        }
    }
    )

    return res.json ({
        message : "transactions terdaftar"
    })
}

export const getAllTransaction = async (req, res) => {
    const data = await prisma.transaction.findMany({})

    res.json(data)
}


export const gettransactionsByID = async (req, res) => {

    const id = req.params.id

    const data = await prisma.transaction.findUnique({
        where: {
            id: Number(id)
        }
    })
    res.json(data)
}

export const updateTransaction = async (req, res) => {
    const id = Number (req.params.id)

    await prisma.transaction.update({
        where:{
            id: id
        },
        data: req.body
    })
    res.json({
        message: 'Data was updated successfully'
    })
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