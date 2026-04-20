const findIndexFunc = (arr, callback) => {
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            return i;
        }
    }
    return -1;
};
const nums = [1, 3, 5, 8];

const index = findIndexFunc(nums, x => x % 2 === 0);

console.log(index); 