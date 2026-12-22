export function arraySorting(data) {
    const arr = data.split(',').map(Number).sort((a, b) => a - b);
    return arr.join(',');
}

export function arrayFiltering(data) {
    return data.filter(el => el <= 100);
}

export function arrayPushing(array1, array2) {
    const result = [];
    for (let i = 0; i < array1.length; i++) {
        result.push(array1[i]);
        result.push(array2[i]);
    }
    return result;
}
