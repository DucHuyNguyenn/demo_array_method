// SLICE
const numsArray = [1,4,2,5,76,2,3]

const sliceFunc = (numsArray,start,end) =>{
    const subArray = [];
    let k =  0;
        for(let i = start ; i < end ;i++){
                subArray[k++] = numsArray[i];
        }
return subArray;
}

sliceFunc(numsArray,2,4);
console.log(subArray);
 


