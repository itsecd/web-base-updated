export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        const element = document.createElement(tag);
        element.textContent = content;
        document.body.append(element);
    }
}

export function generateTree(childrenCount, level) {
    function createBranch(currentLevel) {
        const element = document.createElement('div');
        element.className = `item_${currentLevel}`;

        if (currentLevel < level) {
            for (let i = 0; i < childrenCount; i++) {
                element.append(createBranch(currentLevel + 1));
            }
        }

        return element;
    }

    return createBranch(1);
}

export function replaceNodes() {
    const tree = generateTree(2, 3);
    const nodes = tree.querySelectorAll('.item_2');

    for (const node of nodes) {
        const section = document.createElement('section');
        section.className = node.className;

        while (node.firstChild) {
            section.append(node.firstChild);
        }

        node.replaceWith(section);
    }

    return tree;
}
