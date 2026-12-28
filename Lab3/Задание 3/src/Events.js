export function createButton() {
    const button = document.createElement('button');

    button.textContent = 'Удали меня';

    button.addEventListener('click', function () {
        button.remove();
    });

    document.body.appendChild(button);
}

export function createArrList(arr) {
    const ul = document.createElement('ul');

    arr.forEach(function (item) {
        const li = document.createElement('li');

        li.textContent = item;

        li.addEventListener('mouseover', function () {
            li.setAttribute('title', li.textContent);
        });

        ul.appendChild(li);
    });

    document.body.appendChild(ul);
}

export function createLink() {
    const link = document.createElement('a');

    link.href = 'https://tensor.ru/';
    link.textContent = 'tensor';

    link.addEventListener('click', function (event) {
        if (link.textContent === 'tensor') {
            event.preventDefault();
            link.textContent += ' ' + link.href;
        }
    });

    document.body.appendChild(link);
}

export function createList() {
    const ul = document.createElement('ul');
    const button = document.createElement('button');

    function addItem() {
        const li = document.createElement('li');

        li.textContent = 'Пункт';

        li.addEventListener('click', function () {
            li.textContent += '!';
        });

        ul.appendChild(li);
    }

    addItem();

    button.textContent = 'Добавить пункт';

    button.addEventListener('click', function () {
        addItem();
    });

    document.body.appendChild(ul);
    document.body.appendChild(button);
}
