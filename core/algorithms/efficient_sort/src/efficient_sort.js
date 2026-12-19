"use strict";

// Ordenamientos por comparación del módulo 08. El contrato, la propiedad de la
// salida y las cotas están en el README; aquí solo queda lo que el código no
// puede decir por sí mismo: `null` es la ausencia y `Array` es la
// representación plana elegida. `Array.prototype.sort` no se usa.

// Nodo propio del árbol rojo-negro. `count` es la multiplicidad de la clave y `color`
// el enlace que lo une a su padre.
class RedBlackNode {
    constructor(key) {
        this.key = key;
        this.count = 1;
        this.color = "RED";
        this.left = null;
        this.right = null;
    }
}

// Árbol del módulo; opaco fuera de este fichero.
class RedBlackTree {
    constructor() {
        this._root = null;
    }
}

// Intercambia dos posiciones del array.
function _swap(arr, i, j) {
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
}

// ===== Quick Sort: Hoare con pivote central =====

// Partición de Hoare. Devuelve una frontera `j` con `low <= j < high`, no la posición
// final del pivote.
function _partition(arr, low, high) {
    const pivot = arr[low + ((high - low) >> 1)];
    let i = low;
    let j = high;
    for (;;) {
        while (i < high && arr[i] < pivot) {
            i += 1;
        }
        while (j > low && arr[j] > pivot) {
            j -= 1;
        }
        if (i >= j) {
            return j;
        }
        _swap(arr, i, j);
        i += 1;
        j -= 1;
    }
}

// Recurre solo la partición menor e itera la mayor: pila `O(log n)`.
function _quickSort(arr, low, high) {
    while (low < high) {
        const p = _partition(arr, low, high);
        if (p - low < high - p - 1) {
            _quickSort(arr, low, p);
            low = p + 1;
        } else {
            _quickSort(arr, p + 1, high);
            high = p;
        }
    }
}

// Ordena in-place y devuelve la misma secuencia.
function quickSort(arr) {
    if (arr === null) {
        return null;
    }
    if (arr.length <= 1) {
        return arr;
    }
    _quickSort(arr, 0, arr.length - 1);
    return arr;
}

// ===== Merge Sort: división a la mitad y fusión estable =====

// Fusiona dos secuencias ordenadas; la izquierda gana en igualdad.
function _merge(left, right) {
    const result = [];
    let i = 0;
    let j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i]);
            i += 1;
        } else {
            result.push(right[j]);
            j += 1;
        }
    }
    while (i < left.length) {
        result.push(left[i]);
        i += 1;
    }
    while (j < right.length) {
        result.push(right[j]);
        j += 1;
    }
    return result;
}

// Reconstruye la secuencia por niveles; la copia base cubre los tamaños cero y uno.
function _mergeSortCopy(arr) {
    if (arr.length <= 1) {
        return arr.slice();
    }
    const mid = arr.length >> 1;
    return _merge(_mergeSortCopy(arr.slice(0, mid)), _mergeSortCopy(arr.slice(mid)));
}

// Devuelve una secuencia nueva y preserva la entrada, incluso para cero o un elemento.
function mergeSort(arr) {
    if (arr === null) {
        return null;
    }
    return _mergeSortCopy(arr);
}

// ===== Heap Sort: max-heap plano con sift_down iterativo =====

// Sift-down iterativo; requiere `0 <= root < n <= arr.length`.
function _siftDownImpl(arr, n, root) {
    const half = n >> 1;
    while (root < half) {
        let largest = root;
        const left = 2 * root + 1;
        if (arr[left] > arr[largest]) {
            largest = left;
        }
        if (left + 1 < n && arr[left + 1] > arr[largest]) {
            largest = left + 1;
        }
        if (largest === root) {
            return;
        }
        _swap(arr, root, largest);
        root = largest;
    }
}

// Max-heap plano. Ordena in-place y devuelve la misma secuencia.
function heapSort(arr) {
    if (arr === null) {
        return null;
    }
    if (arr.length <= 1) {
        return arr;
    }
    heapBuild(arr);
    for (let end = arr.length - 1; end > 0; end -= 1) {
        _swap(arr, 0, end);
        _siftDownImpl(arr, end, 0);
    }
    return arr;
}

// Construcción bottom-up en `O(n)` sobre la secuencia recibida; devuelve la misma
// secuencia para que la prueba pueda seguir verificando el heap tras cada extracción.
function heapBuild(arr) {
    if (arr === null) {
        return null;
    }
    const n = arr.length;
    for (let i = (n >> 1) - 1; i >= 0; i -= 1) {
        _siftDownImpl(arr, n, i);
    }
    return arr;
}

// Repara el subárbol con raíz `root` dentro del heap activo `[0, n)`. Requiere `0 <=
// root < n <= arr.length`. Una llamada inválida devuelve ausencia sin mutar la
// secuencia.
function siftDown(arr, n, root) {
    if (arr === null || n <= 0 || n > arr.length || root < 0 || root >= n) {
        return null;
    }
    _siftDownImpl(arr, n, root);
    return arr;
}

// ===== Red-Black Tree Sort: LLRB 2-3 con contador =====

// `null` es la hoja conceptual negra: `_isRed` es falso y no se leen campos.
function _isRed(node) {
    return node !== null && node.color === "RED";
}

// Rotación izquierda; transfiere el color del enlace y devuelve la nueva raíz del
// subárbol.
function _llrbRotateLeft(node) {
    const child = node.right;
    node.right = child.left;
    child.left = node;
    child.color = node.color;
    node.color = "RED";
    return child;
}

// Rotación derecha; transfiere el color del enlace y devuelve la nueva raíz del
// subárbol.
function _llrbRotateRight(node) {
    const child = node.left;
    node.left = child.right;
    child.right = node;
    child.color = node.color;
    node.color = "RED";
    return child;
}

// Cambia el color del nodo y de sus dos hijos rojos.
function _llrbFlipColors(node) {
    node.color = node.color === "RED" ? "BLACK" : "RED";
    node.left.color = node.left.color === "RED" ? "BLACK" : "RED";
    node.right.color = node.right.color === "RED" ? "BLACK" : "RED";
}

// Inserta reparando con las tres reglas en orden; puede devolver una raíz roja.
function _llrbInsert(node, value) {
    if (node === null) {
        return new RedBlackNode(value);
    }
    if (value < node.key) {
        node.left = _llrbInsert(node.left, value);
    } else if (value > node.key) {
        node.right = _llrbInsert(node.right, value);
    } else {
        node.count += 1;
    }
    if (_isRed(node.right) && !_isRed(node.left)) {
        node = _llrbRotateLeft(node);
    }
    if (_isRed(node.left) && _isRed(node.left.left)) {
        node = _llrbRotateRight(node);
    }
    if (_isRed(node.left) && _isRed(node.right)) {
        _llrbFlipColors(node);
    }
    return node;
}

// Pinta el nodo de negro; la raíz terminada siempre lo es.
function _blacken(node) {
    if (node !== null) {
        node.color = "BLACK";
    }
    return node;
}

// Emite in-order repitiendo cada clave según su contador.
function _inOrder(node, result) {
    if (node === null) {
        return;
    }
    _inOrder(node.left, result);
    for (let i = 0; i < node.count; i += 1) {
        result.push(node.key);
    }
    _inOrder(node.right, result);
}

// Inserta en un LLRB con contador, recorre in-order y devuelve una secuencia nueva.
function redBlackTreeSort(arr) {
    if (arr === null) {
        return null;
    }
    let root = null;
    for (const value of arr) {
        root = _blacken(_llrbInsert(root, value));
    }
    const result = [];
    _inOrder(root, result);
    return result;
}

// ===== Superficie de prueba del árbol =====

function rbEmpty() {
    return new RedBlackTree();
}

// Inserción completa: repara el camino recorrido y pinta la raíz de negro.
function rbInsert(tree, value) {
    if (tree === null) {
        return null;
    }
    tree._root = _blacken(_llrbInsert(tree._root, value));
    return tree;
}

// Emisión in-order; ausencia entra, ausencia sale.
function rbToSequence(tree) {
    if (tree === null) {
        return null;
    }
    const result = [];
    _inOrder(tree._root, result);
    return result;
}

// Copia la estructura y los colores para comprobar invariantes desde la prueba, sin
// exponer los nodos mutables. Un árbol vacío no tiene raíz, así que su instantánea es
// ausente.
function rbSnapshot(tree) {
    if (tree === null || tree._root === null) {
        return null;
    }

    function copy(node) {
        return {
            key: node.key,
            count: node.count,
            color: node.color,
            left: node.left === null ? null : copy(node.left),
            right: node.right === null ? null : copy(node.right)
        };
    }
    return copy(tree._root);
}

module.exports = {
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
};
