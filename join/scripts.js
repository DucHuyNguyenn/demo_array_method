const joinFunc = (arr, separator = ",") => {
    let result = "";

    for (let i = 0; i < arr.length; i++) {
        let value = arr[i];
        if (value === null || value === undefined) {
            valu = "";
        }
        result += value;

        if (i < arr.length - 1) {
            result += separator;
        }
    }
    return result;
};