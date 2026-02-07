const user = require("../models/users");
const craeteUser = async (req, res) => {
    try {
        const { userName, date, description, particulars, size, amount, payable, repayable } = req.body

        if (!userName || !date || !description || !particulars || !size || !amount || !payable || !repayable) {
            return res.status(401).json({
                message: "need to enter all things"
            })
        }

        const users = await user.create({

            userName, date, description, particulars, size, amount, payable, repayable
        })

        res.status(201).json({ message: "user craeted", users })


    } catch (error) {

        res.status(401).json({ error })

    }
}

async function getUser(req, res) {
    const Allusers = await user.find();

    res.status(201).json({ message: "all users here", Allusers })
}

async function edits(req, res) {

    const ids = req.params.id
  

    const editeduser = await user.findByIdAndUpdate(ids , req.body , {new:true})

    res.status(201).json({
        message : "edited bro" , editeduser
    })

}


module.exports = { craeteUser, getUser , edits }