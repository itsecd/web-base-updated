export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        const element = document.createElement(tag);
        element.textContent = content;
        document.body.appendChild(element);
    }
}

export function generateTree(childrenCount, level) {
    function buildNode(currentLevel) {
        const div = document.createElement('div');
        div.classList.add(`item_${currentLevel}`);

        if (currentLevel < level) {
            for (let i = 0; i < childrenCount; i++) {
                div.appendChild(buildNode(currentLevel + 1));
            }
        }

        return div;
    }

    return buildNode(1);
}

export function replaceNodes() {
    const tree = generateTree(2, 3);
    const level2Nodes = tree.querySelectorAll('.item_2');

    level2Nodes.forEach((oldNode) => {
        const section = document.createElement('section');
        section.className = oldNode.className;

        while (oldNode.firstChild) {
            section.appendChild(oldNode.firstChild);
        }

        oldNode.replaceWith(section);
    });

    return tree;
}
