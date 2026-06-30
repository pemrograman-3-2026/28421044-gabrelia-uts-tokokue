import { prisma } from '../lib/prisma.js'


export const create = async (req,res) => {
    const body = req.body

    await prisma.payment.create({
        data : {
            status : body.status,
            customerID : Number(body.customerID),
            transactionID : Number(body. transactionID),
            productID: Number(body.productID)
        }
    }
    )

    return res.json ({
        message : "payment terdaftar"
    })
}

export const getAllPayment = async (req, res) => {
    const data = await prisma.payment.findMany({})

    res.json(data)
}


export const getPaymentByID = async (req, res) => {

    const id = req.params.id

    const data = await prisma.payment.findUnique({
        where: {
            id: Number(id)
        }
    })
    res.json(data)
}

export const updatePayment= async (req, res) => {
    const id = Number (req.params.id)

    await prisma.payment.update({
        where:{
            id: id
        },
        data: req.body
    })
    res.json({
        message: 'Data was updated successfully'
    })
}

export const deletePayment = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.payment.delete({
      where: { id: Number(id) }
    })

    return res.json({
      message: 'payment berhasil dihapus'
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}