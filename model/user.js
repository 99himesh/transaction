const {Sequelize,DataTypes}=require("sequelize");
const sequelize=require("../utils/database.js")


const user=sequelize.define(
    'user',{
        id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true,
            allowNull:false
        },
        name:{
          type:DataTypes.STRING,
          allowNull:false  
        },
        amount:{
             type:DataTypes.INTEGER,
             allowNull:false,
            
        }
        
    }

)


module.exports=user;