export function arraySorting(data) {
    const array = data.split(',').map(Number);

    array.sort((a, b) => a - b);

    return array.join(',');
}

export function arrayFiltering(data) {
    return data.filter(number => number <= 100);
}

export function arrayPushing(array1, array2) {
    const result = [];

    for (let i = 0; i < 5; i++) {
        result.push(array1[i]);
        result.push(array2[i]);
    }

    return result;
}