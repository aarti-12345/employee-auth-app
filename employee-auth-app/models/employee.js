var mongoose=require('mongoose');
var Schema=mongoose.Schema;
EmpSchema=new Schema({

    name:String,
    email:String,
    password:String,
    salary:Number
    
});
module.exports=mongoose.model('Employee',EmpSchema);