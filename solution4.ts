// Sample Input:


const getProperty=<T extends { key:string }>(userobj:user,key:string)=>{
    return userobj[key];
}


const user = { id: 1, name: "John Doe", age: 21 };
const result=getProperty(user, "name");
console.log(result);