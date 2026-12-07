export function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';

    button.addEventListener('click', () => {
        button.remove();
    });

    document.body.append(button);
}

export function createArrList(arr) {
    const list = document.createElement('ul');

    arr.forEach((text) => {
        const item = document.createElement('li');
        item.textContent = text;

        item.addEventListener('mouseover', () => {
            item.title = item.textContent;
        });

        list.append(item);
    });

    document.body.append(list);
}

export function createLink() {
    const link = document.createElement('a');
    link.href = 'https://tensor.ru/';
    link.textContent = 'tensor';

    let firstClick = true;

    link.addEventListener('click', (event) => {
        if (firstClick) {
            event.preventDefault();
            link.textContent += ` ${link.href}`;
            firstClick = false;
        }
    });

    document.body.append(link);
}

export function createList() {
    const list = document.createElement('ul');
    const button = document.createElement('button');
    const firstItem = document.createElement('li');

    firstItem.textContent = 'Пункт';
    button.textContent = 'Добавить пункт';

    const addExclamation = (item) => {
        item.addEventListener('click', () => {
            item.textContent += '!';
        });
    };

    addExclamation(firstItem);
    list.append(firstItem);

    button.addEventListener('click', () => {
        const item = document.createElement('li');
        item.textContent = 'Пункт';
        addExclamation(item);
        list.append(item);
    });

    document.body.append(list);
    document.body.append(button);
}
