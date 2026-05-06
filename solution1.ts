const filterEvenNumbers=(numbs)=>{
    const lengths=numbs.length;
    const myarray=[]; 
   for(let i=0;i<lengths;i++){
    if(numbs[i]%2==0){

        myarray.push(numbs[i]);

    }

    
   }

   return myarray;
}

const numbers =[1,2,3,4,5,6];

const result =filterEvenNumbers(numbers);

console.log(result);

