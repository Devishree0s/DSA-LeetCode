var findDuplicate = function(paths) {
    const map = new Map();

    for (const path of paths) {
        const parts = path.split(' ');
        const dir = parts[0];

        for (let i = 1; i < parts.length; i++) {
            const file = parts[i];
            const start = file.indexOf('(');
            const name = file.substring(0, start);
            const content = file.substring(start + 1, file.length - 1);

            if (!map.has(content)) {
                map.set(content, []);
            }

            map.get(content).push(dir + '/' + name);
        }
    }

    return [...map.values()].filter(group => group.length > 1);
};