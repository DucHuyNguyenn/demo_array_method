const sortFunc = (arr) => {
    const newArr = [...arr]; // tránh sửa mảng gốc

    for (let i = 0; i < newArr.length - 1; i++) {
        for (let j = 0; j < newArr.length - i - 1; j++) {
            if (newArr[j] > newArr[j + 1]) {
                // đổi chỗ
                let temp = newArr[j];
                newArr[j] = newArr[j + 1];
                newArr[j + 1] = temp;
            }
        }
    }

    return newArr;
};
const array = [4,2,5,1,5,7,24,6,234,43,3]
console.log(sortFunc(array));
