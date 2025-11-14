const fs = require("fs");
let dbName = "db.json";
function addRecord(data){ //{name,email,password}
    let oldData;
    if(fs.existsSync(dbName)){
        oldData = fs.readFileSync(dbName,"utf-8");
        if(oldData == ""){
            oldData = "[]";
        }
    }
    else{
        oldData = "[]";
    }
    let users = JSON.parse(oldData); //[]
    let isExists = false;
    for(let i=0; i<users.length;i++){
        if(users[i].email == data.email){
            isExists = true;
            break;
        }
    }
    if(isExists){
        return "User already Registered";
    }
    else{
        users.push(data);
        fs.writeFileSync(dbName,JSON.stringify(users));
        return "User Registered Successfully";
    }

}

module.exports = {addRecord};