const findFunc = (arr, callback) => {
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            return arr[i];
        }
    }
    return undefined;
};
const nums = [1, 3, 5, 8];

const value = findFunc(nums, x => x % 2 === 0);

console.log(value); 