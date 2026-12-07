export function personUpdate(data) {
    if (data.gender === 'female') {
        delete data.age;
        return data;
    }

    if (data.gender === 'male' && !Object.hasOwn(data, 'income')) {
        data.income = 100000;
        return data;
    }

    return data;
}

export function objectFieldsList(obj1, obj2, obj3) {
    const fields = [
        ...Object.keys(obj1),
        ...Object.keys(obj2),
        ...Object.keys(obj3),
    ];

    return [...new Set(fields)].sort();
}

export function objectClone(obj, count) {
    const result = [];

    for (let i = 0; i < count; i++) {
        const clone = structuredClone(obj);
        clone.id = i;
        result.push(clone);
    }

    return result;
}
