const foreachFunc = (numberArray) => {
 const checkArray =[];
    for(let i = 0 ;i < numberArray.length ;i++){
        checkArray[i] = numberArray[i]
    }
    return checkArray;
}

const arrayNumber = [1,2,1,3,13,3,342,341];
    console.log(foreachFunc(arrayNumber));
    