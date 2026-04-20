const unshiftFunc = (arr, ...elements) => {
    const count = elements.length;
    for (let i = arr.length - 1; i >= 0; i--) {
        arr[i + count] = arr[i];
    }
    for (let i = 0; i < count; i++) {
        arr[i] = elements[i];
    }
    return arr.length;
};
const array = [3, 4, 5];

unshiftFunc(array, 1, 2);

console.log(array); 