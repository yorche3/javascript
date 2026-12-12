# Efficient Sort — JavaScript

Implementación de la especificación [08_Efficient_Sort](https://yorche3.github.io/programming_languages/core/algorithms/08_Efficient_Sort/) en **JavaScript**, con un enfoque manual y minimalista, ejecutada con **Node.js**, **npm** y **Jest**.

**ES:** Cuatro algoritmos de ordenamiento por comparación construidos a mano sobre secuencias de enteros (`number[]`), incluidos negativos, cero y duplicados: **Quick Sort** (Hoare con pivote central), **Merge Sort** (top-down), **Heap Sort** (max-heap plano) y **Red-Black Tree Sort** (LLRB 2-3 con contador de duplicados sobre `RedBlackNode` y `RedBlackTree` propios). El módulo expone además la superficie mínima de paso e inspección que permite verificar las invariantes desde `test/`.

**EN:** Four comparison sorting algorithms built by hand over integer sequences (`number[]`), including negatives, zero, and duplicates: **Quick Sort** (Hoare with middle pivot), **Merge Sort** (top-down), **Heap Sort** (flat max-heap), and **Red-Black Tree Sort** (2-3 LLRB with duplicate counts on custom `RedBlackNode` and `RedBlackTree`). The module also exposes the minimal step and inspection surface that lets `test/` verify the invariants.

---

## 📂 Archivos y estructura / Files & Structure

| Archivo / Directory | Propósito / Purpose |
|---|---|
| [`package.json`](package.json) | Manifiesto npm — nombre `efficient_sort`, `main: src/efficient_sort.js`, script `test: jest` y `jest` como dependencia de desarrollo. / npm manifest — `efficient_sort` name, `main: src/efficient_sort.js`, `test: jest` script, and `jest` as a dev dependency. |
| [`package-lock.json`](package-lock.json) | Árbol de dependencias resuelto por npm. / npm resolved dependency tree. |
| [`jest.config.js`](jest.config.js) | Configuración de Jest — `testEnvironment: "node"` y `testMatch: ["**/test/**/*.test.js"]`. / Jest config — `testEnvironment: "node"` and `testMatch: ["**/test/**/*.test.js"]`. |
| [`src/efficient_sort.js`](src/efficient_sort.js) | Código fuente — los cuatro ordenamientos, `RedBlackNode`, `RedBlackTree` y la superficie de paso e inspección. / Source code — the four sorts, `RedBlackNode`, `RedBlackTree`, and the step/inspection surface. |
| [`test/efficient_sort.test.js`](test/efficient_sort.test.js) | Suite Jest — 144 pruebas agrupadas por algoritmo, propiedad, heap y árbol. / Jest suite — 144 tests grouped by algorithm, ownership, heap, and tree. |
| [`.gitignore`](.gitignore) | Ignora `node_modules/` y `coverage/`. / Ignores `node_modules/` and `coverage/`. |

**Estructura de directorios / Directory structure:**

```text
efficient_sort/
├── package.json
├── package-lock.json
├── jest.config.js
├── .gitignore
├── src/
│   └── efficient_sort.js
├── test/
│   └── efficient_sort.test.js
└── node_modules/                    # Generado por npm install (no versionado / not versioned)
```

> **Nota de desviación / Deviation note:**
> **ES:** La especificación propone `src/efficient_sort.ext`, `test/efficient_sort_test.ext` y `test/run_tests.ext`. El layout real usa la convención de JavaScript observada en [`data_structures_basics`](../data_structures_basics/README.md): un único módulo CommonJS `src/efficient_sort.js`, la suite `test/efficient_sort.test.js` y **sin** `run_tests` manual, porque `npm test` arranca Jest y este descubre y ejecuta todo `test/**/*.test.js` según [`jest.config.js`](jest.config.js). Los cuatro algoritmos conviven en un solo archivo porque comparten helpers privados (`_swap`, `_siftDownImpl`, `_blacken`) y un único contrato de ausencia y propiedad.
> **EN:** The specification suggests `src/efficient_sort.ext`, `test/efficient_sort_test.ext`, and `test/run_tests.ext`. The real layout follows the JavaScript convention observed in [`data_structures_basics`](../data_structures_basics/README.md): a single CommonJS module `src/efficient_sort.js`, the `test/efficient_sort.test.js` suite, and **no** manual `run_tests`, because `npm test` starts Jest, which discovers and runs every `test/**/*.test.js` per [`jest.config.js`](jest.config.js). All four algorithms live in one file because they share private helpers (`_swap`, `_siftDownImpl`, `_blacken`) and a single absence/ownership contract.

---

## 🛠️ Enfoque y construcción / Approach & Build

**ES:** Proyecto CommonJS (`"type": "commonjs"`) creado sobre la plantilla de scaffold de JavaScript del monorepo: [`jest.config.js`](jest.config.js) es idéntico a `scripts/data/scaffold_templates/javascript.jest.config.js` y [`.gitignore`](.gitignore) parte de `scaffold_templates/javascript.gitignore` añadiendo `coverage/` (verificado con `diff`). No hay paso de compilación: Node.js ejecuta el fuente directamente y la verificación estática se limita a `node --check`. La instalación de dependencias fue `npm install`.

**EN:** CommonJS project (`"type": "commonjs"`) built on the monorepo JavaScript scaffold template: [`jest.config.js`](jest.config.js) is identical to `scripts/data/scaffold_templates/javascript.jest.config.js`, and [`.gitignore`](.gitignore) starts from `scaffold_templates/javascript.gitignore` and adds `coverage/` (verified with `diff`). There is no build step: Node.js runs the source directly and static verification is limited to `node --check`. Dependencies were installed with `npm install`.

---

## 📄 Configuración clave / Key Configuration

### `package.json`

```json
{
  "name": "efficient_sort",
  "version": "1.0.0",
  "description": "",
  "main": "src/efficient_sort.js",
  "scripts": {
    "test": "jest"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "devDependencies": {
    "jest": "^30.0.5"
  }
}
```

### `jest.config.js`

```javascript
module.exports = {
    testEnvironment: "node",
    testMatch: ["**/test/**/*.test.js"]
};
```

**ES:** `main` apunta al módulo que exporta la API pública; `"type": "commonjs"` habilita `require`/`module.exports` sin banderas experimentales. `testMatch` restringe el descubrimiento a `test/**/*.test.js`, así que cualquier archivo nuevo bajo `test/` con ese sufijo entra en la suite sin tocar configuración.

**EN:** `main` points at the module exporting the public API; `"type": "commonjs"` enables `require`/`module.exports` without experimental flags. `testMatch` restricts discovery to `test/**/*.test.js`, so any new file under `test/` with that suffix joins the suite without configuration changes.

---

## 🚀 Compilación y ejecución / Build & Run

### Verificación estática / Static verification

```bash
node --version
node -e 'require("./src/efficient_sort"); console.log("module loads")'
node --check src/efficient_sort.js
node --check test/efficient_sort.test.js
```

**Salida real / Actual output:**

```text
v22.22.1
module loads
src: syntax OK
test: syntax OK
```

**ES:** No hay errores ni warnings pendientes. El repositorio de JavaScript no declara linter ni `tsconfig` en este módulo: la comprobación disponible es el análisis de sintaxis de Node.js, que procesó fuente y suite sin mensajes. `jest` local es la versión `30.5.2`.

**EN:** No errors or pending warnings. The JavaScript repository declares no linter or `tsconfig` in this module: the available check is Node.js syntax analysis, which processed both source and suite without messages. Local `jest` is version `30.5.2`.

### Pruebas / Tests

```bash
npm test
```

**Salida real / Actual output:**

```text
> efficient_sort@1.0.0 test
> jest

PASS test/efficient_sort.test.js
  quickSort
    ✓ sorts unordered sequence preserving length and frequencies
    ✓ sorts sequence with duplicates preserving length and frequencies
    ...
    ✓ the tree surface keeps absence distinct from an empty tree
    ✓ a single insertion leaves a black leaf root with count one

Test Suites: 1 passed, 1 total
Tests:       144 passed, 144 total
Snapshots:   0 total
Time:        0.174 s, estimated 1 s
Ran all test suites.
```

**ES:** Se copian la cabecera y las líneas finales; el `...` marca únicamente líneas intermedias omitidas, no una edición del texto. El detalle completo de la ejecución, con las 144 pruebas una por una, está en el acta de evidencia `docs/evidence/algorithms/efficient_sort/javascript.md` del monorepo.

**EN:** The header and final lines are copied; `...` marks omitted middle lines only, not edited text. The full run, with all 144 tests listed one by one, is in the monorepo evidence record `docs/evidence/algorithms/efficient_sort/javascript.md`.

**ES:** El script canónico del sprint (`scripts/data/typescript_test.sh`, ejecutado desde este directorio) arranca el mismo Jest con `--runInBand --json` y terminó con código de salida `0` y `Tests: 144 passed, 144 total`; además escribe el informe JSON en un archivo temporal bajo `/tmp`.

**EN:** The sprint's canonical script (`scripts/data/typescript_test.sh`, run from this directory) starts the same Jest with `--runInBand --json` and exited with code `0` and `Tests: 144 passed, 144 total`; it also writes the JSON report to a temporary file under `/tmp`.

---

## 🧠 Algoritmos y operaciones / Algorithms & Operations

| Operación / Operation | Entrada → salida / Input → output | Complejidad / Complexity | Notas / Notes |
|---|---|---|---|
| `quickSort(arr)` | `number[] \| null → number[] \| null` | $O(n \log n)$ prom. / avg, $O(n^2)$ peor / worst; aux $O(\log n)$ pila / stack | In-place: devuelve la **misma** secuencia (también `[]` y `[1]`); `null` si la entrada es ausente. Hoare, pivote central, recurre solo la partición menor / In-place: returns the **same** sequence (also `[]` and `[1]`); `null` for absent input. Hoare, middle pivot, recurses on the smaller partition only. |
| `mergeSort(arr)` | `number[] \| null → number[] \| null` | $O(n \log n)$ en todos los casos / all cases; aux $O(n)$ por nivel / per level | Nueva secuencia: nunca muta la entrada (tampoco `[]`/`[1]`); estable (`<=` prefiere la izquierda). Asignación acumulada $O(n \log n)$ por los `slice` de cada nivel / New sequence: never mutates input (nor `[]`/`[1]`); stable (`<=` prefers the left). Cumulative allocation $O(n \log n)$ due to per-level `slice`. |
| `heapSort(arr)` | `number[] \| null → number[] \| null` | $O(n \log n)$ peor / worst; aux $O(1)$ | In-place sobre `number[]` mutable; construcción bottom-up $O(n)$ y `sift_down` iterativo / In-place on a mutable `number[]`; $O(n)$ bottom-up build and iterative `sift_down`. |
| `redBlackTreeSort(arr)` | `number[] \| null → number[] \| null` | $O(n \log(d+1))$ inserción + $\Theta(n)$ emisión; aux $O(d)$ árbol / tree + $O(n)$ salida / output | Nueva secuencia; inserciones en LLRB 2-3 con `count` por clave y emisión in-order / New sequence; insertion into a counted 2-3 LLRB and in-order emission. |
| `heapBuild(arr)` | `number[] \| null → number[] \| null` | $O(n)$ | Superficie de prueba: construye el max-heap in-place y devuelve la misma secuencia (identidad incluso vacía/singleton) / Test surface: builds the max-heap in-place and returns the same sequence (identity even for empty/singleton). |
| `siftDown(arr, n, root)` | `(number[] \| null, number, number) → number[] \| null` | $O(\log n)$ | Superficie de prueba: exige `0 <= root < n <= arr.length`; una llamada inválida devuelve `null` **sin mutar** / Test surface: requires `0 <= root < n <= arr.length`; an invalid call returns `null` **without mutating**. |
| `rbEmpty()` | `→ RedBlackTree` | $O(1)$ | Superficie de prueba: árbol vacío con raíz `null` / Test surface: empty tree with `null` root. |
| `rbInsert(tree, value)` | `(RedBlackTree \| null, number) → RedBlackTree \| null` | $O(\log(d+1))$ | Superficie de prueba: inserción completa (repara y pinta la raíz de negro) / Test surface: full insertion (repairs and blackens the root). |
| `rbToSequence(tree)` | `RedBlackTree \| null → number[] \| null` | $\Theta(n)$ | Superficie de prueba: in-order repitiendo cada clave según su contador / Test surface: in-order emission repeating each key by its counter. |
| `rbSnapshot(tree)` | `RedBlackTree \| null → RedBlackSnapshot \| null` | $O(d)$ | Superficie de prueba: copia de solo lectura de `key`, `count`, `color`, `left`, `right`; el árbol vacío no tiene raíz, así que su instantánea es `null` / Test surface: read-only copy of `key`, `count`, `color`, `left`, `right`; the empty tree has no root, so its snapshot is `null`. |

**ES:** Las cotas suponen comparaciones y escrituras de coste constante. `Array` de JavaScript no garantiza formalmente acceso `O(1)` en todos los motores; el módulo declara el acceso indexado como la representación plana elegida y no usa `Array.prototype.sort` en ningún algoritmo (la suite lo usa solo para construir los valores esperados). Quick y heap no son estables; merge sí. El promedio de quick supone una distribución adecuada de entradas: un pivote central determinista admite $O(n^2)$ en el peor caso.

**EN:** Bounds assume constant-cost comparisons and writes. JavaScript's `Array` does not formally guarantee `O(1)` access in every engine; the module declares indexed access as the chosen flat representation and never calls `Array.prototype.sort` inside an algorithm (the suite uses it only to build expected values). Quick and heap are not stable; merge is. Quick's average assumes a suitable input distribution: a deterministic middle pivot still admits $O(n^2)$ in the worst case.

### Quick Sort: separar antes de ordenar / Separate before sorting

**ES:** La idea es elegir un pivote y dejar a su izquierda todo lo que no es mayor y a su derecha todo lo que no es menor; ordenar las dos partes por separado resuelve el problema completo sin comparar elementos de lados distintos. `_partition` usa dos punteros `i` y `j` que avanzan hacia el centro y se detienen en elementos mal situados; cada intercambio mueve **ambos** punteros, de modo que la partición progresa incluso cuando todos los valores son iguales al pivote. Hoare devuelve una **frontera** `p` con `low <= p < high`, no la posición final del pivote, y por eso la recursión usa `[low, p]` y `[p + 1, high]`. La invariante es que fuera de `[low, high]` ningún elemento está pendiente de ordenar respecto de sus ancestros; el bucle termina porque cada iteración reduce el rango activo. `_quickSort` recurre **solo** la partición menor e itera sobre la mayor, lo que acota la pila a $O(\log n)$ aunque la partición sea desbalanceada (V8 no garantiza TCO). El coste esperado es $O(n \log n)$ y el peor $O(n^2)$ con comparaciones constantes.

**EN:** The idea is to pick a pivot and leave everything not greater on its left and everything not smaller on its right; sorting both sides independently then solves the whole problem without cross-side comparisons. `_partition` uses two pointers `i` and `j` moving inward and stopping at misplaced elements; each swap advances **both** pointers, so the partition progresses even when every value equals the pivot. Hoare returns a **boundary** `p` with `low <= p < high`, not the pivot's final position, which is why recursion uses `[low, p]` and `[p + 1, high]`. The invariant is that nothing outside `[low, high]` remains to be ordered with respect to its ancestors; the loop terminates because every iteration shrinks the active range. `_quickSort` recurses into the **smaller** partition only and iterates over the larger one, bounding the stack at $O(\log n)$ even for unbalanced partitions (V8 does not guarantee TCO). Expected cost is $O(n \log n)$, worst case $O(n^2)$.

**Ejemplo razonado / Worked example (`[3, 1, 2]`):** `low = 0`, `high = 2`, pivote `arr[0 + ((2 - 0) >> 1)] = arr[1] = 1`. `i` se detiene en `0` (`3 < 1` es falso) y `j` baja hasta `1` (`arr[2] = 2 > 1`); como `i < j`, se intercambian → `[1, 3, 2]`, `i = 1`, `j = 0` y `i >= j` devuelve la frontera `p = 0`. La partición menor (`p - low = 0`) se recurre y no hace nada; se itera sobre `[1, 2]`, cuyo pivote es `arr[1] = 3`, se intercambian `3` y `2` → `[1, 2, 3]` y la frontera `1` cierra el bucle. Resultado: `[1, 2, 3]`, con la misma secuencia recibida.

### Merge Sort: ordenar antes de unir / Sort before joining

**ES:** El problema se reduce a la mitad hasta que cada trozo tiene cero o un elemento, que ya está ordenado, y luego se unen dos secuencias ordenadas tomando siempre la cabeza menor. `_merge` compara `left[i] <= right[j]`, de modo que en un empate gana la izquierda: esa elección es exactamente lo que hace **estable** al algoritmo y conserva el orden relativo de claves iguales. La invariante de `_merge` es que `result[0..k)` contiene, en orden, los elementos ya consumidos de ambas entradas; al agotarse una, los restos de la otra se copian y la unión termina. La terminación es inmediata porque cada llamada recursiva recibe una secuencia estrictamente menor. `_mergeSortCopy` usa `slice` en cada nivel: es simple y correcto, pero asigna $O(n)$ por nivel, es decir $O(n \log n)$ acumulado; la memoria **viva** en el pico es $O(n)$ (los buffers de un nivel más los trozos ya construidos) y la salida es otra secuencia $O(n)$. El coste temporal es $O(n \log n)$ en todos los casos.

**EN:** The problem is halved until each piece holds zero or one element, already sorted, and then two sorted sequences are joined by always taking the smaller head. `_merge` compares `left[i] <= right[j]`, so the left wins ties: that choice is exactly what makes the algorithm **stable** and preserves the relative order of equal keys. `_merge`'s invariant is that `result[0..k)` holds, in order, the already consumed elements of both inputs; when one side is exhausted, the rest of the other is copied and the join ends. Termination is immediate because each recursive call receives a strictly shorter sequence. `_mergeSortCopy` uses `slice` at every level: simple and correct, but it allocates $O(n)$ per level, i.e. $O(n \log n)$ cumulatively; **peak live** memory is $O(n)$ (one level's buffers plus the built pieces) and the output is a new $O(n)$ sequence. Time cost is $O(n \log n)$ in all cases.

**Ejemplo razonado / Worked example (`[4, 1, 3, 2]`):** `mid = 2`, así que se ordenan `[4, 1]` → `[1, 4]` y `[3, 2]` → `[2, 3]`, con `slice` en cada nivel. `_merge` compara cabezas: `1 <= 2` copia `1`; `4 > 2` copia `2`; `4 > 3` copia `3`; la izquierda se agota y se copia `4` → `[1, 2, 3, 4]`. La entrada original sigue intacta porque todo el trabajo ocurrió sobre copias.

### Heap Sort: conservar solo el orden necesario / Retain only the needed order

**ES:** Un max-heap es un árbol binario completo implícito en una secuencia: el hijo izquierdo de `root` está en `2 * root + 1`, el derecho en `2 * root + 2`, y cada padre es mayor o igual que sus hijos. Esa condición no ordena todo el árbol, solo lo suficiente para conocer el máximo en la raíz, que es justo lo que necesita un ordenamiento por extracción. `heapBuild` recorre desde `n/2 - 1` hasta `0` aplicando `_siftDownImpl`: los nodos con índice $\ge n/2$ son hojas y no necesitan reparación, y procesar de abajo arriba garantiza $O(n)$ en lugar de $O(n \log n)$. Cada extracción intercambia `arr[0]` con el último elemento activo `arr[end]` y repara `[0, end)`. La invariante es triple: el prefijo `[0, end)` es un max-heap, el sufijo `[end, n)` está ordenado y todo valor del prefijo es menor o igual que todo valor del sufijo. `_siftDownImpl` es iterativo: baja el hueco hasta una hoja o hasta que el padre ya es el mayor, con $O(1)$ de espacio auxiliar y $O(\log n)$ de tiempo. El coste total es $O(n \log n)$.

**EN:** A max-heap is a complete binary tree implicit in a sequence: `root`'s left child is at `2 * root + 1`, its right child at `2 * root + 2`, and every parent is greater than or equal to its children. That condition does not sort the whole tree, only enough to know the maximum at the root, which is exactly what extraction-based sorting needs. `heapBuild` walks from `n/2 - 1` down to `0` applying `_siftDownImpl`: nodes with index $\ge n/2$ are leaves needing no repair, and processing bottom-up guarantees $O(n)$ instead of $O(n \log n)$. Each extraction swaps `arr[0]` with the last active element `arr[end]` and repairs `[0, end)`. The invariant is threefold: prefix `[0, end)` is a max-heap, suffix `[end, n)` is sorted, and every prefix value is less than or equal to every suffix value. `_siftDownImpl` is iterative: it sinks the hole to a leaf or until the parent is already the largest, using $O(1)$ auxiliary space and $O(\log n)$ time. Total cost is $O(n \log n)$.

**Ejemplo razonado / Worked example (`[2, 1, 3]`):** `heapBuild` empieza en `i = (3 >> 1) - 1 = 0`; como `arr[2] = 3 > arr[0] = 2`, intercambia → `[3, 1, 2]` y el índice `0` ya no tiene hijos que reparar. Extracción con `end = 2`: se intercambian `3` y `2` → `[2, 1 | 3]` y `siftDown(arr, 2, 0)` no encuentra hijo mayor (`1 < 2`), así que no muta. Extracción con `end = 1`: se intercambian `2` y `1` → `[1 | 2, 3]` y `siftDown(arr, 1, 0)` no tiene nada que reparar porque `half = 0`. Resultado `[1, 2, 3]`, con el sufijo ordenado creciendo desde la derecha.

### Red-Black Tree Sort: ordenar enlaces, no cadenas / Order links, not chains

**ES:** Un árbol binario de búsqueda ordena por comparación pero puede degenerar en una cadena de altura $O(n)$. El rojo-negro mantiene la altura en $O(\log d)$ para $d$ claves distintas pagando color y rotaciones: raíz negra, ningún nodo rojo con hijo rojo, igual número de nodos negros en todo camino de un nodo a una hoja ausente, e izquierda menor / derecha mayor en **todo** el subárbol. La referencia LLRB 2-3 añade que ningún enlace rojo se inclina a la derecha al terminar la inserción. `RedBlackNode` es propio, con `key`, `count`, `color` (`"RED"`/`"BLACK"`), `left` y `right`; `count` es la **multiplicidad** de la clave, no el tamaño del subárbol, así que los duplicados no crean nodos nuevos. `_llrbInsert` baja comparando con `<` y `>`, incrementa `count` en igualdad y, al volver, aplica las tres reglas en orden: rotar a la izquierda si el enlace derecho es rojo y el izquierdo no, rotar a la derecha si hay dos rojos seguidos a la izquierda e invertir colores si ambos hijos son rojos. Las rotaciones transfieren el color del enlace y preservan el orden de búsqueda; ninguna usa `sift_down`. La raíz se pinta de negro al finalizar cada inserción completa, porque `_llrbInsert` por sí sola puede devolver una raíz roja. `_inOrder` emite cada clave `count` veces en $\Theta(n)$. Construir cuesta $O(n \log(d + 1))$ y el árbol ocupa $O(d)$ nodos más la salida $O(n)$.

**EN:** A binary search tree orders by comparison but can degenerate into a chain of height $O(n)$. Red-black keeps height at $O(\log d)$ for $d$ distinct keys by paying colour and rotations: black root, no red node with a red child, equal black nodes on every path from a node to an absent leaf, and smaller-left / greater-right over the **entire** subtree. The 2-3 LLRB reference adds that no red link leans right once insertion completes. `RedBlackNode` is custom, with `key`, `count`, `color` (`"RED"`/`"BLACK"`), `left`, and `right`; `count` is the key's **multiplicity**, not the subtree size, so duplicates create no new nodes. `_llrbInsert` descends comparing with `<` and `>`, increments `count` on equality, and on unwind applies the three rules in order: rotate left if the right link is red and the left one is not, rotate right after two consecutive reds on the left, and flip colours when both children are red. Rotations transfer the link colour and preserve search order; none of them uses `sift_down`. The root is painted black when each full insertion finishes, because `_llrbInsert` alone may return a red root. `_inOrder` emits each key `count` times in $\Theta(n)$. Building costs $O(n \log(d + 1))$, and the tree takes $O(d)$ nodes plus the $O(n)$ output.

**Ejemplo razonado / Worked example (`[1, 2, 3]`):** insertar `1` crea una hoja roja que la inserción completa pinta de negro → raíz negra `1`. Insertar `2` desciende a la derecha; al volver, el enlace derecho es rojo y el izquierdo ausente, así que se rota a la izquierda y `2` queda como raíz negra con `1` como hijo izquierdo rojo. Insertar `3` cuelga otra hoja roja a la derecha de `2`; ahora ambos hijos son rojos, se invierten colores (el nodo `2` pasa a rojo y sus hijos a negro) y la raíz que devuelve la inserción se pinta de negro. Resultado verificado con `rbSnapshot`: raíz `2` negra con hijos `1` y `3` negros. Con `[2, 2, 1, 3, 2]` la raíz es `2` con `count = 3`, y `rbToSequence` emite `[1, 2, 2, 2, 3]`.

---

## 🧩 Decisiones de diseño / Design decisions

| Decisión / Decision | Alternativa considerada / Alternative | Razón / Reason |
|---|---|---|
| Un único `src/efficient_sort.js` con los cuatro algoritmos | Un archivo por algoritmo | Los cuatro comparten contrato de ausencia y propiedad, y helpers como `_swap` y `_blacken`; un archivo evita duplicarlos y deja una sola superficie exportada. / All four share the absence/ownership contract and helpers such as `_swap` and `_blacken`; one file avoids duplicating them and keeps a single exported surface. |
| `null` como `absent` | Envoltorio etiquetado o centinela numérico | En Fase 1 `null` distingue ausencia de `[]`, `[0]` y `[-1]` sin `Option`; la comprobación es `=== null` y nunca *truthiness*. / In Phase 1 `null` distinguishes absence from `[]`, `[0]`, and `[-1]` without `Option`; the check is `=== null`, never truthiness. |
| `RedBlackTree` opaco con `_root` y `rbSnapshot` que copia la estructura | Exponer `RedBlackNode` mutable a la prueba | La prueba lee claves, colores y contadores de una copia y no puede alterar el árbol bajo inspección, de modo que las invariantes verificadas son las del árbol real. / The test reads keys, colours, and counters from a copy and cannot alter the tree under inspection, so the verified invariants belong to the real tree. |
| `_mergeSortCopy` con `slice` por nivel | Un buffer único reutilizado con índices `[low, high]` | Menos estado mutable y menos índices que auditar a cambio de asignación acumulada $O(n \log n)$, aquí declarada en vez de ocultarla. / Less mutable state and fewer indices to audit in exchange for $O(n \log n)$ cumulative allocation, declared here rather than hidden. |
| Colores como cadenas `"RED"`/`"BLACK"` | Booleano `isRed` | Reproduce el campo `color` de la especificación y hace legibles las instantáneas que la prueba compara con los mensajes de invariante. / Mirrors the specification's `color` field and keeps the snapshots the test compares readable against invariant messages. |
| Construcción bottom-up del heap y `siftDown` iterativo | Insertar uno a uno o reparar con recursión | La construcción baja a $O(n)$ y la reparación no consume pila, lo que sostiene el $O(1)$ auxiliar declarado. / Bottom-up construction costs $O(n)$ and iterative repair uses no stack, sustaining the declared $O(1)$ auxiliary space. |
| `>> 1` como división entera hacia abajo | `Math.floor(x / 2)` | Es la forma directa de `div` sobre longitudes reales; su límite de 32 bits queda declarado en _Limitaciones conocidas_. / It is the direct form of `div` for real lengths; its 32-bit limit is declared under _Known limitations_. |

---

## 🔀 Adaptaciones idiomáticas / Idiomatic adaptations

| Especificación / Specification | Adaptación / Adaptation | Justificación / Justification |
|---|---|---|
| Nombres `quick_sort`, `merge_sort`, `heap_sort`, `red_black_tree_sort`, `heap_build`, `sift_down`, `rb_empty`, `rb_insert`, `rb_to_sequence` | `quickSort`, `mergeSort`, `heapSort`, `redBlackTreeSort`, `heapBuild`, `siftDown`, `rbEmpty`, `rbInsert`, `rbToSequence` | JavaScript usa camelCase para funciones; la semántica, el orden de parámetros y los costes se conservan. / JavaScript uses camelCase for functions; semantics, parameter order, and costs are preserved. |
| `if arr is absent return absent` | Parámetro y retorno `number[] \| null` con `if (arr === null) return null;` | JavaScript no tiene tipo de ausencia nativo comparable con `==`; `null` es el valor que distingue `absent` de `[]`, `[0]` y `[-1]` sin envoltorio ni centinela. / JavaScript has no native absence type; `null` is the value distinguishing `absent` from `[]`, `[0]`, and `[-1]` without a wrapper or sentinel. |
| `NIL` como hoja conceptual negra | `null` en `left`/`right` y en la raíz, con `_isRed(null) === false` | `null` no se lee como nodo: `_isRed` corta la evaluación antes de acceder a campos, igual que `NIL`. / `null` is never read as a node: `_isRed` short-circuits before touching fields, exactly like `NIL`. |
| `copy_sequence(arr)` y `slice(arr, 0, mid)` | `arr.slice()` y `arr.slice(0, mid)` / `arr.slice(mid)` en cada nivel | `slice` crea un contenedor nuevo con extremo final exclusivo, tal como define la especificación; es lo que preserva la entrada en merge y árbol. / `slice` creates a new container with an exclusive end, as the specification defines; this is what preserves the input in merge and the tree. |
| `div(size(arr), 2)` y `div(high - low, 2)` | Desplazamiento `>> 1` en `_partition`, `_mergeSortCopy`, `_siftDownImpl` y `heapBuild` | Trunca hacia abajo igual que `div` para las longitudes representables; el límite de 32 bits se declara en _Limitaciones conocidas_. / Truncates downward like `div` for representable lengths; the 32-bit limit is declared under _Known limitations_. |
| Superficie de prueba Vía B con `heap_build`, `sift_down`, `rb_empty`, `rb_insert`, `rb_to_sequence` y un inspector de solo lectura; `rb_free` si hay memoria manual | Se exportan `heapBuild`, `siftDown`, `rbEmpty`, `rbInsert`, `rbToSequence` y `rbSnapshot`; no hay `rb_free` | Node.js gestiona la memoria con recolección de basura, así que no existe liberación manual; `rbSnapshot` cubre la inspección exigida sin exponer nodos mutables. / Node.js manages memory with garbage collection, so there is no manual release; `rbSnapshot` covers the required inspection without exposing mutable nodes. |
| Ubicación esperada `src/efficient_sort.ext`, `test/efficient_sort_test.ext`, `test/run_tests.ext` | `src/efficient_sort.js`, `test/efficient_sort.test.js` y `npm test` | Convención de npm + Jest del repositorio de JavaScript: Jest descubre `test/**/*.test.js` y no se necesita un runner propio. / The JavaScript repository's npm + Jest convention: Jest discovers `test/**/*.test.js` and no custom runner is needed. |

---

## 🚨 Indicadores de fallo / Failure indicators

| Operación / Operation | Situación de fallo / Failure situation | Indicador / Indicator | Ejemplo / Example |
|---|---|---|---|
| `quickSort(arr)` | Entrada ausente / Absent input | `null` | `quickSort(null)` → `null` |
| `mergeSort(arr)` | Entrada ausente / Absent input | `null` | `mergeSort(null)` → `null` |
| `heapSort(arr)` | Entrada ausente / Absent input | `null` | `heapSort(null)` → `null` |
| `redBlackTreeSort(arr)` | Entrada ausente / Absent input | `null` | `redBlackTreeSort(null)` → `null` |
| `heapBuild(arr)` | Entrada ausente / Absent input | `null` | `heapBuild(null)` → `null` |
| `siftDown(arr, n, root)` | Entrada ausente o límites inválidos (`!(0 <= root < n <= arr.length)`) / Absent input or invalid bounds | `null` sin mutar la secuencia / `null` without mutating the sequence | `siftDown([3, 2, 1], 3, -1)` → `null` |
| `rbInsert(tree, value)` | Árbol ausente / Absent tree | `null` | `rbInsert(null, 42)` → `null` |
| `rbToSequence(tree)` | Árbol ausente / Absent tree | `null` | `rbToSequence(null)` → `null` |
| `rbSnapshot(tree)` | Árbol ausente **o** árbol vacío (no hay raíz) / Absent tree **or** empty tree (no root) | `null` | `rbSnapshot(rbEmpty())` → `null` |
| Caso ausente / Absent case | `null` frente a `[]`, `[0]` y `[-1]` | `null`, nunca `-1`, `"absent"`, `[]` ni un booleano de éxito / `null`, never `-1`, `"absent"`, `[]`, or a success boolean | `mergeSort(null)` → `null`; `mergeSort([])` → `[]` |

**ES:** Una secuencia vacía **presente** devuelve una secuencia vacía presente: `quickSort([])` y `heapSort([])` devuelven la misma `[]`, y `mergeSort([])`/`redBlackTreeSort([])` devuelven otra `[]`. `rbToSequence(rbEmpty())` devuelve `[]`, mientras que `rbSnapshot(rbEmpty())` devuelve `null` porque el árbol vacío no tiene raíz que copiar. No se lanzan excepciones para validar entradas y no se usan códigos numéricos ni booleanos de éxito.

**EN:** A **present** empty sequence returns a present empty sequence: `quickSort([])` and `heapSort([])` return the same `[]`, and `mergeSort([])`/`redBlackTreeSort([])` return another `[]`. `rbToSequence(rbEmpty())` returns `[]`, whereas `rbSnapshot(rbEmpty())` returns `null` because the empty tree has no root to copy. No exceptions are thrown for input validation and no numeric or boolean success codes are used.

---

## ✅ Cobertura de pruebas / Test coverage

**Organización / Organisation:** `efficient_sort → cuatro ordenamientos, superficie de heap y superficie de árbol → grupos lógicos en una sola suite → test/efficient_sort.test.js → npm test (Jest)`.

**ES:** La suite es un archivo con seis grupos: `describe.each` sobre los cuatro ordenamientos (15 casos cada uno), propiedad in-place de `quickSort`/`heapSort` (14 casos), propiedad por copia de `mergeSort`/`redBlackTreeSort` (14 casos), `heap` (18 casos), `red-black tree` (10 casos) y los helpers de verificación `isMaxHeap`, `checkNode` e `invariantErrors`. Total: 60 + 28 + 28 + 18 + 10 = 144 pruebas. Cada caso recibe una copia aislada de su entrada; los casos de la especificación se comparten entre los cuatro algoritmos **porque los cuatro tienen el mismo contrato de orden y multiplicidad** y cada uno se verifica además con sus propios casos de propiedad y de invariantes internas.

**EN:** The suite is one file with six groups: `describe.each` over the four sorts (15 cases each), in-place ownership for `quickSort`/`heapSort` (14 cases), copy ownership for `mergeSort`/`redBlackTreeSort` (14 cases), `heap` (18 cases), `red-black tree` (10 cases), and the verification helpers `isMaxHeap`, `checkNode`, and `invariantErrors`. Total: 60 + 28 + 28 + 18 + 10 = 144 tests. Every case gets an isolated copy of its input; the specification cases are shared by the four algorithms **because all four share the order/multiplicity contract**, and each one is additionally verified through its own ownership and internal-invariant cases.

| Caso de la especificación / Specification case | Cubierto / Covered | Prueba / Test | Notas / Notes |
|---|---|:--:|---|
| Secuencia desordenada / Unordered sequence (`[12, 11, 13, 5, 6, 7]`) | Sí | `test/efficient_sort.test.js:46`, `:67` | Los 4 algoritmos; igualdad exacta con la salida esperada y longitud. / All 4 algorithms; exact equality with expected output and length. |
| Secuencia con duplicados / Sequence with duplicates (`[4, 10, 3, 5, 1, 4]`) | Sí | `test/efficient_sort.test.js:47`, `:67` | La igualdad exacta fija la multiplicidad. / Exact equality pins multiplicity. |
| Todos iguales / All equal (`[5, 5, 5]`) | Sí | `test/efficient_sort.test.js:48`, `:67` | Ejercita los punteros de Hoare que avanzan con duplicados. / Exercises Hoare pointers advancing on duplicates. |
| Ascendente / Ascending (`[1, 2, 3, 4, 5]`) | Sí | `test/efficient_sort.test.js:49`, `:67` | Caso favorable y de pivote extremo. / Favourable case and extreme-pivot case. |
| Secuencia ordenada inversamente / Reverse-ordered (`[9, 8, 7, 6, 5, 4]`) | Sí | `test/efficient_sort.test.js:50`, `:67` | También se reutiliza como entrada de heap. / Reused as a heap input too. |
| Secuencia de tamaño impar y par / Odd and even sized (`[3, 1, 2]`, `[4, 2, 1, 3]`) | Sí | `test/efficient_sort.test.js:51-52`, `:67` | Dos filas de la tabla de casos del framework. / Two framework case rows. |
| Secuencia con negativos / Sequence with negatives (`[0, -5, 7, -2, 3]`) | Sí | `test/efficient_sort.test.js:53`, `:67` | Verifica que no se usa *truthiness* ni `-1` como fallo. / Checks truthiness and `-1` are not used as failure. |
| Dos elementos / Two elements (`[2, 1]`, `[1, 2]`, `[1, 1]`) | Sí | `test/efficient_sort.test.js:54-56`, `:67` | Tres filas; la base recursiva de quick/merge. / Three rows; the recursive base of quick/merge. |
| Negativos repetidos / Repeated negatives (`[-1, 0, -1]`) | Sí | `test/efficient_sort.test.js:57`, `:67` | Distingue `[-1]` de la ausencia en el caso ausente. / Distinguishes `[-1]` from absence in the absent case. |
| Un solo elemento y vacía / Single element and empty (`[1]`, `[]`) | Sí | `test/efficient_sort.test.js:58-59`, `:67`, `:83`, `:92` | Identidad en quick/heap y contenedor nuevo en merge/rojo-negro. / Identity for quick/heap and a new container for merge/red-black. |
| Entrada ausente, si es representable / Absent input (`null`) | Sí | `test/efficient_sort.test.js:74`, `:171`, `:262` | `null` distinto de `[]`, `[0]` y `[-1]` en los 4 algoritmos y en las superficies de heap y árbol. / `null` distinct from `[]`, `[0]`, and `[-1]` across the 4 algorithms and the heap/tree surfaces. |
| Propiedad del contenedor / Container ownership | Sí | `test/efficient_sort.test.js:83`, `:92` | 28 pruebas in-place y 28 por copia, con las 14 entradas cada una. / 28 in-place and 28 copy tests, each over the 14 inputs. |
| Heap: propiedad tras construir y tras cada extracción, sufijo ordenado y prefijo <= sufijo | Sí | `test/efficient_sort.test.js:119`, `:127` | Tamaños pares e impares; `even size with left-only child` cubre un nodo con solo hijo izquierdo. / Even and odd sizes; `even size with left-only child` covers a node with only a left child. |
| Heap: reparación de una raíz desplazada y validación de límites | Sí | `test/efficient_sort.test.js:142`, `:159` | `siftDown` devuelve `null` sin mutar ante `root < 0`, `root == n`, `n` fuera de rango, `n < 0` y `n == 0`. / `siftDown` returns `null` without mutating for `root < 0`, `root == n`, out-of-range `n`, `n < 0`, and `n == 0`. |
| Árbol: invariantes tras **cada** inserción (orden ABB con límites, raíz negra, sin rojo-rojo, sin rojo derecho, igual altura negra, contadores) | Sí | `test/efficient_sort.test.js:236` (`:177`, `:210`) | Casos `[1, 2]`, `[3, 2, 1]`, `[3, 1, 2]`, `[1..7]`, su inversa y `[2, 2, 1, 3, 2]`. / Cases `[1, 2]`, `[3, 2, 1]`, `[3, 1, 2]`, `[1..7]`, its reverse, and `[2, 2, 1, 3, 2]`. |
| Árbol: árbol vacío, contadores de duplicados, ausencia y hoja única | Sí | `test/efficient_sort.test.js:247`, `:251`, `:262`, `:273` | `rbToSequence(rbEmpty())` → `[]`; `[2,2,1,3,2]` → raíz `2` con `count = 3`. / `rbToSequence(rbEmpty())` → `[]`; `[2,2,1,3,2]` → root `2` with `count = 3`. |

---

## ⚠️ Limitaciones conocidas / Known limitations

| Limitación / Limitation | Impacto / Impact | Alternativa o plan / Workaround or plan |
|---|---|---|
| `>> 1` para la mitad entera (`_partition:73`, `_mergeSortCopy:168`, `_siftDownImpl:193`, `heapBuild:242`) opera sobre 32 bits con signo / `>> 1` for integer halving works on signed 32 bits | Solo daría una mitad incorrecta con longitudes $\ge 2^{31}$, inalcanzables como array denso en el heap por defecto de Node.js / It would only compute a wrong half for lengths $\ge 2^{31}$, unreachable as a dense array in Node.js's default heap | Sustituir por `Math.floor(x / 2)` si alguna vez se trabaja con secuencias de ese tamaño; documentado para que la cota de `div` no se dé por supuesta. / Replace with `Math.floor(x / 2)` if such sequences are ever used; documented so the `div` bound is not assumed. |
| `Array` no garantiza formalmente acceso ni escritura de coste constante en todos los motores / `Array` does not formally guarantee constant-cost access or writes in every engine | Las cotas de quick, heap y árbol son de referencia; una implementación de array no contigua las degradaría / Quick, heap, and tree bounds are reference bounds; a non-contiguous array implementation would degrade them | El código declara el acceso indexado como representación plana elegida y no degrada el heap a una lista indexada por recorrido. / The code declares indexed access as the chosen flat representation and never degrades the heap to a traversal-indexed list. |
| Sin búsqueda ni eliminación públicas en `RedBlackTree` / No public search or deletion in `RedBlackTree` | El árbol solo sirve para ordenar, como pide la especificación / The tree only serves sorting, as the specification requires | La cola de prioridad y el borrado balanceado son ejercicios futuros, no parte de 08. / The priority queue and balanced deletion are future exercises, not part of 08. |
| V8 no garantiza *proper tail calls* / V8 does not guarantee *proper tail calls* | `_quickSort`, `_mergeSortCopy`, `_llrbInsert` e `_inOrder` recursan; la profundidad es $O(\log n)$ y $O(\log(d+1))$, no $O(n)$ salvo el caso patológico de quick / `_quickSort`, `_mergeSortCopy`, `_llrbInsert`, and `_inOrder` recurse; depth is $O(\log n)$ and $O(\log(d+1))$, not $O(n)$ except quick's pathological case | Quick recurre solo la partición menor e itera la mayor, lo que acota la pila sin depender de TCO. / Quick recurses into the smaller partition only and iterates the larger one, bounding the stack without relying on TCO. |

---

## 📝 Notas de implementación / Implementation Notes

**ES:**

- **Recursión e iteración:** `_quickSort` itera el bucle externo y recurre únicamente la partición menor; `_siftDownImpl` es totalmente iterativo; `_mergeSortCopy`, `_llrbInsert` e `_inOrder` usan recursión con profundidad $O(\log n)$ o $O(\log(d+1))$. Ninguna versión depende de TCO.
- **Propiedad y copias:** `quickSort` y `heapSort` mutan la secuencia recibida y devuelven **esa misma** referencia, incluso para `[]` y `[1]`; `mergeSort` y `redBlackTreeSort` nunca tocan la entrada y devuelven otra secuencia, también para `[]` y `[1]` (`slice()` y emisión in-order sobre un array nuevo). La suite comprueba las tres cosas: `toBe` de identidad, `not.toBe` de independencia y `toEqual` de contenido.
- **Memoria:** no hay liberación manual; `RedBlackNode` y `RedBlackTree` son objetos gestionados por el recolector de basura de V8, por eso no existe `rb_free`. El merge asigna un buffer por nivel (acumulado $O(n \log n)$, pico vivo $O(n)$) y el árbol mantiene $O(d)$ nodos más la salida $O(n)$.
- **Superficie de prueba (Vía B):** `heapBuild`, `siftDown`, `rbEmpty`, `rbInsert`, `rbToSequence` y `rbSnapshot` son los helpers mínimos que la especificación autoriza para que las invariantes se verifiquen en `test/` y no mediante un booleano opaco en `src/`. `siftDown` valida `0 <= root < n <= arr.length` antes de mutar y devuelve `null` sin cambios si la llamada es inválida. `rbSnapshot` devuelve una copia estructural (no los nodos reales) y `null` cuando no hay raíz. Los helpers privados `_partition`, `_merge`, `_llrbRotateLeft/Right`, `_llrbFlipColors` y `_inOrder` no se exportan.
- **Contrato de ausencia:** la primera comprobación de cada función pública es `arr === null`; no se lee tamaño ni contenido antes, no se usan excepciones de validación, no se usa *truthiness* y no hay centinelas numéricos de éxito.
- **Algoritmos:** `Array.prototype.sort` no aparece en `src/`; la suite lo usa solo para construir los valores esperados del heap y del árbol. El heap es un max-heap **implícito** en la secuencia, no un árbol enlazado, y sus nodos no son `RedBlackNode`.
- **Organización de pruebas:** una sola suite con seis grupos lógicos; cada caso se aísla con `[...input]` (o con un árbol nuevo) para que ningún test dependa del estado de otro. `npm test` ejecuta todos los grupos y propaga el fallo al proceso con código distinto de cero.

**EN:**

- **Recursion and iteration:** `_quickSort` iterates the outer loop and recurses only into the smaller partition; `_siftDownImpl` is fully iterative; `_mergeSortCopy`, `_llrbInsert`, and `_inOrder` recurse at depth $O(\log n)$ or $O(\log(d+1))$. No version relies on TCO.
- **Ownership and copying:** `quickSort` and `heapSort` mutate the received sequence and return **that same** reference, even for `[]` and `[1]`; `mergeSort` and `redBlackTreeSort` never touch the input and return another sequence, also for `[]` and `[1]` (`slice()` and in-order emission into a new array). The suite checks all three things: identity with `toBe`, independence with `not.toBe`, and content with `toEqual`.
- **Memory:** there is no manual release; `RedBlackNode` and `RedBlackTree` are objects managed by V8's garbage collector, which is why no `rb_free` exists. Merge allocates one buffer per level (cumulative $O(n \log n)$, peak live $O(n)$), and the tree keeps $O(d)$ nodes plus the $O(n)$ output.
- **Test surface (Path B):** `heapBuild`, `siftDown`, `rbEmpty`, `rbInsert`, `rbToSequence`, and `rbSnapshot` are the minimal helpers the specification authorises so invariants are verified in `test/` rather than through an opaque boolean in `src/`. `siftDown` validates `0 <= root < n <= arr.length` before mutating and returns `null` unchanged for invalid calls. `rbSnapshot` returns a structural copy (not the real nodes) and `null` when there is no root. The private helpers `_partition`, `_merge`, `_llrbRotateLeft/Right`, `_llrbFlipColors`, and `_inOrder` are not exported.
- **Absence contract:** each public function's first check is `arr === null`; size and contents are never read before it, no validation exceptions are thrown, truthiness is never used, and there are no numeric success sentinels.
- **Algorithms:** `Array.prototype.sort` does not appear in `src/`; the suite uses it only to build expected heap and tree values. The heap is a max-heap **implicit** in the sequence, not a linked tree, and its nodes are not `RedBlackNode`.
- **Test organisation:** one suite with six logical groups; every case is isolated with `[...input]` (or a fresh tree) so no test depends on another's state. `npm test` runs every group and propagates failure to the process with a non-zero exit code.

**ES:** Este proyecto también está implementado en otros lenguajes. Explora el repositorio principal para consultar las demás versiones.

**EN:** This project is also implemented in other languages. Explore the main repository to see the other versions.

---

## 🔍 Checklist de validación / Validation checklist

- [x] **ES:** La suite nativa se ejecutó y su salida real está copiada en este README. / **EN:** The native suite ran and its real output is copied in this README.
- [x] **ES:** _Algoritmos y operaciones_ incluye explicación teórica (idea, invariantes, terminación, coste) y ejemplo razonado para cada uno de los cuatro algoritmos. / **EN:** _Algorithms & Operations_ includes theoretical explanation (idea, invariants, termination, cost) and a worked example for each of the four algorithms.
- [x] **ES:** Cada caso de la especificación tiene su fila en _Cobertura de pruebas_. / **EN:** Every specification case has its row in _Test coverage_.
- [x] **ES:** Cada desviación del pseudocódigo, de la representación de `absent` o de la ubicación esperada está en _Adaptaciones idiomáticas_. / **EN:** Every deviation from the pseudocode, the `absent` representation, or the expected location is in _Idiomatic adaptations_.
- [x] **ES:** Cada operación con fallo posible y su coste real/mutabilidad están en _Indicadores de fallo_ y _Algoritmos y operaciones_. / **EN:** Every fallible operation and its actual cost/mutability is in _Failure indicators_ and _Algorithms & Operations_.
- [x] **ES:** No hay rutas absolutas del autor, credenciales ni salidas inventadas. / **EN:** No author absolute paths, credentials, or invented outputs.
- [x] **ES:** Los enlaces relativos resuelven dentro del repositorio y el documento es bilingüe. / **EN:** Relative links resolve inside the repository and the document is bilingual.
- [x] **ES:** Ninguna sección repite en bloque lo que ya dice la especificación. / **EN:** No section copies the specification verbatim.
- [x] **ES:** La verificación estática y la suite se ejecutaron antes de escribir este README, sin defectos que mitiguen. / **EN:** Static verification and the suite were run before writing this README, with no defects to mitigate.

---

## 📚 Referencias / References

| Tipo / Kind | Referencia / Reference |
|---|---|
| Especificación / Specification | [`08_Efficient_Sort.md`](https://yorche3.github.io/programming_languages/core/algorithms/08_Efficient_Sort/) |
| Guía por familias / Family guide | [`implementations/08_Efficient_Sort.md`](https://yorche3.github.io/programming_languages/implementations/08_Efficient_Sort/) |
| Primera base del lenguaje / First language reference | [`data_structures_basics`](../data_structures_basics/README.md) |
| Segunda base del lenguaje / Second language reference | [`numbers`](../../foundations/numbers/README.md) |
| Acta de evidencia del sprint / Sprint evidence record | `docs/evidence/algorithms/efficient_sort/javascript.md` (raíz del monorepo / monorepo root) |
| Guía de inicialización / Initialisation guide | [`core/00_Project_Initialization_Guide.md`](https://yorche3.github.io/programming_languages/core/00_Project_Initialization_Guide/) |
| Adaptaciones idiomáticas / Idiomatic adaptations | [`AGENT_Template.md`](https://yorche3.github.io/programming_languages/docs/AGENT_Template/) |
| Validación de la documentación / Documentation validation | [`WORKFLOW.md`](https://yorche3.github.io/programming_languages/docs/WORKFLOW/) |
| Documentación oficial del lenguaje / Language official docs | [MDN Web Docs — JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) |
| Referencia teórica / Theoretical reference | [Sedgewick & Wayne — Red-black BSTs (LLRB)](https://algs4.cs.princeton.edu/33balanced/) |

---

*[← Volver a 07_Data_Structures_Advanced / Back to 07](https://yorche3.github.io/programming_languages/core/algorithms/07_Data_Structures_Advanced/) | [↑ Volver a inicio / Back to home](https://yorche3.github.io/programming_languages/)*
