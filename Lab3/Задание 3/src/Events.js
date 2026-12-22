
export function createButton() {
  const btn = document.createElement('button');
  btn.textContent = 'Удали меня';

  btn.addEventListener('click', () => {
    btn.remove();
  });

  document.body.appendChild(btn);
}


export function createArrList(arr) {
  const ul = document.createElement('ul');

  arr.forEach((text) => {
    const li = document.createElement('li');
    li.textContent = text;

    li.addEventListener('mouseover', () => {
      li.setAttribute('title', li.textContent);
    });

    ul.appendChild(li);
  });

  document.body.appendChild(ul);
}


export function createLink() {
  const a = document.createElement('a');
  a.href = 'https://tensor.ru/';
  a.textContent = 'tensor';

  let clicked = false;

  a.addEventListener('click', (event) => {
    if (!clicked) {
      event.preventDefault();
      a.textContent += ` ${a.href}`;
      clicked = true;
    }
  });

  document.body.appendChild(a);
}


export function createList() {
  const ul = document.createElement('ul');
  const li = document.createElement('li');
  li.textContent = 'Пункт';

  li.addEventListener('click', () => {
    li.textContent += '!';
  });

  ul.appendChild(li);

  const btn = document.createElement('button');
  btn.textContent = 'Добавить пункт';

  btn.addEventListener('click', () => {
    const newLi = document.createElement('li');
    newLi.textContent = 'Пункт';

    newLi.addEventListener('click', () => {
      newLi.textContent += '!';
    });

    ul.appendChild(newLi);
  });

  document.body.appendChild(ul);
  document.body.appendChild(btn);
}
