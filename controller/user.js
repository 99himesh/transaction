const user=require("../model/user.js");
const sequelize = require("../utils/database.js");
const signUp=async(req,res)=>{
    try {
        const {name,amount}=req.body;
        const users= await user.create({name,amount});
        res.status(201).json(users);
    } catch (error) {
        res.status(500).json(error);
        
    }
}

const transfer=async(req,res)=>{
        const transaction=await sequelize.transaction(); 

      try {
        const {sender,reciever,amount}=req.body;
        const senders=await user.findByPk(sender,{transaction});
        const recievers=await user.findByPk(reciever,{transaction});
        if(!senders || !recievers){
          res.status(404).send("User not found")
        }

        if(senders.amount<amount){
          res.status(404).send("Insufficient balance")
        }

        senders.amount-=amount;
        await senders.save({transaction});

        // if(Math.random!=0.5){
        //     throw new Error("crash");
        // }

        recievers.amount = Number(recievers.amount) + Number(amount);
        await recievers.save({transaction});
         await transaction.commit()
         res.status(200).send("Pay successsfully")
      } catch (error) {
        await  transaction.rollback();
         res.status(500).send(error)
        
      }
}



module.exports={
    signUp,
    transfer
};