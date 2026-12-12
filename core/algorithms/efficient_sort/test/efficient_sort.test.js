const {
    quickSort,
    mergeSort,
    heapSort,
    redBlackTreeSort,
    heapBuild,
    siftDown,
    rbEmpty,
    rbInsert,
    rbToSequence,
    rbSnapshot
} = require("../src/efficient_sort");

const unorderedInput = [12, 11, 13, 5, 6, 7];
const unorderedOutput = [5, 6, 7, 11, 12, 13];
const duplicatesInput = [4, 10, 3, 5, 1, 4];
const duplicatesOutput = [1, 3, 4, 4, 5, 10];
const allEqualInput = [5, 5, 5];
const allEqualOutput = [5, 5, 5];
const ascendingInput = [1, 2, 3, 4, 5];
const ascendingOutput = [1, 2, 3, 4, 5];
const reverseInput = [9, 8, 7, 6, 5, 4];
const reverseOutput = [4, 5, 6, 7, 8, 9];
const oddSizeInput = [3, 1, 2];
const oddSizeOutput = [1, 2, 3];
const evenSizeInput = [4, 2, 1, 3];
const evenSizeOutput = [1, 2, 3, 4];
const negativesInput = [0, -5, 7, -2, 3];
const negativesOutput = [-5, -2, 0, 3, 7];
const twoDescendingInput = [2, 1];
const twoDescendingOutput = [1, 2];
const twoAscendingInput = [1, 2];
const twoAscendingOutput = [1, 2];
const twoEqualInput = [1, 1];
const twoEqualOutput = [1, 1];
const repeatedNegativesInput = [-1, 0, -1];
const repeatedNegativesOutput = [-1, -1, 0];
const singleInput = [1];
const singleOutput = [1];
const emptyInput = [];
const emptyOutput = [];
const absentInput = null;
const absentOutput = null;

const sortCases = [
    ["unordered sequence", unorderedInput, unorderedOutput],
    ["sequence with duplicates", duplicatesInput, duplicatesOutput],
    ["all equal", allEqualInput, allEqualOutput],
    ["ascending", ascendingInput, ascendingOutput],
    ["reverse-ordered sequence", reverseInput, reverseOutput],
    ["odd sized sequence", oddSizeInput, oddSizeOutput],
    ["even sized sequence", evenSizeInput, evenSizeOutput],
    ["sequence with negatives", negativesInput, negativesOutput],
    ["two elements descending", twoDescendingInput, twoDescendingOutput],
    ["two elements ascending", twoAscendingInput, twoAscendingOutput],
    ["two equal elements", twoEqualInput, twoEqualOutput],
    ["repeated negatives", repeatedNegativesInput, repeatedNegativesOutput],
    ["single element", singleInput, singleOutput],
    ["empty sequence", emptyInput, emptyOutput]
];

const inPlaceSorts = { quickSort, heapSort };
const copySorts = { mergeSort, redBlackTreeSort };
const allSorts = { ...inPlaceSorts, ...copySorts };

describe.each(Object.entries(allSorts))("%s", (subject, sort) => {
    test.each(sortCases)("sorts %s preserving length and frequencies", (caseName, input, expected) => {
        const copy = [...input];
        const actual = sort(copy);
        expect(actual).toEqual(expected);
        expect(actual).toHaveLength(input.length);
    });

    test("returns absent for absent input, distinct from empty, [0] and [-1]", () => {
        expect(sort(absentInput)).toBe(absentOutput);
        expect(sort([])).not.toBeNull();
        expect(sort([0])).toEqual([0]);
        expect(sort([-1])).toEqual([-1]);
    });
});

describe.each(Object.entries(inPlaceSorts))("%s ownership", (subject, sort) => {
    test.each(sortCases)("keeps identity of the input for %s", (caseName, input, expected) => {
        const copy = [...input];
        const actual = sort(copy);
        expect(actual).toBe(copy);
        expect(copy).toEqual(expected);
    });
});

describe.each(Object.entries(copySorts))("%s ownership", (subject, sort) => {
    test.each(sortCases)("preserves the input and returns another container for %s", (caseName, input, expected) => {
        const copy = [...input];
        const actual = sort(copy);
        expect(actual).not.toBe(copy);
        expect(copy).toEqual(input);
        expect(actual).toEqual(expected);
    });
});

const isMaxHeap = (arr, n) => {
    for (let child = 1; child < n; child += 1) {
        if (arr[Math.floor((child - 1) / 2)] < arr[child]) {
            return false;
        }
    }
    return true;
};

describe("heap", () => {
    const heapInputs = [
        ["odd size", [3, 1, 2, 7, 5]],
        ["even size with left-only child", [4, 2, 1, 3, 9, 8]],
        ["negatives and duplicates", [0, -5, 7, -2, 3, 3, -5]],
        ["reverse-ordered", reverseInput],
        ["single element", [1]]
    ];

    test.each(heapInputs)("heapBuild yields a max-heap for %s", (caseName, input) => {
        const arr = [...input];
        const actual = heapBuild(arr);
        expect(actual).not.toBeNull();
        expect(isMaxHeap(actual, actual.length)).toBe(true);
        expect([...actual].sort((a, b) => a - b)).toEqual([...input].sort((a, b) => a - b));
    });

    test.each(heapInputs)("extractions keep heap, sorted suffix and prefix <= suffix for %s", (caseName, input) => {
        const arr = heapBuild([...input]);
        expect(arr).not.toBeNull();
        const expected = [...input].sort((a, b) => a - b);
        for (let end = arr.length - 1; end > 0; end -= 1) {
            [arr[0], arr[end]] = [arr[end], arr[0]];
            siftDown(arr, end, 0);
            expect(isMaxHeap(arr, end)).toBe(true);
            const suffix = arr.slice(end);
            expect(suffix).toEqual(expected.slice(end));
            expect(Math.max(...arr.slice(0, end))).toBeLessThanOrEqual(suffix[0]);
        }
        expect(arr).toEqual(expected);
    });

    test("siftDown repairs a root displaced inside the bound", () => {
        const arr = [1, 9, 8, 7, 6, 5];
        expect(siftDown(arr, 6, 0)).toBe(arr);
        expect(isMaxHeap(arr, 6)).toBe(true);
        expect([...arr].sort((a, b) => a - b)).toEqual([1, 5, 6, 7, 8, 9]);
    });

    test("heapBuild keeps the empty and singleton identity", () => {
        const empty = [];
        expect(heapBuild(empty)).toBe(empty);
        expect(empty).toHaveLength(0);

        const single = [7];
        expect(heapBuild(single)).toBe(single);
        expect(single).toEqual([7]);
    });

    test.each([
        ["negative root", [3, 2, 1], 3, -1],
        ["root equal to n", [3, 2, 1], 2, 2],
        ["n beyond length", [3, 2, 1], 4, 0],
        ["negative n", [3, 2, 1], -1, 0],
        ["zero n", [3, 2, 1], 0, 0]
    ])("siftDown returns absent without mutation for %s", (caseName, input, n, root) => {
        const arr = [...input];
        expect(siftDown(arr, n, root)).toBeNull();
        expect(arr).toEqual(input);
    });

    test("heap helpers return absent for absent input", () => {
        expect(heapBuild(absentInput)).toBeNull();
        expect(siftDown(absentInput, 0, 0)).toBeNull();
    });
});

const checkNode = (node, lower, upper) => {
    if (node === null) {
        return { blackHeight: 1, total: 0, errors: [] };
    }
    const errors = [];
    if (!(node.key >= lower && node.key <= upper)) {
        errors.push(`BST order violated at key ${node.key}`);
    }
    if (!(node.count > 0)) {
        errors.push(`non-positive count at key ${node.key}`);
    }
    const left = checkNode(node.left, lower, node.key);
    const right = checkNode(node.right, node.key, upper);
    if (node.color === "RED") {
        for (const child of [node.left, node.right]) {
            if (child !== null && child.color === "RED") {
                errors.push(`red-red link at key ${node.key}`);
            }
        }
    }
    if (node.right !== null && node.right.color === "RED") {
        errors.push(`right-leaning red link at key ${node.key}`);
    }
    if (left.blackHeight !== right.blackHeight) {
        errors.push(`black height mismatch at key ${node.key}`);
    }
    return {
        blackHeight: left.blackHeight + (node.color === "BLACK" ? 1 : 0),
        total: left.total + right.total + node.count,
        errors: [...errors, ...left.errors, ...right.errors]
    };
};

const invariantErrors = (tree, inserted) => {
    const snapshot = rbSnapshot(tree);
    if (snapshot === null) {
        return ["snapshot is absent"];
    }
    const result = checkNode(snapshot, -Infinity, Infinity);
    const errors = [...result.errors];
    if (snapshot.color !== "BLACK") {
        errors.push("root is not black");
    }
    if (result.total !== inserted) {
        errors.push(`count sum ${result.total} differs from ${inserted} insertions`);
    }
    return errors;
};

describe("red-black tree", () => {
    const treeCases = [
        ["left rotation", [1, 2]],
        ["right rotation and colors", [3, 2, 1]],
        ["combined rotations", [3, 1, 2]],
        ["propagation", [1, 2, 3, 4, 5, 6, 7]],
        ["reverse propagation", [7, 6, 5, 4, 3, 2, 1]],
        ["counters", [2, 2, 1, 3, 2]]
    ];

    test.each(treeCases)("keeps invariants after every insertion: %s", (caseName, values) => {
        let tree = rbEmpty();
        expect(tree).not.toBeNull();
        values.forEach((value, index) => {
            tree = rbInsert(tree, value);
            expect(tree).not.toBeNull();
            expect(invariantErrors(tree, index + 1)).toEqual([]);
        });
        expect(rbToSequence(tree)).toEqual([...values].sort((a, b) => a - b));
    });

    test("empty tree yields an empty sequence", () => {
        expect(rbToSequence(rbEmpty())).toEqual([]);
    });

    test("duplicates share one node with its counter", () => {
        let tree = rbEmpty();
        [2, 2, 1, 3, 2].forEach((value) => {
            tree = rbInsert(tree, value);
        });
        const snapshot = rbSnapshot(tree);
        expect(snapshot).not.toBeNull();
        expect(snapshot.key).toBe(2);
        expect(snapshot.count).toBe(3);
    });

    test("the tree surface keeps absence distinct from an empty tree", () => {
        expect(rbInsert(absentInput, 5)).toBeNull();
        expect(rbToSequence(absentInput)).toBeNull();
        expect(rbSnapshot(absentInput)).toBeNull();

        const empty = rbEmpty();
        expect(empty).not.toBeNull();
        expect(rbSnapshot(empty)).toBeNull();
        expect(rbToSequence(empty)).toEqual([]);
    });

    test("a single insertion leaves a black leaf root with count one", () => {
        const tree = rbEmpty();
        expect(rbInsert(tree, 5)).toBe(tree);
        const snapshot = rbSnapshot(tree);
        expect(snapshot).not.toBeNull();
        expect(snapshot.key).toBe(5);
        expect(snapshot.count).toBe(1);
        expect(snapshot.color).toBe("BLACK");
        expect(snapshot.left).toBeNull();
        expect(snapshot.right).toBeNull();
        expect(rbToSequence(tree)).toEqual([5]);
    });
});
