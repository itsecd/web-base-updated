
export function appendToBody(tag, content, count) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement(tag);
    el.textContent = content;
    document.body.appendChild(el);
  }
}


export function generateTree(childrenCount, level) {
  const el = document.createElement('div');
  el.classList.add(`item_${level}`);

  if (level > 1) {
    for (let i = 0; i < childrenCount; i++) {
      el.appendChild(generateTree(childrenCount, level - 1));
    }
  }

  return el;
}

export function replaceNodes() {
  const root = generateTree(2, 3);

  const level2Nodes = root.querySelectorAll('.item_2');
  level2Nodes.forEach((node) => {
    const section = document.createElement('section');
    section.className = node.className;

    while (node.firstChild) {
      section.appendChild(node.firstChild);
    }

    node.replaceWith(section);
  });

  return root;
}
