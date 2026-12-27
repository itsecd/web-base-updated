export function higherThan(num) {
    return function (number) {
        return number > num;
    };
}


export function hasSubstring(substr) {
    return function (str) {
        return str.includes(substr);
    };
}


export function multiply(num) {
    return function (number) {
        return num * number;
    };
}
