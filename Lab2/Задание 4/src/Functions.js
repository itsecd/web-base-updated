export function higherThan(num) {
    return (item) => typeof item === 'number' && item > num;
}

export function hasSubstring(substr) {
    return (item) => typeof item === 'string' && item.includes(substr);
}

export function multiply(num) {
    return (otherNum) => num * otherNum;
}
