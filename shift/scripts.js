const shiftFunc = (arr) => {
    if (arr.length === 0) return undefined;
    const firstElement = arr[0]; 
    for (let i = 1; i < arr.length; i++) {
        arr[i - 1] = arr[i];
    }
    arr.length = arr.length - 1;
    return firstElement;
};
const array = [1,2,3,4,5,6,7,6,6]
console.log((shiftFunc(array)));
console.log(array);

