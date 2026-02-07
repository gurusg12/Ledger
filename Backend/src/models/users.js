const mongoose = require('mongoose');

const userschema = new mongoose.Schema({
    userName : {
        type : String 
    },
    date : {
        type:Date ,
        default:Date.now, 
    },
    description :{
        type :String , 

    },

    particulars :{
        type : String
    },
    size:{
        type : String 
    }, 
    amount:{
        type : Number
    },

    payable:{
        type : Number

    },
    repayable:{
        type : Number

    }
})

const UsermOdel = mongoose.model("user" , userschema);

module.exports = UsermOdel