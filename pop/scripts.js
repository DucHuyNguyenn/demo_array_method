const popFunc = (arr) => {
    if (arr.length === 0) return undefined;

    const lastElement = arr[arr.length - 1]; 
    arr.length = arr.length - 1;             

    return lastElement;
};
const array =[1,2,3,4,5,5]
console.log(popFunc(array));
console.log(array);

