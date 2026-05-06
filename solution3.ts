type StringOrNumber = string | number;

const checkType=(value: StringOrNumber)=>{

    if(typeof value==='string'){
        return "String";
    } else{
         return "Number";
    }

}

const results1=checkType("Hello");

// const results2=checkType(42);

console.log(results1);

// console.log(results2);