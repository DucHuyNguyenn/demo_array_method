const mapFunc = (arr, callback) => {
    const result = new Array(arr.length);

    for (let i = 0; i < arr.length; i++) {
        if (i in arr) { 
            result[i] = callback(arr[i], i, arr);
        }
    }

    return result;
};
const nums = [1, 2, 3];

const doubled = mapFunc(nums, (item) => item * 2);

console.log(doubled); 