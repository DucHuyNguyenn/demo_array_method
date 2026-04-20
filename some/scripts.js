const someFunc = (arr, callback) => {
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            return true; 
        }
    }
    return false;
};const nums = [1, 3, 5, 8];

const hasEven = someFunc(nums, x => x % 2 === 0);

console.log(hasEven); 