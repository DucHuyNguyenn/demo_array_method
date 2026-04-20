// SPLICE
const spliceFunc = (start, deleteCount, elements, numsArray) => {
    const result = [];
    const removed = [];

    // 1. copy phần trước start
    for (let i = 0; i < start; i++) {
        result.push(numsArray[i]);
    }

    // 2. lấy phần bị xoá
    for (let i = start; i < start + deleteCount; i++) {
        if (i < numsArray.length) {
            removed.push(numsArray[i]);
        }
    }

    // 3. thêm phần tử mới
    if (elements && elements.length) {
        for (let el of elements) {
            result.push(el);
        }
    }

    // 4. copy phần còn lại
    for (let i = start + deleteCount; i < numsArray.length; i++) {
        result.push(numsArray[i]);
    }

    return {
        newArray: result,
        removed: removed
    };
};