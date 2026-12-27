export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        const element = document.createElement(tag);
        element.textContent = content;
        document.body.append(element);
    }
}

export function generateTree(childrenCount, level) {
    function createNode(currentLevel) {
        const element = document.createElement("div");
        element.classList.add(`item_${currentLevel}`);

        if (currentLevel < level) {
            for (let i = 0; i < childrenCount; i++) {
                element.append(createNode(currentLevel + 1));
            }
        }

        return element;
    }

    return createNode(1);
}

export function replaceNodes() {
    const tree = generateTree(2, 3);

    const nodes = tree.querySelectorAll(".item_2");

    nodes.forEach(node => {
        const section = document.createElement("section");

        for (const attribute of node.attributes) {
            section.setAttribute(attribute.name, attribute.value);
        }

        while (node.firstChild) {
            section.append(node.firstChild);
        }

        node.replaceWith(section);
    });

    return tree;
}
