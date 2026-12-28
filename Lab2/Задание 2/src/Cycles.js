export function rangeSum(start, end) {
    let sum = 0;

    for (let i = start; i <= end; i++) {
        if (i % 2 === 0) {
            sum += i;
        }
    }

    return sum;
}

export function iterationCount(a) {
    let count = 0;

    while (a > 0.1) {
        a = a / 2;
        count++;
    }

    return count;
}

export function symbolsReplace(message) {
    const symbols = message.split('');
    let i = 0;

    do {
        if (i < symbols.length && (i + 1) % 3 === 0) {
            symbols[i] = '_';
        }

        i++;
    } while (i < symbols.length);

    return symbols.join('');
}