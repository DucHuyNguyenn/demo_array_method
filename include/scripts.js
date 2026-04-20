const includesFunc = (arr, value) => {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            return true;
        }
    }
    return false;
};
const nums = [1, 2, 3, 4];

console.log(includesFunc(nums, 3)); 
console.log(includesFunc(nums, 10)); 