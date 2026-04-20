const filterFunc = (arr, callback) => {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            result.push(arr[i]);
        }
    }

    return result;
};
const nums = [1, 2, 3, 4, 5];

const even = filterFunc(nums, (x) => x % 2 === 0);

console.log(even); 