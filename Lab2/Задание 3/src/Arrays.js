export function arraySorting(data) {
    const numbers = data.split(',').map(Number);
    numbers.sort((a, b) => a - b);

    return numbers.join(',');
}

export function arrayFiltering(data) {
    return data.filter((number) => number <= 100);
}

export function arrayPushing(array1, array2) {
    return array1.reduce((result, value, index) => {
        result.push(value, array2[index]);
        return result;
    }, []);
}
