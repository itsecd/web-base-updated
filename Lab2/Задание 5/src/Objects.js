export function personUpdate(data) {
    if (data.gender === 'female') {
        delete data.age;
    } else if (data.gender === 'male' && !('income' in data)) {
        data.income = 100000;
    }

    return data;
}

export function objectFieldsList(obj1, obj2, obj3) {
    const keys = new Set([
        ...Object.keys(obj1),
        ...Object.keys(obj2),
        ...Object.keys(obj3),
    ]);

    return [...keys].sort();
}

export function objectClone(obj, count) {
    const result = [];

    for (let i = 0; i < count; i++) {
        result.push({
            ...JSON.parse(JSON.stringify(obj)),
            id: i,
        });
    }

    return result;
}
