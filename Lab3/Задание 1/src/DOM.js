export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        const element = document.createElement(tag);
        element.textContent = content;
        document.body.appendChild(element);
    }
}

export function generateTree(childrenCount, level) {
    function createElement(currentLevel) {
        const element = document.createElement('div');
        element.className = `item_${currentLevel}`;

        if (currentLevel < level) {
            for (let i = 0; i < childrenCount; i++) {
                element.appendChild(createElement(currentLevel + 1));
            }
        }

        return element;
    }

    return createElement(1);
}

export function replaceNodes() {
    const tree = generateTree(2, 3);

    const elements = tree.querySelectorAll('.item_2');

    elements.forEach(element => {
        const section = document.createElement('section');
        section.className = element.className;

        while (element.firstChild) {
            section.appendChild(element.firstChild);
        }

        element.replaceWith(section);
    });

    return tree;
}