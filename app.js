const mysql2=require('mysql2');
const connection=mysql2.createConnection({
    host:'localhost',
    user:'root',
    password:'kEERTHI_2006',
    database:'democlass'
})
//connect database
connection.connect(function(err){
    if(err) throw err;
    return;
})
console.log(`connection sucessful`);
connection.query("select * from employee",function(error,results,fields){
    if(error) throw error;
    console.log(results);

    connection.end();
})