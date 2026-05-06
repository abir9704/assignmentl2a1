
const reverseString=(str)=>{
 const lengthss=str.length;
 let newarr="";

 for(let i=lengthss-1;i>=0;i--){
    newarr = newarr+str[i];
 }

 return newarr;
}


const string1="typescript";

const result1= reverseString(string1);
console.log(result1);