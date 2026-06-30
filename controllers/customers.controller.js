import bcrypt from 'bcrypt'
import { prisma } from '../lib/prisma.js'

// REGISTER
export const registerCustomer = async (req, res) => {
  try {
    const { username, password, no_telp } = req.body

    if (!username || !password || !no_telp) {
      return res.status(400).json({
        message: 'Username, password, dan no_telp wajib diisi'
      })
    }

    const isUsernameExist = await prisma.customer.findUnique({
      where: { username }
    })

    if (isUsernameExist) {
      return res.status(400).json({
        message: 'Username Already Exist'
      })
    }

    const hashPassword = await bcrypt.hash(password, 12)

    const customer = await prisma.customer.create({
      data: {
        username,
        password: hashPassword,
        no_telp
      }
    })


    return res.json({
      message: 'Register Successfully',
      data: {
        username: customer.username,
        no_telp: customer.no_telp
      }
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}


// LOGIN
export const loginCustomer = async (req, res) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({
        message: 'Username dan password wajib diisi'
      })
    }

    const customer = await prisma.customer.findUnique({
      where: { username }
    })

    if (!customer) {
      return res.status(404).json({
        message: 'Username Not Found'
      })
    }

    const isValidPassword = await bcrypt.compare(password, customer.password)

    if (!isValidPassword) {
      return res.status(401).json({
        message: 'Incorrect Password'
      })
    }

    return res.json({
      message: 'Login Successfully',
      data: {
        username: customer.username,
        no_telp: customer.no_telp
      }
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: 'Server Error'
    })
  }
}

export const getAllcustomer = async (req, res) => {
    const data = await prisma.customer.findMany({})

    res.json(data)
}