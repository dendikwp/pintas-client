export const sortData = (data, { key, direction }) => {
    if (!key) return data;

    const sortedData = [...data].sort((a, b) => {
        if (a[key] < b[key]) return direction === 'ascending' ? -1 : 1;
        if (a[key] > b[key]) return direction === 'ascending' ? 1 : -1;
        return 0;
    });

    return sortedData;
};
