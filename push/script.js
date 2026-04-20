const pushFunc = (numsArray,newElement) =>{
    numsArray[numsArray.length] = newElement
        return numsArray;
}

 const nums = [2,4,5,432,4,3]
console.log(pushFunc(nums,3));
