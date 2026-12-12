"use strict";

/**
 * Ordenamientos por comparación del módulo 08.
 *
 * Contrato: una entrada ausente (`null`) devuelve ausencia; una entrada vacía devuelve una
 * secuencia vacía presente. Sin excepciones para validar las entradas.
 *
 * Propiedad de la salida:
 * - `quickSort` y `heapSort` ordenan in-place y devuelven la misma secuencia recibida, incluso
 *   para cero o un elemento.
 * - `mergeSort` y `redBlackTreeSort` devuelven una secuencia nueva sin modificar la entrada,
 *   incluso para cero o un elemento.
 *
 * Costes: quick es Hoare con pivote central, `O(n log n)` en promedio y `O(n^2)` en el peor caso,
 * con pila `O(log n)` porque solo recurre la partición menor; merge es `O(n log n)` en todos los
 * casos, estable y con buffer auxiliar `O(n)`; heap es `O(n log n)` con `O(1)` auxiliar sobre el
 * array mutable y construcción bottom-up `O(n)`; el árbol rojo-negro LLRB 2-3 construye en
 * `O(n log(d + 1))` y emite en `Θ(n)` repitiendo el contador de cada clave.
 *
 * Los enteros del array son el dominio. Las cotas suponen comparaciones y escrituras de coste
 * constante, que `Array` de JavaScript no garantiza formalmente: se documenta el acceso indexado
 * como la representación plana elegida. `Array.prototype.sort` no se usa en ningún algoritmo.
 */

/**
 * Nodo propio del árbol rojo-negro. `count` es la multiplicidad de la clave y `color` el enlace
 * que lo une a su padre.
 */
class RedBlackNode {
    /**
     * @param {number} key
     */
    constructor(key) {
        this.key = key;
        this.count = 1;
        this.color = "RED";
        this.left = null;
        this.right = null;
    }
}

/** Árbol del módulo; opaco fuera de este fichero. */
class RedBlackTree {
    constructor() {
        this._root = null;
    }
}

/**
 * Intercambia dos posiciones del array.
 * @param {number[]} arr
 * @param {number} i
 * @param {number} j
 */
function _swap(arr, i, j) {
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
}

// ===== Quick Sort: Hoare con pivote central =====

/**
 * Partición de Hoare. Devuelve una frontera `j` con `low <= j < high`, no la posición final del
 * pivote.
 * @param {number[]} arr
 * @param {number} low
 * @param {number} high
 * @returns {number}
 */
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

/**
 * Recurre solo la partición menor e itera la mayor: pila `O(log n)`.
 * @param {number[]} arr
 * @param {number} low
 * @param {number} high
 */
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

/**
 * Ordena in-place y devuelve la misma secuencia.
 * @param {number[] | null} arr
 * @returns {number[] | null}
 */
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

/**
 * Fusiona dos secuencias ordenadas; la izquierda gana en igualdad.
 * @param {number[]} left
 * @param {number[]} right
 * @returns {number[]}
 */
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

/**
 * Reconstruye la secuencia por niveles; la copia base cubre los tamaños cero y uno.
 * @param {number[]} arr
 * @returns {number[]}
 */
function _mergeSortCopy(arr) {
    if (arr.length <= 1) {
        return arr.slice();
    }
    const mid = arr.length >> 1;
    return _merge(_mergeSortCopy(arr.slice(0, mid)), _mergeSortCopy(arr.slice(mid)));
}

/**
 * Devuelve una secuencia nueva y preserva la entrada, incluso para cero o un elemento.
 * @param {number[] | null} arr
 * @returns {number[] | null}
 */
function mergeSort(arr) {
    if (arr === null) {
        return null;
    }
    return _mergeSortCopy(arr);
}

// ===== Heap Sort: max-heap plano con sift_down iterativo =====

/**
 * Sift-down iterativo; requiere `0 <= root < n <= arr.length`.
 * @param {number[]} arr
 * @param {number} n
 * @param {number} root
 */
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

/**
 * Max-heap plano. Ordena in-place y devuelve la misma secuencia.
 * @param {number[] | null} arr
 * @returns {number[] | null}
 */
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

/**
 * Construcción bottom-up en `O(n)` sobre la secuencia recibida; devuelve la misma secuencia para
 * que la prueba pueda seguir verificando el heap tras cada extracción.
 * @param {number[] | null} arr
 * @returns {number[] | null}
 */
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

/**
 * Repara el subárbol con raíz `root` dentro del heap activo `[0, n)`.
 *
 * <p>Requiere `0 <= root < n <= arr.length`. Una llamada inválida devuelve ausencia sin mutar la
 * secuencia.
 * @param {number[] | null} arr
 * @param {number} n
 * @param {number} root
 * @returns {number[] | null}
 */
function siftDown(arr, n, root) {
    if (arr === null || n <= 0 || n > arr.length || root < 0 || root >= n) {
        return null;
    }
    _siftDownImpl(arr, n, root);
    return arr;
}

// ===== Red-Black Tree Sort: LLRB 2-3 con contador =====

/**
 * `null` es la hoja conceptual negra: `_isRed` es falso y no se leen campos.
 * @param {RedBlackNode | null} node
 * @returns {boolean}
 */
function _isRed(node) {
    return node !== null && node.color === "RED";
}

/**
 * Rotación izquierda; transfiere el color del enlace y devuelve la nueva raíz del subárbol.
 * @param {RedBlackNode} node
 * @returns {RedBlackNode}
 */
function _llrbRotateLeft(node) {
    const child = node.right;
    node.right = child.left;
    child.left = node;
    child.color = node.color;
    node.color = "RED";
    return child;
}

/**
 * Rotación derecha; transfiere el color del enlace y devuelve la nueva raíz del subárbol.
 * @param {RedBlackNode} node
 * @returns {RedBlackNode}
 */
function _llrbRotateRight(node) {
    const child = node.left;
    node.left = child.right;
    child.right = node;
    child.color = node.color;
    node.color = "RED";
    return child;
}

/**
 * Cambia el color del nodo y de sus dos hijos rojos.
 * @param {RedBlackNode} node
 */
function _llrbFlipColors(node) {
    node.color = node.color === "RED" ? "BLACK" : "RED";
    node.left.color = node.left.color === "RED" ? "BLACK" : "RED";
    node.right.color = node.right.color === "RED" ? "BLACK" : "RED";
}

/**
 * Inserta reparando con las tres reglas en orden; puede devolver una raíz roja.
 * @param {RedBlackNode | null} node
 * @param {number} value
 * @returns {RedBlackNode}
 */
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

/**
 * Pinta el nodo de negro; la raíz terminada siempre lo es.
 * @param {RedBlackNode | null} node
 * @returns {RedBlackNode | null}
 */
function _blacken(node) {
    if (node !== null) {
        node.color = "BLACK";
    }
    return node;
}

/**
 * Emite in-order repitiendo cada clave según su contador.
 * @param {RedBlackNode | null} node
 * @param {number[]} result
 */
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

/**
 * Inserta en un LLRB con contador, recorre in-order y devuelve una secuencia nueva.
 * @param {number[] | null} arr
 * @returns {number[] | null}
 */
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

/**
 * @returns {RedBlackTree} Un árbol vacío.
 */
function rbEmpty() {
    return new RedBlackTree();
}

/**
 * Inserción completa: repara el camino recorrido y pinta la raíz de negro.
 * @param {RedBlackTree | null} tree
 * @param {number} value
 * @returns {RedBlackTree | null}
 */
function rbInsert(tree, value) {
    if (tree === null) {
        return null;
    }
    tree._root = _blacken(_llrbInsert(tree._root, value));
    return tree;
}

/**
 * Emisión in-order; ausencia entra, ausencia sale.
 * @param {RedBlackTree | null} tree
 * @returns {number[] | null}
 */
function rbToSequence(tree) {
    if (tree === null) {
        return null;
    }
    const result = [];
    _inOrder(tree._root, result);
    return result;
}

/**
 * @typedef {object} RedBlackSnapshot
 * @property {number} key
 * @property {number} count
 * @property {"RED" | "BLACK"} color
 * @property {RedBlackSnapshot | null} left
 * @property {RedBlackSnapshot | null} right
 */

/**
 * Copia la estructura y los colores para comprobar invariantes desde la prueba, sin exponer los
 * nodos mutables. Un árbol vacío no tiene raíz, así que su instantánea es ausente.
 * @param {RedBlackTree | null} tree
 * @returns {RedBlackSnapshot | null}
 */
function rbSnapshot(tree) {
    if (tree === null || tree._root === null) {
        return null;
    }
    /**
     * @param {RedBlackNode} node
     * @returns {RedBlackSnapshot}
     */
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
