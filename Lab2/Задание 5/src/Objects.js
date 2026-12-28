export function personUpdate(data) {
    if (data.gender === 'female') {
        delete data.age;
    }

    if (data.gender === 'male' && !Object.prototype.hasOwnProperty.call(data, 'income')) {
        data.income = 100000;
    }

    return data;
}

export function objectFieldsList(obj1, obj2, obj3) {
    const fields = new Set([
        ...Object.keys(obj1),
        ...Object.keys(obj2),
        ...Object.keys(obj3)
    ]);

    return Array.from(fields).sort();
}

export function objectClone(obj, count) {
    function deepClone(value) {
        if (value === null || typeof value !== 'object') {
            return value;
        }

        if (Array.isArray(value)) {
            return value.map(deepClone);
        }

        const copy = {};

        for (const key of Object.keys(value)) {
            copy[key] = deepClone(value[key]);
        }

        return copy;
    }

    const result = [];

    for (let i = 0; i < count; i++) {
        const clone = deepClone(obj);
        clone.id = i;
        result.push(clone);
    }

    return result;
}