const everyFunc = (arr, callback) => {
    for (let i = 0; i < arr.length; i++) {
        if (!callback(arr[i], i, arr)) {
            return false; 
        }
    }
    return true; 
};

const nums = [2, 4, 6];

console.log(everyFunc(nums, x => x % 2 === 0)); 
console.log(everyFunc(nums, x => x > 3));       