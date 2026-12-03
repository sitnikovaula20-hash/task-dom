export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        const el = document.createElement(tag);
        el.textContent = content;
        document.body.appendChild(el);
    }
}

export function generateTree(childrenCount, level, currentLevel = 1) {
    const div = document.createElement('div');
    div.className = `item_${currentLevel}`;

    if (currentLevel < level) {
        for (let i = 0; i < childrenCount; i++) {
            div.appendChild(
                generateTree(childrenCount, level, currentLevel + 1),
            );
        }
    }

    return div;
}

export function replaceNodes() {
    const tree = generateTree(2, 3);

    // Находим все section, которые мы только что создали
    const sections = Array.from(tree.querySelectorAll('.item_2'));

    for (const section of sections) {
        const newSection = document.createElement('section');
        newSection.className = section.className;

        while (section.firstChild) {
            newSection.appendChild(section.firstChild);
        }

        if (section.parentNode) {
            section.parentNode.replaceChild(newSection, section);
        }
    }

    return tree;
}
