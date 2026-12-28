"use strict";

const LOGO_CANDIDATES = [
  "logo.png",
  "logo.jpg",
  "logo.jpeg",
  "logo.webp",
  "logo.svg",
  "assets/logo.png",
  "assets/logo.jpg",
  "images/logo.png",
  "images/logo.jpg"
];

function initHeaderLogo() {
  const imgEl = document.querySelector(".header-logo-img");
  const fallbackEl = document.getElementById("header-fallback-icon");
  if (!imgEl || !fallbackEl) return;

  let idx = 0;

  const showFallback = () => {
    imgEl.style.display = "none";
    fallbackEl.style.display = "flex";
  };

  const tryNext = () => {
    if (idx >= LOGO_CANDIDATES.length) {
      showFallback();
      return;
    }
    const candidate = LOGO_CANDIDATES[idx++];
    const probe = new Image();
    probe.onload = () => {
      imgEl.src = candidate;
      imgEl.style.display = "block";
      fallbackEl.style.display = "none";
    };
    probe.onerror = tryNext;
    probe.src = candidate;
  };

  tryNext();
}

const CODE_SNIPPETS = {
  bubble: {
    cpp: [
      "void bubbleSort(vector<int>& a, int n) {",
      "  for (int i = 0; i < n - 1; i++) {",
      "    bool swapped = false;",
      "    for (int j = 0; j < n - 1 - i; j++) {",
      "      if (a[j] > a[j + 1]) {",
      "        swap(a[j], a[j + 1]);",
      "        swapped = true;",
      "      }",
      "    }",
      "    if (!swapped) {",
      "      break;",
      "    }",
      "  }",
      "}"
    ],
    py: [
      "def bubble_sort(a):",
      "    n = len(a)",
      "    for i in range(n - 1):",
      "        swapped = False",
      "        for j in range(n - 1 - i):",
      "            if a[j] > a[j + 1]:",
      "                a[j], a[j + 1] = a[j + 1], a[j]",
      "                swapped = True",
      "        if not swapped:",
      "            break"
    ]
  },
  selection: {
    cpp: [
      "void selectionSort(vector<int>& a, int n) {",
      "  for (int i = 0; i < n - 1; i++) {",
      "    int minIdx = i;",
      "    for (int j = i + 1; j < n; j++) {",
      "      if (a[j] < a[minIdx]) {",
      "        minIdx = j;",
      "      }",
      "    }",
      "    if (minIdx != i) {",
      "      swap(a[i], a[minIdx]);",
      "    }",
      "  }",
      "}"
    ],
    py: [
      "def selection_sort(a):",
      "    n = len(a)",
      "    for i in range(n - 1):",
      "        min_idx = i",
      "        for j in range(i + 1, n):",
      "            if a[j] < a[min_idx]:",
      "                min_idx = j",
      "        if min_idx != i:",
      "            a[i], a[min_idx] = a[min_idx], a[i]"
    ]
  },
  insertion: {
    cpp: [
      "void insertionSort(vector<int>& a, int n) {",
      "  for (int i = 1; i < n; i++) {",
      "    int key = a[i];",
      "    int j = i - 1;",
      "    while (j >= 0 && a[j] > key) {",
      "      a[j + 1] = a[j];",
      "      j--;",
      "    }",
      "    a[j + 1] = key;",
      "  }",
      "}"
    ],
    py: [
      "def insertion_sort(a):",
      "    for i in range(1, len(a)):",
      "        key = a[i]",
      "        j = i - 1",
      "        while j >= 0 and a[j] > key:",
      "            a[j + 1] = a[j]",
      "            j -= 1",
      "        a[j + 1] = key"
    ]
  },
  quick: {
    cpp: [
      "int partition(vector<int>& a, int low, int high) {",
      "  int pivot = a[high];",
      "  int i = low - 1;",
      "  for (int j = low; j < high; j++) {",
      "    if (a[j] <= pivot) {",
      "      i++;",
      "      swap(a[i], a[j]);",
      "    }",
      "  }",
      "  swap(a[i + 1], a[high]);",
      "  return i + 1;",
      "}",
      "",
      "void quickSort(vector<int>& a, int low, int high) {",
      "  if (low < high) {",
      "    int pi = partition(a, low, high);",
      "    quickSort(a, low, pi - 1);",
      "    quickSort(a, pi + 1, high);",
      "  }",
      "}"
    ],
    py: [
      "def partition(a, low, high):",
      "    pivot = a[high]",
      "    i = low - 1",
      "    for j in range(low, high):",
      "        if a[j] <= pivot:",
      "            i += 1",
      "            a[i], a[j] = a[j], a[i]",
      "    a[i + 1], a[high] = a[high], a[i + 1]",
      "    return i + 1",
      "",
      "def quick_sort(a, low, high):",
      "    if low < high:",
      "        pi = partition(a, low, high)",
      "        quick_sort(a, low, pi - 1)",
      "        quick_sort(a, pi + 1, high)"
    ]
  },
  merge: {
    cpp: [
      "void merge(vector<int>& a, int l, int m, int r) {",
      "  vector<int> L(a.begin() + l, a.begin() + m + 1);",
      "  vector<int> R(a.begin() + m + 1, a.begin() + r + 1);",
      "  int i = 0, j = 0, k = l;",
      "  while (i < (int)L.size() && j < (int)R.size()) {",
      "    if (L[i] <= R[j]) {",
      "      a[k] = L[i]; i++;",
      "    } else {",
      "      a[k] = R[j]; j++;",
      "    }",
      "    k++;",
      "  }",
      "  while (i < (int)L.size()) { a[k] = L[i]; i++; k++; }",
      "  while (j < (int)R.size()) { a[k] = R[j]; j++; k++; }",
      "}",
      "",
      "void mergeSort(vector<int>& a, int l, int r) {",
      "  if (l < r) {",
      "    int m = l + (r - l) / 2;",
      "    mergeSort(a, l, m);",
      "    mergeSort(a, m + 1, r);",
      "    merge(a, l, m, r);",
      "  }",
      "}"
    ],
    py: [
      "def merge(a, l, m, r):",
      "    L = a[l:m + 1]",
      "    R = a[m + 1:r + 1]",
      "    i = j = 0",
      "    k = l",
      "    while i < len(L) and j < len(R):",
      "        if L[i] <= R[j]:",
      "            a[k] = L[i]",
      "            i += 1",
      "        else:",
      "            a[k] = R[j]",
      "            j += 1",
      "        k += 1",
      "    while i < len(L):",
      "        a[k] = L[i]",
      "        i += 1",
      "        k += 1",
      "    while j < len(R):",
      "        a[k] = R[j]",
      "        j += 1",
      "        k += 1",
      "",
      "def merge_sort(a, l, r):",
      "    if l < r:",
      "        m = (l + r) // 2",
      "        merge_sort(a, l, m)",
      "        merge_sort(a, m + 1, r)",
      "        merge(a, l, m, r)"
    ]
  },
  heap: {
    cpp: [
      "void heapify(vector<int>& a, int n, int i) {",
      "  int largest = i;",
      "  int l = 2 * i + 1;",
      "  int r = 2 * i + 2;",
      "  if (l < n && a[l] > a[largest]) largest = l;",
      "  if (r < n && a[r] > a[largest]) largest = r;",
      "  if (largest != i) {",
      "    swap(a[i], a[largest]);",
      "    heapify(a, n, largest);",
      "  }",
      "}",
      "",
      "void heapSort(vector<int>& a, int n) {",
      "  for (int i = n / 2 - 1; i >= 0; i--) {",
      "    heapify(a, n, i);",
      "  }",
      "  for (int i = n - 1; i > 0; i--) {",
      "    swap(a[0], a[i]);",
      "    heapify(a, i, 0);",
      "  }",
      "}"
    ],
    py: [
      "def heapify(a, n, i):",
      "    largest = i",
      "    l = 2 * i + 1",
      "    r = 2 * i + 2",
      "    if l < n and a[l] > a[largest]:",
      "        largest = l",
      "    if r < n and a[r] > a[largest]:",
      "        largest = r",
      "    if largest != i:",
      "        a[i], a[largest] = a[largest], a[i]",
      "        heapify(a, n, largest)",
      "",
      "def heap_sort(a):",
      "    n = len(a)",
      "    for i in range(n // 2 - 1, -1, -1):",
      "        heapify(a, n, i)",
      "    for i in range(n - 1, 0, -1):",
      "        a[0], a[i] = a[i], a[0]",
      "        heapify(a, i, 0)"
    ]
  },
  radix: {
    cpp: [
      "void countByExp(vector<int>& a, int exp) {",
      "  int n = (int)a.size();",
      "  int cnt[10] = {0};",
      "  vector<int> out(n);",
      "  for (int i = 0; i < n; i++) cnt[(a[i] / exp) % 10]++;",
      "  for (int d = 1; d < 10; d++) cnt[d] += cnt[d - 1];",
      "  for (int i = n - 1; i >= 0; i--) {",
      "    int dig = (a[i] / exp) % 10;",
      "    out[--cnt[dig]] = a[i];",
      "  }",
      "  a = out;",
      "}",
      "",
      "void radixSort(vector<int>& a) {",
      "  int mx = *max_element(a.begin(), a.end());",
      "  for (int exp = 1; mx / exp > 0; exp *= 10) {",
      "    countByExp(a, exp);",
      "  }",
      "}"
    ],
    py: [
      "def count_by_exp(a, exp):",
      "    n = len(a)",
      "    cnt = [0] * 10",
      "    out = [0] * n",
      "    for x in a:",
      "        cnt[(x // exp) % 10] += 1",
      "    for d in range(1, 10):",
      "        cnt[d] += cnt[d - 1]",
      "    for i in range(n - 1, -1, -1):",
      "        dig = (a[i] // exp) % 10",
      "        cnt[dig] -= 1",
      "        out[cnt[dig]] = a[i]",
      "    a[:] = out",
      "",
      "def radix_sort(a):",
      "    mx = max(a)",
      "    exp = 1",
      "    while mx // exp > 0:",
      "        count_by_exp(a, exp)",
      "        exp *= 10"
    ]
  }
};

const ALGO_META = {
  bubble: {
    name: "Bubble Sort",
    sub: "Sắp xếp nổi bọt",
    subEn: "Adjacent swaps",
    tabSub: "Nổi bọt",
    tabSubEn: "Adjacent swap",
    passLabelTitle: "LƯỢT",
    passLabelTitleEn: "PASS",
    compareLabelTitle: "SO SÁNH",
    compareLabelTitleEn: "COMPARISONS",
    swapLabelTitle: "ĐỔI CHỖ",
    swapLabelTitleEn: "SWAPS",
    mechanism: "So sánh cặp kề",
    mechanismEn: "Adjacent compare",
    convention: "1 lần đổi chỗ cặp kề cập nhật 2 vị trí trên mảng chính = +2 ghi dữ liệu.",
    conventionEn: "1 adjacent swap updates 2 main-array positions = +2 writes.",
    best: "O(n)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    stable: true,
    stableLabel: "Ổn định",
    stableLabelEn: "Stable",
    idea: "Xét từng cặp kề nhau (j, j+1), đổi chỗ trực tiếp khi a[j] > a[j+1] để đẩy phần tử lớn dần về cuối; dừng sớm nếu lượt không có đổi chỗ.",
    ideaEn: "Compare adjacent pairs (j, j+1) and swap immediately when a[j] > a[j+1]; stop early if a pass has no swaps.",
    complexity: "Tốt nhất O(n) khi mảng đã có thứ tự (dừng sớm sau 1 lượt); trung bình và xấu nhất O(n²).",
    complexityEn: "Best O(n) on already-sorted input (early exit after 1 pass); average and worst O(n²).",
    spaceDetail: "O(1): chỉ dùng vài biến chỉ số, cờ swapped và biến tạm khi đổi chỗ.",
    spaceDetailEn: "O(1): uses constant auxiliary memory for indices, a flag, and a swap temp.",
    reason: "Ổn định vì chỉ đổi chỗ khi a[j] > a[j + 1] (không đổi chỗ khi bằng nhau).",
    reasonEn: "Stable because swaps occur only when a[j] > a[j + 1], keeping equal elements in order.",
    why: "Phù hợp để minh họa trực quan trên mảng nhỏ hoặc dữ liệu gần có thứ tự.",
    whyEn: "Good for small-array visualization or nearly sorted data."
  },
  selection: {
    name: "Selection Sort",
    sub: "Sắp xếp chọn",
    subEn: "Select minimum",
    tabSub: "Chọn",
    tabSubEn: "Select min",
    passLabelTitle: "LƯỢT",
    passLabelTitleEn: "PASS",
    compareLabelTitle: "SO SÁNH",
    compareLabelTitleEn: "COMPARISONS",
    swapLabelTitle: "ĐỔI CHỖ",
    swapLabelTitleEn: "SWAPS",
    mechanism: "So sánh cặp",
    mechanismEn: "Pairwise compare",
    convention: "1 lần đổi chỗ cập nhật 2 vị trí trên mảng chính = +2 ghi dữ liệu.",
    conventionEn: "1 swap updates 2 main-array positions = +2 writes.",
    best: "O(n²)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    stable: false,
    stableLabel: "Không ổn định",
    stableLabelEn: "Unstable",
    idea: "Ở mỗi lượt i, giữ mốc min tại đầu đoạn chưa sắp xếp, quét tìm phần tử nhỏ nhất trên đoạn [i..n - 1] rồi đổi chỗ đưa về vị trí i.",
    ideaEn: "In pass i, track min across [i..n - 1] and swap the true minimum into index i.",
    complexity: "Luôn O(n²) ở mọi trường hợp vì mỗi lượt đều quét hết đoạn chưa sắp xếp còn lại.",
    complexityEn: "Always O(n²) across best, average, and worst cases because each pass scans the remaining unsorted range.",
    spaceDetail: "O(1): sắp xếp tại chỗ, không cấp phát thêm mảng phụ theo n.",
    spaceDetailEn: "O(1): sorts in-place with constant extra variables.",
    reason: "Không ổn định vì đổi chỗ giữa vị trí i và vị trí nhỏ nhất ở xa nhau có thể làm đảo thứ tự phần tử trùng.",
    reasonEn: "Unstable because swapping non-adjacent positions can reorder equal elements.",
    why: "Phù hợp cho mảng nhỏ khi cần số lần đổi chỗ ít (tối đa n - 1 lần đổi chỗ).",
    whyEn: "Useful on small arrays when minimizing swaps (at most n - 1 swaps) is desired."
  },
  insertion: {
    name: "Insertion Sort",
    sub: "Sắp xếp chèn",
    subEn: "Insert into sorted prefix",
    tabSub: "Chèn",
    tabSubEn: "Insert key",
    passLabelTitle: "LẦN CHÈN",
    passLabelTitleEn: "INSERTION",
    compareLabelTitle: "SO SÁNH",
    compareLabelTitleEn: "COMPARISONS",
    swapLabelTitle: "DỊCH CHUYỂN",
    swapLabelTitleEn: "SHIFTS",
    mechanism: "So sánh cặp",
    mechanismEn: "Pairwise compare",
    convention: "Mỗi lần dịch phải a[j+1] = a[j] = +1 dịch chuyển và +1 ghi; đặt key vào a[j+1] = +1 ghi.",
    conventionEn: "Each right shift a[j+1] = a[j] = +1 shift and +1 write; placing key at a[j+1] = +1 write.",
    best: "O(n)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    stable: true,
    stableLabel: "Ổn định",
    stableLabelEn: "Stable",
    idea: "Lấy phần tử a[i] làm khóa (key), dịch các phần tử lớn hơn key ở đoạn trước sang phải 1 vị trí rồi chèn key vào đúng chỗ.",
    ideaEn: "Take a[i] as key, shift larger elements in the sorted left prefix one slot right, and insert key into the open spot.",
    complexity: "Tốt nhất O(n) trên mảng đã xếp; trung bình và xấu nhất O(n²) trên mảng ngược chiều.",
    complexityEn: "Best O(n) on sorted input; average and worst O(n²) on reverse-sorted input.",
    spaceDetail: "O(1): chỉ dùng biến khóa key và các biến chỉ số i, j.",
    spaceDetailEn: "O(1): uses only the key variable and loop indices i, j.",
    reason: "Ổn định vì chỉ dịch khi a[j] > key, giữ nguyên thứ tự các phần tử bằng nhau.",
    reasonEn: "Stable because shifting happens only when a[j] > key, preserving equal elements.",
    why: "Rất tốt cho mảng nhỏ, mảng gần có thứ tự hoặc dữ liệu đến từng phần tử.",
    whyEn: "Well-suited for small arrays, nearly sorted data, or incremental input."
  },
  quick: {
    name: "Quick Sort",
    sub: "Sắp xếp nhanh",
    subEn: "Partition around pivot",
    tabSub: "Nhanh",
    tabSubEn: "Pivot partition",
    passLabelTitle: "PHÂN HOẠCH",
    passLabelTitleEn: "PARTITION",
    compareLabelTitle: "SO SÁNH",
    compareLabelTitleEn: "COMPARISONS",
    swapLabelTitle: "ĐỔI CHỖ",
    swapLabelTitleEn: "SWAPS",
    mechanism: "So sánh cặp",
    mechanismEn: "Pairwise compare",
    convention: "1 lần đổi chỗ cập nhật 2 vị trí trên mảng chính = +2 ghi dữ liệu (trực quan dùng phân hoạch Lomuto).",
    conventionEn: "1 swap updates 2 main-array positions = +2 writes (visualizer uses Lomuto partition).",
    best: "O(n log n)",
    avg: "O(n log n)",
    worst: "O(n²)",
    space: "O(log n)",
    stable: false,
    stableLabel: "Không ổn định",
    stableLabelEn: "Unstable",
    idea: "Chọn chốt (pivot), đưa các phần tử nhỏ hơn hoặc bằng chốt về bên trái, đưa chốt vào vị trí đúng rồi đệ quy hai nhánh trái và phải.",
    ideaEn: "Choose a pivot, place elements <= pivot on the left, put pivot in its final spot, and recurse on left and right subarrays.",
    complexity: "Tốt nhất và trung bình O(n log n); xấu nhất O(n²) ở Lomuto khi mảng đã xếp, giảm dần hoặc toàn trùng.",
    complexityEn: "Best and average O(n log n); Lomuto worst O(n²) on sorted, descending, or all-equal arrays.",
    spaceDetail: "O(log n) ngăn xếp đệ quy trung bình (tối đa O(n) khi suy biến; bản Benchmark dùng Random 3-way khử đệ quy).",
    spaceDetailEn: "O(log n) average call stack (up to O(n) on degenerate split; benchmark uses iterative Random 3-way).",
    reason: "Không ổn định vì hoán vị trong quá trình phân hoạch có thể đổi thứ tự tương đối của các phần tử bằng nhau.",
    reasonEn: "Unstable because partitioning swaps can change relative order of equal values.",
    why: "Nhanh trên thực tế cho tập dữ liệu lớn trong bộ nhớ khi chọn chốt hợp lý.",
    whyEn: "Fast in practice on large in-memory arrays with good pivot selection."
  },
  merge: {
    name: "Merge Sort",
    sub: "Sắp xếp trộn",
    subEn: "Divide and merge",
    tabSub: "Trộn",
    tabSubEn: "Merge sort",
    passLabelTitle: "LẦN TRỘN",
    passLabelTitleEn: "MERGE",
    compareLabelTitle: "SO SÁNH",
    compareLabelTitleEn: "COMPARISONS",
    swapLabelTitle: "ĐỔI CHỖ",
    swapLabelTitleEn: "SWAPS",
    mechanism: "So sánh cặp",
    mechanismEn: "Pairwise compare",
    convention: "Mỗi lần ghi phần tử đã chọn vào mảng chính a[k] = +1 ghi dữ liệu (không đổi chỗ cặp).",
    conventionEn: "Each write into main array a[k] = +1 write (no pairwise swaps).",
    best: "O(n log n)",
    avg: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)",
    stable: true,
    stableLabel: "Ổn định",
    stableLabelEn: "Stable",
    idea: "Chia đôi mảng tới khi còn đoạn 1 phần tử, sau đó trộn từng cặp đoạn con đã có thứ tự thành đoạn lớn hơn có thứ tự.",
    ideaEn: "Split ranges in half down to size 1, then merge sorted halves back into ordered ranges.",
    complexity: "Luôn O(n log n) ở mọi trường hợp vì mảng luôn được chia đôi đều đặn.",
    complexityEn: "Always O(n log n) in best, average, and worst cases due to balanced halving.",
    spaceDetail: "O(n): cần thêm mảng phụ để lưu và trộn các đoạn con.",
    spaceDetailEn: "O(n): uses auxiliary memory to hold and merge subarrays.",
    reason: "Ổn định vì khi hai phần tử bằng nhau (L[i] <= R[j]), thuật toán chọn bên trái trước.",
    reasonEn: "Stable because on L[i] <= R[j] it takes from the left half first.",
    why: "Khi cần đảm bảo O(n log n) mọi trường hợp và giữ tính ổn định.",
    whyEn: "When guaranteed O(n log n) time and stability are required."
  },
  heap: {
    name: "Heap Sort",
    sub: "Sắp xếp vun đống",
    subEn: "Max-Heap sort",
    tabSub: "Vun đống",
    tabSubEn: "Max-Heap",
    passLabelTitle: "LẦN VUN",
    passLabelTitleEn: "HEAPIFY CALLS",
    compareLabelTitle: "SO SÁNH",
    compareLabelTitleEn: "COMPARISONS",
    swapLabelTitle: "ĐỔI CHỖ",
    swapLabelTitleEn: "SWAPS",
    mechanism: "So sánh cặp",
    mechanismEn: "Pairwise compare",
    convention: "1 lần đổi chỗ cập nhật 2 vị trí trên mảng chính = +2 ghi dữ liệu.",
    conventionEn: "1 swap updates 2 main-array positions = +2 writes.",
    best: "O(n log n)",
    avg: "O(n log n)",
    worst: "O(n log n)",
    space: "O(1)",
    stable: false,
    stableLabel: "Không ổn định",
    stableLabelEn: "Unstable",
    idea: "Xây cấu trúc Max-Heap (cha lớn hơn hoặc bằng con), sau đó lặp lại đưa phần tử lớn nhất ở gốc a[0] về cuối vùng chưa xếp và vun lại đống.",
    ideaEn: "Build a Max-Heap (parent >= children), then repeatedly swap root a[0] to the end of the unsorted range and heapify.",
    complexity: "Luôn O(n log n) ở mọi trường hợp vì chiều cao cây heap là O(log n) và lặp n lần.",
    complexityEn: "Always O(n log n) across all cases because heap height is O(log n) over n extractions.",
    spaceDetail: "O(1): thao tác trực tiếp trên mảng với bộ nhớ phụ hằng số.",
    spaceDetailEn: "O(1): operates in-place on the array with constant extra memory.",
    reason: "Không ổn định vì đưa phần tử cuối đống lên gốc rồi hạ vun có thể đổi thứ tự phần tử trùng.",
    reasonEn: "Unstable because moving the last heap item to root and sifting down can reorder duplicates.",
    why: "Khi cần đảm bảo O(n log n) mọi trường hợp và bộ nhớ phụ O(1).",
    whyEn: "When guaranteed O(n log n) time and O(1) extra space are needed."
  },
  radix: {
    name: "Radix Sort",
    sub: "Sắp xếp theo chữ số",
    subEn: "LSD digit sort",
    tabSub: "Cơ số",
    tabSubEn: "By digits",
    passLabelTitle: "HÀNG SỐ",
    passLabelTitleEn: "DIGIT EXP",
    compareLabelTitle: "SO SÁNH",
    compareLabelTitleEn: "COMPARISONS",
    swapLabelTitle: "ĐỔI CHỖ",
    swapLabelTitleEn: "SWAPS",
    mechanism: "Theo chữ số",
    mechanismEn: "Digit-based",
    convention: "Xếp theo từng chữ số (không so sánh cặp khóa); mỗi lần ghi phần tử vào mảng chính a[i] = +1 ghi dữ liệu.",
    conventionEn: "Sorts by digit place without pairwise key comparisons; each write into main array a[i] = +1 write.",
    best: "O(d · (n + k))",
    avg: "O(d · (n + k))",
    worst: "O(d · (n + k))",
    space: "O(n + k)",
    stable: true,
    stableLabel: "Ổn định",
    stableLabelEn: "Stable",
    idea: "Sắp xếp ổn định từng lượt theo từng hàng chữ số từ hàng đơn vị (exp = 1) lên hàng cao hơn cho đến khi hết chữ số của số lớn nhất.",
    ideaEn: "Stably sort pass by pass from least significant digit (exp = 1) up to the highest digit of the maximum value.",
    complexity: "O(d · (n + k)) với d là số chữ số lớn nhất và k = 10.",
    complexityEn: "O(d · (n + k)) where d is max digit count and k = 10.",
    spaceDetail: "O(n + k): dùng mảng phụ kích thước n để xếp ổn định và mảng đếm 10 chữ số.",
    spaceDetailEn: "O(n + k): uses an output array of size n for stable ordering plus a 10-bucket count array.",
    reason: "Ổn định vì duyệt ngược từ cuối mảng khi đặt vào mảng tạm, giữ nguyên thứ tự các phần tử cùng chữ số.",
    reasonEn: "Stable because iterating backward when placing items preserves relative order within each digit.",
    why: "Tập số nguyên lớn có ít chữ số (hỗ trợ cả số âm bằng cách tách/đảo dấu).",
    whyEn: "Large integer datasets with small digit counts (supports negatives via sign separation)."
  }
};

function buildQuickPairComparison(currKey, otherKey) {
  const curr = ALGO_META[currKey];
  const other = ALGO_META[otherKey];
  const isEn = appSettings.lang === "en";

  if (currKey === "radix" || otherKey === "radix") {
    const isCurrRadix = currKey === "radix";
    const rAlgo = isCurrRadix ? curr : other;
    const cAlgo = isCurrRadix ? other : curr;

    if (isEn) {
      return {
        diffWay: `${rAlgo.name} groups items stably by digit place without pairwise comparisons, while ${cAlgo.name} compares elements directly.`,
        currEdge: isCurrRadix
          ? `${rAlgo.name} fits large integer arrays when digit count d is small.`
          : `${cAlgo.name} handles floats, arbitrary objects, and custom comparators.`,
        otherEdge: isCurrRadix
          ? `${cAlgo.name} works across general data types without digit-based buckets.`
          : `${rAlgo.name} scales linearly with n on integers with few digits.`,
        shortSpeech: `${cAlgo.name} compares element pairs directly, whereas ${rAlgo.name} sorts by digit place.`
      };
    }

    return {
      diffWay: `${rAlgo.name} xếp theo từng hàng chữ số mà không so sánh cặp trực tiếp, còn ${cAlgo.name} so sánh trực tiếp hai phần tử.`,
      currEdge: isCurrRadix
        ? `${rAlgo.name} hợp với mảng số nguyên lớn có ít chữ số.`
        : `${cAlgo.name} dùng được cho số thực, dữ liệu phức tạp và tiêu chí so sánh riêng.`,
      otherEdge: isCurrRadix
        ? `${cAlgo.name} không phụ thuộc vào số chữ số và không cần thùng đếm theo chữ số.`
        : `${rAlgo.name} chạy nhanh theo n trên số nguyên có ít chữ số.`,
      shortSpeech: `${cAlgo.name} so sánh trực tiếp các phần tử, còn ${rAlgo.name} phân loại theo từng hàng chữ số.`
    };
  }

  if (isEn) {
    return {
      diffWay: `${curr.name} (${curr.subEn}) and ${other.name} (${other.subEn}) differ in how they pick elements, compare values, and move items.`,
      currEdge: `${curr.name} fits when ${curr.avg} average time, ${curr.space} space, and ${curr.stable ? "stable" : "unstable"} behavior suit the input.`,
      otherEdge: `${other.name} fits when ${other.avg} average time, ${other.space} space, and ${other.stable ? "stable" : "unstable"} behavior suit better.`,
      shortSpeech: `${curr.name} and ${other.name} balance time, extra space, and stability differently.`
    };
  }

  return {
    diffWay: `${curr.name} (${curr.sub}) và ${other.name} (${other.sub}) khác nhau ở cách chọn phần tử, đối chiếu giá trị và cách dịch chuyển phần tử.`,
    currEdge: `${curr.name} hợp khi cần độ phức tạp trung bình ${curr.avg}, bộ nhớ phụ ${curr.space} và tính ${curr.stable ? "ổn định" : "không ổn định"}.`,
    otherEdge: `${other.name} hợp hơn khi cần độ phức tạp trung bình ${other.avg}, bộ nhớ phụ ${other.space} và tính ${curr.stable ? "ổn định" : "không ổn định"}.`,
    shortSpeech: `${curr.name} và ${other.name} khác nhau về cách di chuyển phần tử và sự đánh đổi giữa tốc độ, bộ nhớ phụ và tính ổn định.`
  };
}

const FLOWCHARTS = {
  bubble: {
    start: "Bắt đầu (a, n)",
    init: "i ← 0; swapped ← false",
    outerCond: "i < n - 1?",
    cond: "a[j] > a[j + 1]?",
    yesBranch: "swap(a[j], a[j+1]); swapped ← true",
    noBranch: "Giữ nguyên vị trí",
    outerStep: "if !swapped: dừng; i ← i + 1",
    end: "Kết thúc (mảng đã xếp)"
  },
  selection: {
    start: "Bắt đầu (a, n)",
    init: "i ← 0",
    outerCond: "i < n - 1?",
    cond: "a[j] < a[minIdx]?",
    yesBranch: "minIdx ← j",
    noBranch: "Giữ minIdx",
    outerStep: "if minIdx ≠ i: swap(a[i], a[minIdx]); i++",
    end: "Kết thúc (mảng đã xếp)"
  },
  insertion: {
    start: "Bắt đầu (a, n)",
    init: "i ← 1",
    outerCond: "i < n?",
    cond: "j ≥ 0 và a[j] > key?",
    yesBranch: "a[j + 1] ← a[j]; j ← j - 1",
    noBranch: "Thoát vòng dịch",
    outerStep: "a[j + 1] ← key; i ← i + 1",
    end: "Kết thúc (mảng đã xếp)"
  },
  quick: {
    start: "quickSort(a, low, high)",
    init: "pivot ← a[high]; i ← low - 1",
    outerCond: "low < high?",
    cond: "a[j] ≤ pivot?",
    yesBranch: "i ← i + 1; swap(a[i], a[j])",
    noBranch: "Bỏ qua",
    outerStep: "swap(a[i+1], a[high]); đệ quy 2 nhánh",
    end: "Kết thúc phân hoạch"
  },
  merge: {
    start: "mergeSort(a, l, r)",
    init: "m ← (l + r) / 2; tách L, R",
    outerCond: "l < r?",
    cond: "L[i] ≤ R[j]?",
    yesBranch: "a[k] ← L[i]; i++; k++",
    noBranch: "a[k] ← R[j]; j++; k++",
    outerStep: "Ghi nốt phần dư; trả mảng trộn",
    end: "Kết thúc trộn"
  },
  heap: {
    start: "heapSort(a, n)",
    init: "Xây Max-Heap (i = n/2-1 .. 0)",
    outerCond: "i > 0?",
    cond: "Con > cha (heapify)?",
    yesBranch: "Đổi chỗ cha-con; hạ vun tiếp",
    noBranch: "Giữ cấu trúc Heap",
    outerStep: "swap(a[0], a[i]); i ← i - 1",
    end: "Kết thúc Heap Sort"
  },
  radix: {
    start: "radixSort(a, n)",
    init: "mx ← max(a); exp ← 1",
    outerCond: "mx / exp > 0?",
    cond: "Còn phần tử (i ≥ 0)?",
    yesBranch: "Xếp ổn định vào out[]",
    noBranch: "Hoàn tất 1 lượt chữ số",
    outerStep: "a ← out; exp ← exp * 10",
    end: "Kết thúc Radix Sort"
  }
};

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function wrapFlowText(text, maxChars = 34) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (next.length <= maxChars) {
      line = next;
    } else {
      if (line) lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 2);
}

function renderSvgTextLines(x, centerY, lines, fill, fontSize = 11, fontWeight = "600") {
  const lineHeight = fontSize + 3;
  const startY = centerY - ((lines.length - 1) * lineHeight) / 2 + 3.5;
  return lines
    .map(
      (ln, idx) =>
        `<text x="${x}" y="${(startY + idx * lineHeight).toFixed(1)}" text-anchor="middle" fill="${fill}" font-size="${fontSize}" font-weight="${fontWeight}">${escapeXml(ln)}</text>`
    )
    .join("");
}

const PRESETS = {
  sample: [5, 2, 7, 3, 6, 1, 4],
  multidigit: [170, 45, 75, 90, 802, 24, 2, 66],
  desc: [18, 15, 12, 9, 7, 5, 3, 1],
  asc: [2, 4, 6, 8, 10, 12, 14, 16],
  dup: [7, 3, 7, 5, 3, 9, 7, 2],
  random: null,
  negative: [-6, 12, -2, 0, -15, 8, -2, 4],
  single: [42],
  equal: [5, 5, 5, 5, 5, 5]
};

const state = {
  mode: "visualize",
  algo: "bubble",
  compareTarget: "quick",
  lang: "cpp",
  array: [...PRESETS.sample],
  steps: [],
  stepIndex: 0,
  playing: false,
  timerId: null,
  rate: 1,
  speedSlider: 6,
  lastStats: { compare: -1, swap: -1, write: -1 }
};

const SETTINGS_STORAGE_KEY = "psortvis_settings_v1";

const appSettings = {
  theme: "dark",
  lang: "vi",
  activeTab: "custom"
};

function formatBigCount(num) {
  const locale = appSettings.lang === "en" ? "en-US" : "vi-VN";
  return Number(num || 0).toLocaleString(locale);
}

const UI_TEXT = {
  vi: {
    mainTitle: "P-SORTVIS — Trực Quan Hóa Thuật Toán Sắp Xếp",
    subTitle: "Mô phỏng từng bước, lưu đồ khối, mã C++/Python & đánh giá hiệu năng tới 1.000.000 phần tử",
    settingsBtn: "Cài đặt",
    modeViz: "Trực quan từng bước",
    modeBench: "Đánh giá quy mô lớn",
    dataTitle: "Chọn dữ liệu để thử",
    dataLimit: "0–16 số nguyên (-999..999)",
    applyBtn: "▶ Áp dụng",
    compareBtn: "⇄ So sánh với thuật toán khác",
    swapLabel: "ĐỔI CHỖ",
    writeLabel: "GHI DỮ LIỆU",
    speedLabel: "Tốc độ (1–10):",
    flowchartTitle: "Lưu đồ thuật toán",
    explainTitle: "Giải thích từng bước",
    varsTitle: "TRẠNG THÁI BIẾN",
    ideaTitle: "Ý tưởng thuật toán",
    codeTitle: "Mã minh họa",
    codeFootnote: "Dòng sáng tương ứng thao tác ở bước hiện tại.",
    theoryTitle: "Phân tích thuật toán",
    defComplexity: "ĐỘ PHỨC TẠP THỜI GIAN",
    defSpace: "ĐỘ PHỨC TẠP KHÔNG GIAN",
    defReason: "TÍNH ỔN ĐỊNH & CƠ CHẾ",
    defWhy: "KHI NÀO NÊN DÙNG",
    compBest: "Best",
    compAvg: "Average",
    compWorst: "Worst",
    compSpace: "Space",
    compMech: "Cơ chế",
    compStable: "Tính ổn định",
    legComparing: "Đang xét",
    legSwapping: "Đổi chỗ / ghi",
    legUnsorted: "Chưa xếp",
    legSorted: "Đã cố định",
    legPivot: "Chốt",
    legKey: "Khóa",
    stageScaleNote: "Chiều cao cột chuẩn hóa tương đối để dễ nhìn (kể cả số âm); giá trị thật hiển thị trực tiếp trên từng cột.",
    btnFirst: "⏮ Đầu",
    btnPrev: "◀ Lùi",
    btnPlay: "▶ Chạy",
    btnPause: "❚❚ Tạm dừng",
    btnNext: "Tiến ▶",
    btnLast: "Cuối ⏭",
    settingsTabCustom: "Tùy chỉnh",
    settingsTabInfo: "Thông tin & Trợ giúp",
    labelTheme: "Giao diện",
    choiceDark: "Tối",
    choiceLight: "Sáng",
    labelLang: "Ngôn ngữ",
    choiceVi: "Tiếng Việt",
    choiceEn: "English",
    helpTitle: "Hướng dẫn sử dụng",
    aboutTitle: "Giới thiệu P-SORTVIS",
    cmpCurrentPrefix: "Đang chọn:",
    cmpTargetLabel: "Đối chiếu với:",
    cmpNum1: "1. CÁCH LÀM KHÁC NHAU",
    cmpNum2: "2. KHI NÀO THUẬT TOÁN HIỆN TẠI PHÙ HỢP",
    cmpNum3: "3. KHI NÀO THUẬT TOÁN KIA PHÙ HỢP",
    cmpNum4: "4. TÓM TẮT",
    benchTitle: "Đánh giá quy mô lớn (100 – 1.000.000 phần tử)",
    benchMetricNote: "Đo thực tế trên mảng · Thời gian (ms) · Số phép toán",
    benchSizeLabel: "Số phần tử (n):",
    benchDistLabel: "Dạng dữ liệu:",
    benchRunBtn: "Chạy đánh giá",
    benchStopBtn: "⏹ Dừng",
    benchScopeBanner: (algoName) =>
      `Chạy thực tế đồng thời cả 7 thuật toán trên bản sao độc lập của cùng một mảng đầu vào (thuật toán đang chọn ở thanh trên: ${algoName} được tô nổi bật).`,
    benchSelectedBadge: "Đang chọn",
    benchFootnote:
      "Quy ước đo thực tế: (1) Mỗi thuật toán chạy trên bản sao độc lập của cùng mảng sinh ra theo kích thước n và dạng dữ liệu; với n ≥ 100.000 nhóm O(n²) tự bỏ qua để tránh treo trình duyệt. (2) 1 lần đổi chỗ (swap) cập nhật 2 vị trí mảng chính = +2 ghi; ở Insertion Sort, mỗi lần dịch phải a[j+1] = a[j] = +1 dịch chuyển và +1 ghi, cộng +1 ghi khi đặt key. (3) Merge Sort và Radix Sort chạy thuật toán thực tế và đếm số lần ghi phát sinh khi trộn/xếp chữ số (Radix Sort hỗ trợ cả số âm bằng tách/đảo dấu và không so sánh cặp khóa nên cột So sánh hiển thị —). (4) Quick Sort ở Benchmark dùng Random Pivot + phân hoạch 3 chiều + khử đệ quy để tránh suy biến ở 1.000.000 phần tử.",
    benchSkipped: "Bỏ qua do n ≥ 100.000",
    benchRunningChip: "Đang chạy...",
    benchQueuedChip: "Chờ lượt",
    benchSwapShort: "Đổi chỗ",
    benchShiftShort: "Dịch chuyển",
    benchWriteShort: "Ghi",
    benchParamChangedStale: (n, distLabel) =>
      `Đang hiển thị kết quả của lần chạy trước — nhấn "Chạy đánh giá" để cập nhật cho cấu hình mới (${formatBigCount(n)} phần tử · ${distLabel}).`,
    benchParamChangedEmpty: (n, distLabel) =>
      `Đã chọn cấu hình ${formatBigCount(n)} phần tử (${distLabel}) — nhấn "Chạy đánh giá" để bắt đầu đo cả 7 thuật toán.`,
    benchHeavyQuadraticHint: (n) =>
      `Đang chạy trên ${formatBigCount(n)} phần tử — nhóm O(n²) có thể mất vài giây, vui lòng đợi hoặc bấm "⏹ Dừng".`,
    benchWorkerRunning: (n) => `Đang chạy đánh giá cả 7 thuật toán (${formatBigCount(n)} phần tử) — bấm "⏹ Dừng" bất cứ lúc nào.`,
    benchWorkerStep: (name, idx, total) => `Đang chạy ${name} (${idx}/${total})...`,
    benchWorkerDone: (n) => `Hoàn tất chạy đánh giá cả 7 thuật toán trên ${formatBigCount(n)} phần tử.`,
    benchWorkerStopped: "Đã dừng đánh giá. Bạn có thể chọn cấu hình và bấm Chạy đánh giá.",
    helpItems: [
      "<strong>Dữ liệu:</strong> Chọn 1 trong 7 thuật toán, bấm dữ liệu mẫu hoặc nhập tối đa 16 số nguyên rồi bấm <strong>Áp dụng</strong>.",
      "<strong>Mô phỏng:</strong> Dùng <strong>Chạy / Tạm dừng</strong>, <strong>Lùi</strong>, <strong>Tiến</strong>, <strong>Đầu</strong>, <strong>Cuối</strong> và thanh điều chỉnh tốc độ.",
      "<strong>Cột &amp; nhãn:</strong> Nhãn trên cột hiển thị điều kiện đang xét và vị trí đích khi đổi chỗ, dịch chuyển hoặc ghi dữ liệu.",
      "<strong>Đánh giá quy mô lớn:</strong> Chuyển sang tab <strong>Đánh giá quy mô lớn</strong> để đo thời gian chạy và số phép toán của cả 7 thuật toán."
    ],
    aboutItems: [
      "<strong>Mục đích:</strong> Trực quan hóa từng bước thuật toán sắp xếp, lưu đồ khối, mã nguồn C++/Python và đánh giá hiệu năng trên tập dữ liệu lớn.",
      "<strong>So sánh:</strong> Số lần đối chiếu giá trị phần tử/điều kiện (với Radix Sort là — vì phân loại theo chữ số).",
      "<strong>Đổi chỗ / Dịch chuyển:</strong> Số lần hoán đổi cặp phần tử (1 đổi chỗ = +2 ghi) hoặc số lần dịch chuyển sang phải ở Insertion Sort (+1 dịch, +1 ghi mỗi lần dịch, +1 ghi khi đặt key).",
      "<strong>Ghi dữ liệu:</strong> Đếm số lần ghi giá trị vào mảng chính (và thao tác ghi của vùng tạm/chữ số ở chế độ đánh giá quy mô lớn)."
    ],
    projectMeta: [
      "<strong>Đề tài:</strong> P-SORTVIS — Trực quan hóa thuật toán sắp xếp",
      "<strong>Sinh viên thực hiện:</strong> Trần Quế Phương",
      "<strong>Lớp:</strong> DA24TTD",
      "<strong>MSSV:</strong> 110124154",
      "<strong>Trường:</strong> Đại học Trà Vinh"
    ],
    presets: {
      sample: "Mẫu",
      multidigit: "Nhiều chữ số",
      desc: "Giảm dần",
      asc: "Đã xếp",
      dup: "Có trùng",
      random: "Trộn đều",
      negative: "Số âm",
      single: "1 phần tử",
      equal: "Toàn trùng"
    }
  },
  en: {
    mainTitle: "P-SORTVIS — Sorting Algorithm Visualizer",
    subTitle: "Step-by-step simulation, flowcharts, C++/Python code & benchmarks up to 1,000,000 items",
    settingsBtn: "Settings",
    modeViz: "Visualizer",
    modeBench: "Benchmark",
    dataTitle: "Input data",
    dataLimit: "0–16 integers (-999..999)",
    applyBtn: "▶ Apply",
    compareBtn: "⇄ Compare algorithms",
    swapLabel: "SWAPS",
    writeLabel: "WRITES",
    speedLabel: "Speed (1–10):",
    flowchartTitle: "Flowchart",
    explainTitle: "Step explanation",
    varsTitle: "VARIABLES",
    ideaTitle: "Algorithm idea",
    codeTitle: "Code",
    codeFootnote: "Highlighted line matches the current step.",
    theoryTitle: "Algorithm analysis",
    defComplexity: "TIME COMPLEXITY",
    defSpace: "SPACE COMPLEXITY",
    defReason: "STABILITY & MECHANISM",
    defWhy: "WHEN TO USE",
    compBest: "Best",
    compAvg: "Average",
    compWorst: "Worst",
    compSpace: "Space",
    compMech: "Mechanism",
    compStable: "Stability",
    legComparing: "Inspecting",
    legSwapping: "Swap / Write",
    legUnsorted: "Unsorted",
    legSorted: "Placed / Sorted",
    legPivot: "Pivot",
    legKey: "Key",
    stageScaleNote: "Bar heights are relatively normalized for clear display (including negatives); exact values are shown on each bar.",
    btnFirst: "⏮ First",
    btnPrev: "◀ Prev",
    btnPlay: "▶ Run",
    btnPause: "❚❚ Pause",
    btnNext: "Next ▶",
    btnLast: "Last ⏭",
    settingsTabCustom: "Customize",
    settingsTabInfo: "Info & Help",
    labelTheme: "Theme",
    choiceDark: "Dark",
    choiceLight: "Light",
    labelLang: "Language",
    choiceVi: "Tiếng Việt",
    choiceEn: "English",
    helpTitle: "User guide",
    aboutTitle: "About P-SORTVIS",
    cmpCurrentPrefix: "Current:",
    cmpTargetLabel: "Compare with:",
    cmpNum1: "1. HOW THEY DIFFER",
    cmpNum2: "2. WHEN CURRENT FITS BETTER",
    cmpNum3: "3. WHEN THE OTHER FITS BETTER",
    cmpNum4: "4. SUMMARY",
    benchTitle: "Large-scale benchmark (100 – 1,000,000 items)",
    benchMetricNote: "Real array execution · Time (ms) · Operation counts",
    benchSizeLabel: "Array size (n):",
    benchDistLabel: "Distribution:",
    benchRunBtn: "Run benchmark",
    benchStopBtn: "⏹ Stop",
    benchScopeBanner: (algoName) =>
      `Runs all 7 algorithms on independent copies of the same generated array (currently selected algorithm above: ${algoName} is highlighted).`,
    benchSelectedBadge: "Selected",
    benchFootnote:
      "Measurement rules: (1) Each algorithm runs on its own copy of the generated array for size n and distribution; for n ≥ 100,000, O(n²) algorithms are skipped to avoid freezing the tab. (2) 1 swap updates 2 main-array positions = +2 writes; in Insertion Sort, each right shift a[j+1] = a[j] = +1 shift and +1 write, plus +1 write when placing key. (3) Merge Sort and Radix Sort execute real passes and count writes (Radix Sort supports negatives via sign separation and shows — for Comparisons because it groups by digit). (4) Benchmark Quick Sort uses Random Pivot + 3-way partition + iterative stack to avoid O(n²) degradation at 1,000,000 items.",
    benchSkipped: "Skipped for n ≥ 100,000",
    benchRunningChip: "Running...",
    benchQueuedChip: "Queued",
    benchSwapShort: "Swaps",
    benchShiftShort: "Shifts",
    benchWriteShort: "Writes",
    benchParamChangedStale: (n, distLabel) =>
      `Showing results from the previous run — click "Run benchmark" to update for (${formatBigCount(n)} items · ${distLabel}).`,
    benchParamChangedEmpty: (n, distLabel) =>
      `Selected ${formatBigCount(n)} items (${distLabel}) — click "Run benchmark" to run all 7 algorithms.`,
    benchHeavyQuadraticHint: (n) =>
      `Running on ${formatBigCount(n)} items — O(n²) algorithms may take a few seconds; wait or click "⏹ Stop".`,
    benchWorkerRunning: (n) => `Running all 7 algorithms (${formatBigCount(n)} items) — click "⏹ Stop" anytime.`,
    benchWorkerStep: (name, idx, total) => `Running ${name} (${idx}/${total})...`,
    benchWorkerDone: (n) => `Finished benchmarking all 7 algorithms on ${formatBigCount(n)} items.`,
    benchWorkerStopped: "Benchmark stopped. Select a setup and click Run benchmark.",
    helpItems: [
      "<strong>Data:</strong> Pick one of 7 algorithms, choose a preset or enter up to 16 integers, then click <strong>Apply</strong>.",
      "<strong>Playback:</strong> Use <strong>Run / Pause</strong>, <strong>Prev</strong>, <strong>Next</strong>, <strong>First</strong>, <strong>Last</strong>, and the speed slider.",
      "<strong>Bar labels:</strong> Labels on bars match each algorithm's pointers, comparisons, shifts, swaps, or writes.",
      "<strong>Benchmark:</strong> Switch to <strong>Benchmark</strong> to measure runtime and operations across all 7 algorithms."
    ],
    aboutItems: [
      "<strong>Purpose:</strong> Step-by-step sorting visualizer, flowcharts, C++/Python snippets, and large-scale benchmarks.",
      "<strong>Comparisons:</strong> Value/condition comparisons (shown as — for Radix Sort since it sorts by digit).",
      "<strong>Swaps / Shifts:</strong> Pairwise swaps (1 swap = +2 writes) or right shifts in Insertion Sort (+1 shift, +1 write per shift, +1 write placing key).",
      "<strong>Writes:</strong> Counts writes into the main array (and auxiliary/digit writes in benchmark mode)."
    ],
    projectMeta: [
      "<strong>Project:</strong> P-SORTVIS — Sorting Algorithm Visualizer",
      "<strong>Student:</strong> Trần Quế Phương",
      "<strong>Class:</strong> DA24TTD",
      "<strong>Student ID:</strong> 110124154",
      "<strong>University:</strong> Tra Vinh University"
    ],
    presets: {
      sample: "Sample",
      multidigit: "Multi-digit",
      desc: "Descending",
      asc: "Sorted",
      dup: "Duplicates",
      random: "Shuffled",
      negative: "Negative",
      single: "1 item",
      equal: "All equal"
    }
  }
};

let benchWorker = null;
let benchRunning = false;
let benchRunCounter = 0;
let benchRowsSnapshot = [];
let benchResultsStale = false;

const els = {
  modeViz: document.getElementById("mode-viz"),
  modeBench: document.getElementById("mode-bench"),
  vizView: document.getElementById("viz-view"),
  benchView: document.getElementById("bench-view"),
  algoTabs: Array.from(document.querySelectorAll(".algo-tab")),
  compBest: document.getElementById("comp-best"),
  compAvg: document.getElementById("comp-avg"),
  compWorst: document.getElementById("comp-worst"),
  compSpace: document.getElementById("comp-space"),
  compMech: document.getElementById("comp-mech"),
  compStable: document.getElementById("comp-stable"),
  compStableVal: document.getElementById("comp-stable-val"),
  presetBtns: Array.from(document.querySelectorAll(".preset-btn")),
  arrayInput: document.getElementById("array-input"),
  btnApply: document.getElementById("btn-apply"),
  inputError: document.getElementById("input-error"),
  stageAlgoName: document.getElementById("stage-algo-name"),
  stageAlgoSub: document.getElementById("stage-algo-sub"),
  btnOpenCompare: document.getElementById("btn-open-compare"),
  stepCounter: document.getElementById("step-counter"),
  kpiCompareLabel: document.getElementById("kpi-compare-label"),
  kpiCompare: document.getElementById("kpi-compare"),
  kpiSwapLabel: document.getElementById("kpi-swap-label"),
  kpiSwap: document.getElementById("kpi-swap"),
  kpiWrite: document.getElementById("kpi-write"),
  kpiPassLabel: document.getElementById("kpi-pass-label"),
  kpiPass: document.getElementById("kpi-pass"),
  kpiConvention: document.getElementById("kpi-convention"),
  pointerLane: document.getElementById("pointer-lane"),
  barsContainer: document.getElementById("bars-container"),
  moveBanner: document.getElementById("move-banner"),
  btnFirst: document.getElementById("btn-first"),
  btnPrev: document.getElementById("btn-prev"),
  btnPlay: document.getElementById("btn-play"),
  btnNext: document.getElementById("btn-next"),
  btnLast: document.getElementById("btn-last"),
  rateBtns: Array.from(document.querySelectorAll(".rate-btn")),
  stepScrubber: document.getElementById("step-scrubber"),
  speedSlider: document.getElementById("speed-slider"),
  speedValue: document.getElementById("speed-value"),
  flowchartTitle: document.getElementById("flowchart-title"),
  flowchartBox: document.getElementById("flowchart-box"),
  stepBadge: document.getElementById("step-badge"),
  stepHeading: document.getElementById("step-heading"),
  stepDesc: document.getElementById("step-desc"),
  varsContainer: document.getElementById("vars-container"),
  ideaText: document.getElementById("idea-text"),
  langCpp: document.getElementById("lang-cpp"),
  langPy: document.getElementById("lang-py"),
  codeViewer: document.getElementById("code-viewer"),
  defComplexity: document.getElementById("def-complexity"),
  defSpace: document.getElementById("def-space"),
  defReason: document.getElementById("def-reason"),
  defWhy: document.getElementById("def-why"),
  benchSize: document.getElementById("bench-size"),
  benchDist: document.getElementById("bench-dist"),
  btnRunBench: document.getElementById("btn-run-bench"),
  btnStopBench: document.getElementById("btn-stop-bench"),
  benchStatusBanner: document.getElementById("bench-status-banner"),
  benchResults: document.getElementById("bench-results"),
  compareModal: document.getElementById("compare-modal"),
  btnCloseCompare: document.getElementById("btn-close-compare"),
  compareModalTitle: document.getElementById("compare-modal-title"),
  compareCurrentName: document.getElementById("compare-current-name"),
  compareTargetSelect: document.getElementById("compare-target-select"),
  cmpDiffWay: document.getElementById("cmp-diff-way"),
  cmpCurrEdge: document.getElementById("cmp-curr-edge"),
  cmpOtherEdge: document.getElementById("cmp-other-edge"),
  cmpShortSpeech: document.getElementById("cmp-short-speech"),
  btnOpenSettings: document.getElementById("btn-open-settings"),
  btnCloseSettings: document.getElementById("btn-close-settings"),
  settingsModal: document.getElementById("settings-modal"),
  settingsTabCustom: document.getElementById("settings-tab-custom"),
  settingsTabInfo: document.getElementById("settings-tab-info"),
  settingsPanelCustom: document.getElementById("settings-panel-custom"),
  settingsPanelInfo: document.getElementById("settings-panel-info")
};

function loadSavedSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed.theme === "light" || parsed.theme === "dark") appSettings.theme = parsed.theme;
    if (parsed.lang === "vi" || parsed.lang === "en") appSettings.lang = parsed.lang;
    if (parsed.activeTab === "custom" || parsed.activeTab === "info") appSettings.activeTab = parsed.activeTab;
  } catch (_) {}
}

function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(appSettings));
  } catch (_) {}
}

function applyThemeSetting() {
  document.documentElement.setAttribute("data-theme", appSettings.theme);
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeChoice === appSettings.theme);
  });
  renderFlowchart();
}

function ensureStageScaleNote() {
  const t = UI_TEXT[appSettings.lang] || UI_TEXT.vi;
  let noteEl = document.getElementById("stage-scale-note");
  if (!noteEl && els.barsContainer && els.barsContainer.parentElement) {
    noteEl = document.createElement("div");
    noteEl.id = "stage-scale-note";
    noteEl.className = "stage-scale-note";
    els.barsContainer.parentElement.appendChild(noteEl);
  }
  if (noteEl) noteEl.textContent = t.stageScaleNote;
}

function ensureStopButton() {
  const t = UI_TEXT[appSettings.lang] || UI_TEXT.vi;
  let stopBtn = document.getElementById("btn-stop-bench");
  if (!stopBtn && els.btnRunBench && els.btnRunBench.parentElement) {
    stopBtn = document.createElement("button");
    stopBtn.type = "button";
    stopBtn.id = "btn-stop-bench";
    stopBtn.className = "btn-secondary-stop hidden";
    stopBtn.textContent = t.benchStopBtn;
    stopBtn.addEventListener("click", () => {
      stopBenchmarkWorker(t.benchWorkerStopped, true);
    });
    els.btnRunBench.parentElement.appendChild(stopBtn);
  }
  return stopBtn;
}

function ensureBenchmarkScopeNote() {
  if (!els.benchView) return;
  const t = UI_TEXT[appSettings.lang] || UI_TEXT.vi;
  const currAlgoName = ALGO_META[state.algo]?.name || "Bubble Sort";
  let scopeEl = document.getElementById("bench-scope-note");
  if (!scopeEl) {
    scopeEl = document.createElement("div");
    scopeEl.id = "bench-scope-note";
    scopeEl.className = "bench-scope-note";
    if (els.benchResults && els.benchResults.parentElement) {
      els.benchResults.parentElement.insertBefore(scopeEl, els.benchResults);
    }
  }
  scopeEl.textContent = t.benchScopeBanner(currAlgoName);
}

function getSelectedDistLabel() {
  if (!els.benchDist || !els.benchDist.selectedOptions.length) return "";
  return els.benchDist.selectedOptions[0].textContent.trim();
}

function applyBenchmarkStaticTexts() {
  const t = UI_TEXT[appSettings.lang] || UI_TEXT.vi;
  if (!els.benchView) return;

  const sizeLabel = els.benchSize ? els.benchSize.previousElementSibling : null;
  if (sizeLabel && sizeLabel.tagName === "LABEL") sizeLabel.textContent = t.benchSizeLabel;

  const distLabel = els.benchDist ? els.benchDist.previousElementSibling : null;
  if (distLabel && distLabel.tagName === "LABEL") distLabel.textContent = t.benchDistLabel;

  if (els.btnRunBench) {
    els.btnRunBench.style.minWidth = "136px";
    if (!benchRunning) els.btnRunBench.textContent = t.benchRunBtn;
  }

  const stopBtn = ensureStopButton();
  if (stopBtn) stopBtn.textContent = t.benchStopBtn;

  ensureBenchmarkScopeNote();

  const footEl = document.getElementById("label-bench-note");
  if (footEl) footEl.textContent = t.benchFootnote;

  if (benchRowsSnapshot.length) {
    renderBenchmarkRows(benchRowsSnapshot, "");
    if (benchResultsStale) {
      const n = Number(els.benchSize?.value || 0);
      setBenchStatusText(t.benchParamChangedStale(n, getSelectedDistLabel()));
    }
  }
}

function applyLanguageSetting() {
  const isEn = appSettings.lang === "en";
  const t = UI_TEXT[appSettings.lang] || UI_TEXT.vi;
  document.documentElement.lang = appSettings.lang;

  document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.langChoice === appSettings.lang);
  });

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText("header-main-title", t.mainTitle);
  setText("header-sub-title", t.subTitle);
  setText("header-settings-label", t.settingsBtn);
  setText("settings-modal-title", t.settingsBtn);
  setText("mode-viz", t.modeViz);
  setText("mode-bench", t.modeBench);
  setText("label-data-title", t.dataTitle);
  setText("label-data-limit", t.dataLimit);
  setText("btn-apply", t.applyBtn);
  setText("btn-open-compare", t.compareBtn);
  setText("kpi-write-label", t.writeLabel);
  setText("label-speed", t.speedLabel);
  setText("label-flowchart-title", t.flowchartTitle);
  setText("label-explain-title", t.explainTitle);
  setText("label-vars-title", t.varsTitle);
  setText("label-idea-title", t.ideaTitle);
  setText("label-code-title", t.codeTitle);
  setText("label-code-footnote", t.codeFootnote);
  setText("label-theory-title", t.theoryTitle);
  setText("label-def-complexity", t.defComplexity);
  setText("label-def-space", t.defSpace);
  setText("label-def-reason", t.defReason);
  setText("label-def-why", t.defWhy);

  setText("label-comp-best", t.compBest);
  setText("label-comp-avg", t.compAvg);
  setText("label-comp-worst", t.compWorst);
  setText("label-comp-space", t.compSpace);
  setText("label-comp-mech", t.compMech);
  setText("label-comp-stable", t.compStable);

  setText("leg-comparing", t.legComparing);
  setText("leg-swapping", t.legSwapping);
  setText("leg-unsorted", t.legUnsorted);
  setText("leg-sorted", t.legSorted);
  setText("leg-pivot", t.legPivot);
  setText("leg-key", t.legKey);

  setText("label-bench-title", t.benchTitle);
  setText("label-bench-sub", t.benchMetricNote);

  els.btnFirst.textContent = t.btnFirst;
  els.btnPrev.textContent = t.btnPrev;
  els.btnPlay.textContent = state.playing ? t.btnPause : t.btnPlay;
  els.btnNext.textContent = t.btnNext;
  els.btnLast.textContent = t.btnLast;

  if (els.settingsTabCustom) els.settingsTabCustom.textContent = t.settingsTabCustom;
  if (els.settingsTabInfo) els.settingsTabInfo.textContent = t.settingsTabInfo;
  setText("settings-label-theme", t.labelTheme);
  setText("settings-label-lang", t.labelLang);

  const darkBtn = document.querySelector('[data-theme-choice="dark"]');
  const lightBtn = document.querySelector('[data-theme-choice="light"]');
  if (darkBtn) darkBtn.textContent = t.choiceDark;
  if (lightBtn) lightBtn.textContent = t.choiceLight;

  const viBtn = document.querySelector('[data-lang-choice="vi"]');
  const enBtn = document.querySelector('[data-lang-choice="en"]');
  if (viBtn) viBtn.textContent = t.choiceVi;
  if (enBtn) enBtn.textContent = t.choiceEn;

  setText("help-card-title", t.helpTitle);
  setText("about-card-title", t.aboutTitle);

  const helpListEl = document.getElementById("help-card-list");
  if (helpListEl && Array.isArray(t.helpItems)) {
    helpListEl.innerHTML = t.helpItems.map((item) => `<li>${item}</li>`).join("");
  }

  const aboutListEl = document.getElementById("about-card-list");
  if (aboutListEl && Array.isArray(t.aboutItems)) {
    aboutListEl.innerHTML = t.aboutItems.map((item) => `<li>${item}</li>`).join("");
  }

  const metaLinesEl = document.getElementById("project-meta-lines");
  if (metaLinesEl && Array.isArray(t.projectMeta)) {
    metaLinesEl.innerHTML = t.projectMeta.map((line) => `<div>${line}</div>`).join("");
  }

  setText("compare-current-prefix", t.cmpCurrentPrefix);
  setText("compare-target-label", t.cmpTargetLabel);
  setText("cmp-num-1", t.cmpNum1);
  setText("cmp-num-2", t.cmpNum2);
  setText("cmp-num-3", t.cmpNum3);
  setText("cmp-num-4", t.cmpNum4);

  els.presetBtns.forEach((btn) => {
    const key = btn.dataset.preset;
    if (key && t.presets[key]) btn.textContent = t.presets[key];
  });

  els.algoTabs.forEach((tab) => {
    const meta = ALGO_META[tab.dataset.algo];
    const subSpan = tab.querySelector(".algo-tab-sub-label, .tab-text span");
    if (meta && subSpan) subSpan.textContent = isEn ? meta.tabSubEn : meta.tabSub;
  });

  ensureStageScaleNote();
  applyBenchmarkStaticTexts();
  renderComplexityAndMeta();
  renderAll();
}

function switchSettingsTab(tabKey) {
  appSettings.activeTab = tabKey;
  saveSettings();

  const isCustom = tabKey === "custom";
  if (els.settingsTabCustom) {
    els.settingsTabCustom.classList.toggle("active", isCustom);
    els.settingsTabCustom.setAttribute("aria-selected", String(isCustom));
  }
  if (els.settingsTabInfo) {
    els.settingsTabInfo.classList.toggle("active", !isCustom);
    els.settingsTabInfo.setAttribute("aria-selected", String(!isCustom));
  }
  if (els.settingsPanelCustom) els.settingsPanelCustom.classList.toggle("hidden", !isCustom);
  if (els.settingsPanelInfo) els.settingsPanelInfo.classList.toggle("hidden", isCustom);
}

function openSettingsModal() {
  stopPlayback();
  closeCompareModal();
  switchSettingsTab(appSettings.activeTab);
  if (els.settingsModal) els.settingsModal.classList.remove("hidden");
}

function closeSettingsModal() {
  if (els.settingsModal) els.settingsModal.classList.add("hidden");
}

function populateCompareTargetOptions() {
  const candidates = Object.keys(ALGO_META).filter((k) => k !== state.algo);
  if (!candidates.includes(state.compareTarget)) {
    state.compareTarget = candidates[0] || "quick";
  }
  els.compareTargetSelect.innerHTML = candidates
    .map((key) => `<option value="${key}">${ALGO_META[key].name}</option>`)
    .join("");
  els.compareTargetSelect.value = state.compareTarget;
}

function renderCompareModalContent() {
  const currMeta = ALGO_META[state.algo] || ALGO_META.bubble;
  const otherMeta = ALGO_META[state.compareTarget] || ALGO_META.quick;

  els.compareCurrentName.textContent = currMeta.name;
  els.compareModalTitle.textContent = `${currMeta.name} ⇄ ${otherMeta.name}`;

  const info = buildQuickPairComparison(state.algo, state.compareTarget);
  els.cmpDiffWay.textContent = info.diffWay;
  els.cmpCurrEdge.textContent = info.currEdge;
  els.cmpOtherEdge.textContent = info.otherEdge;
  els.cmpShortSpeech.textContent = info.shortSpeech;
}

function openCompareModal() {
  stopPlayback();
  closeSettingsModal();
  populateCompareTargetOptions();
  renderCompareModalContent();
  els.compareModal.classList.remove("hidden");
}

function closeCompareModal() {
  els.compareModal.classList.add("hidden");
}

function makeRandomArray(len = 7) {
  const arr = [];
  for (let i = 0; i < len; i++) {
    arr.push(Math.floor(Math.random() * 25) + 1);
  }
  return arr;
}

function parseInputArray(rawText) {
  const isEn = appSettings.lang === "en";
  if (!rawText || !rawText.trim()) return { values: [] };

  const parts = rawText
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length > 16) {
    return { error: isEn ? "Please enter at most 16 integers." : "Vui lòng nhập tối đa 16 số nguyên." };
  }

  const nums = [];
  for (const p of parts) {
    if (!/^-?\d+$/.test(p)) {
      return { error: isEn ? `"${p}" is not a valid integer.` : `Giá trị "${p}" không phải là số nguyên hợp lệ.` };
    }
    const val = Number(p);
    if (val < -999 || val > 999) {
      return { error: isEn ? `Value ${val} is outside -999..999.` : `Giá trị ${val} nằm ngoài khoảng -999 đến 999.` };
    }
    nums.push(val);
  }

  return { values: nums };
}

function showInputError(msg) {
  if (!els.inputError) return;
  if (!msg) {
    els.inputError.textContent = "";
    els.inputError.classList.add("hidden");
  } else {
    els.inputError.textContent = msg;
    els.inputError.classList.remove("hidden");
  }
}

function buildDuplicateTags(values) {
  const countMap = {};
  const totalMap = {};
  for (const v of values) totalMap[v] = (totalMap[v] || 0) + 1;
  const letters = "abcdefghijklmnopqrstuvwxyz";
  return values.map((v) => {
    const idx = countMap[v] || 0;
    countMap[v] = idx + 1;
    return totalMap[v] > 1 ? letters[idx % letters.length] : "";
  });
}

function createStepSnapshot(arr, stats, meta) {
  return {
    arr: [...arr],
    compare: stats.compare,
    swap: stats.swap,
    write: stats.write,
    passLabel: stats.passLabel,
    pointerIndex: meta.pointerIndex ?? null,
    indexMarkers: meta.indexMarkers && typeof meta.indexMarkers === "object" ? { ...meta.indexMarkers } : {},
    comparing: Array.isArray(meta.comparing) ? [...meta.comparing] : [],
    swapping: Array.isArray(meta.swapping) ? [...meta.swapping] : [],
    lifting: Array.isArray(meta.lifting) ? [...meta.lifting] : [],
    sorted: Array.isArray(meta.sorted) ? [...meta.sorted] : [],
    pivotIndex: meta.pivotIndex ?? null,
    keyIndex: meta.keyIndex ?? null,
    minIndex: meta.minIndex ?? null,
    cmpBadges: meta.cmpBadges && typeof meta.cmpBadges === "object" ? { ...meta.cmpBadges } : {},
    destBadges: meta.destBadges && typeof meta.destBadges === "object" ? { ...meta.destBadges } : {},
    moveNote: meta.moveNote || "",
    badge: meta.badge || "ĐANG CHẠY",
    heading: meta.heading || "",
    desc: meta.desc || "",
    vars: Array.isArray(meta.vars) ? [...meta.vars] : [],
    cppLine: meta.cppLine || 1,
    pyLine: meta.pyLine || 1
  };
}

function buildEmptyOrSingleSteps(inputArr, algoKey) {
  const a = [...inputArr];
  const n = a.length;
  const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };
  if (n === 0) {
    return [
      createStepSnapshot(a, stats, {
        badge: "MẢNG RỖNG",
        heading: "Mảng đầu vào rỗng (n = 0)",
        desc: "Không có phần tử nào để sắp xếp.",
        vars: ["n = 0", "compare = 0", "swap = 0", "write = 0"],
        sorted: [],
        cppLine: 1,
        pyLine: 1
      })
    ];
  }
  return [
    createStepSnapshot(a, stats, {
      badge: "HOÀN TẤT",
      heading: `Mảng có 1 phần tử (${a[0]} tại vị trí [0])`,
      desc: `Với n = 1, ${ALGO_META[algoKey]?.name || "thuật toán"} không cần so sánh hay di chuyển.`,
      vars: ["n = 1", `a[0] = ${a[0]}`, "compare = 0", "swap = 0", "write = 0"],
      sorted: [0],
      cppLine: 1,
      pyLine: 1
    })
  ];
}

function generateBubbleSteps(inputArr) {
  if (inputArr.length <= 1) return buildEmptyOrSingleSteps(inputArr, "bubble");
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };
  const sorted = new Set();

  steps.push(createStepSnapshot(a, stats, {
    badge: "KHỞI TẠO",
    heading: `Khởi tạo mảng gồm ${n} phần tử`,
    desc: `Mảng ban đầu: [${a.join(", ")}]. Bubble Sort đối chiếu từng cặp kề nhau (j, j+1) và đổi chỗ ngay khi a[j] > a[j+1].`,
    vars: [`n = ${n}`, `bound = ${n - 1}`],
    sorted: [],
    cppLine: 1,
    pyLine: 1
  }));

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    const bound = n - 1 - i;
    stats.passLabel = String(i + 1);

    for (let j = 0; j < bound; j++) {
      stats.compare += 1;
      const valLeft = a[j];
      const valRight = a[j + 1];

      if (valLeft > valRight) {
        a[j] = valRight;
        a[j + 1] = valLeft;
        stats.swap += 1;
        stats.write += 2;
        swapped = true;

        steps.push(createStepSnapshot(a, stats, {
          badge: "ĐỔI CHỖ CẶP KỀ",
          heading: `a[${j}] (${valLeft}) > a[${j + 1}] (${valRight}) → đổi chỗ cặp kề (+1 đổi chỗ, +2 ghi)`,
          desc: `Đưa ${valLeft} tiến sang [${j + 1}] và kéo ${valRight} về [${j}].`,
          pointerIndex: j,
          indexMarkers: { [j]: "j", [j + 1]: "j+1" },
          comparing: [j, j + 1],
          swapping: [j, j + 1],
          cmpBadges: { [j]: `${valLeft} > ${valRight}` },
          destBadges: { [j]: `← ${valRight}`, [j + 1]: `← ${valLeft}` },
          moveNote: `Đổi chỗ cặp kề: ${valLeft} ↔ ${valRight} tại [${j}] và [${j + 1}]`,
          sorted: [...sorted],
          vars: [`i = ${i}`, `j = ${j}`, `swapped = true`, `write = ${stats.write}`],
          cppLine: 6,
          pyLine: 7
        }));
      } else {
        steps.push(createStepSnapshot(a, stats, {
          badge: "ĐÚNG THỨ TỰ CẶP",
          heading: `Xét cặp kề a[${j}] (${valLeft}) và a[${j + 1}] (${valRight}) → giữ nguyên`,
          desc: `Vì ${valLeft} ≤ ${valRight}, cặp kề đã đúng chiều nên tiếp tục sang j + 1.`,
          pointerIndex: j,
          indexMarkers: { [j]: "j", [j + 1]: "j+1" },
          comparing: [j, j + 1],
          cmpBadges: { [j]: `${valLeft} ≤ ${valRight}` },
          sorted: [...sorted],
          vars: [`i = ${i}`, `j = ${j}`, `swapped = ${swapped}`],
          cppLine: 5,
          pyLine: 6
        }));
      }
    }

    sorted.add(bound);
    steps.push(createStepSnapshot(a, stats, {
      badge: "NỔI ĐẾN CUỐI",
      heading: `Cố định vị trí cuối lượt [${bound}] (giá trị ${a[bound]})`,
      desc: `Kết thúc lượt ${i + 1}, phần tử lớn nhất đoạn chưa xếp đã nổi về [${bound}].`,
      indexMarkers: { [bound]: "end" },
      sorted: [...sorted],
      vars: [`i = ${i}`, `bound = ${bound}`, `swapped = ${swapped}`],
      cppLine: 10,
      pyLine: 9
    }));

    if (!swapped) {
      steps.push(createStepSnapshot(a, stats, {
        badge: "DỪNG SỚM",
        heading: `Dừng sớm sau lượt ${i + 1} (swapped = false)`,
        desc: `Không có cặp kề nào đổi chỗ nên toàn bộ mảng đã có thứ tự.`,
        sorted: Array.from({ length: n }, (_, idx) => idx),
        vars: [`i = ${i}`, `swapped = false`],
        cppLine: 11,
        pyLine: 10
      }));
      break;
    }
  }

  steps.push(createStepSnapshot(a, stats, {
    badge: "HOÀN TẤT",
    heading: "Hoàn tất Bubble Sort",
    desc: `Kết quả: [${a.join(", ")}] — ${stats.compare} so sánh, ${stats.swap} đổi chỗ, ${stats.write} ghi.`,
    sorted: Array.from({ length: n }, (_, idx) => idx),
    vars: [`n = ${n}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
    cppLine: 14,
    pyLine: 10
  }));

  return steps;
}

function generateSelectionSteps(inputArr) {
  if (inputArr.length <= 1) return buildEmptyOrSingleSteps(inputArr, "selection");
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };
  const sorted = new Set();

  steps.push(createStepSnapshot(a, stats, {
    badge: "KHỞI TẠO",
    heading: `Khởi tạo mảng gồm ${n} phần tử`,
    desc: `Mảng ban đầu: [${a.join(", ")}]. Mỗi lượt đặt mốc min tại đầu đoạn chưa xếp, tìm giá trị nhỏ nhất thật sự rồi đổi chỗ 1 lần đưa về đầu lượt.`,
    vars: [`n = ${n}`, `i = 0`],
    sorted: [],
    cppLine: 1,
    pyLine: 1
  }));

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    stats.passLabel = String(i + 1);

    steps.push(createStepSnapshot(a, stats, {
      badge: `LƯỢT ${i + 1}`,
      heading: `Lượt ${i + 1}: đặt mốc minIdx = ${i} (giá trị ${a[minIdx]})`,
      desc: `Quét j từ [${i + 1}] đến [${n - 1}] để cập nhật vị trí phần tử nhỏ nhất minIdx.`,
      pointerIndex: i,
      indexMarkers: { [i]: "i", [minIdx]: "min" },
      minIndex: minIdx,
      sorted: [...sorted],
      vars: [`n = ${n}`, `i = ${i}`, `minIdx = ${minIdx}`, `minVal = ${a[minIdx]}`],
      cppLine: 3,
      pyLine: 4
    }));

    for (let j = i + 1; j < n; j++) {
      stats.compare += 1;
      const prevMinIdx = minIdx;
      const prevMinVal = a[prevMinIdx];
      const valJ = a[j];
      const isSmaller = valJ < prevMinVal;
      if (isSmaller) minIdx = j;

      steps.push(createStepSnapshot(a, stats, {
        badge: isSmaller ? "NEW MIN" : "KEEP MIN",
        heading: isSmaller
          ? `a[${j}] (${valJ}) < a[${prevMinIdx}] (${prevMinVal}) → cập nhật minIdx = ${j}`
          : `So sánh a[${j}] (${valJ}) với mốc a[${prevMinIdx}] (${prevMinVal}) → giữ minIdx = ${prevMinIdx}`,
        desc: isSmaller
          ? `Tìm được số nhỏ hơn mốc hiện tại [${prevMinIdx}] nên cập nhật minIdx = ${j}.`
          : `Không nhỏ hơn ${prevMinVal} nên giữ nguyên mốc minIdx tại [${prevMinIdx}].`,
        pointerIndex: j,
        indexMarkers: { [i]: "i", [j]: "j", [minIdx]: "min" },
        comparing: [j, prevMinIdx],
        minIndex: minIdx,
        cmpBadges: { [j]: isSmaller ? `${valJ} < ${prevMinVal}` : `${valJ} ≥ ${prevMinVal}` },
        sorted: [...sorted],
        vars: [`i = ${i}`, `j = ${j}`, `minIdx = ${minIdx}`, `minVal = ${a[minIdx]}`],
        cppLine: isSmaller ? 6 : 5,
        pyLine: isSmaller ? 7 : 6
      }));
    }

    if (minIdx !== i) {
      const valAtI = a[i];
      const valAtMin = a[minIdx];
      a[i] = valAtMin;
      a[minIdx] = valAtI;
      stats.swap += 1;
      stats.write += 2;

      steps.push(createStepSnapshot(a, stats, {
        badge: "ĐỔI CHỖ",
        heading: `Đổi chỗ ${valAtMin} tại [${minIdx}] với ${valAtI} tại [${i}] (+1 đổi chỗ, +2 ghi)`,
        desc: `Đưa giá trị nhỏ nhất ${valAtMin} về đầu lượt [${i}] và chuyển ${valAtI} sang [${minIdx}] (+2 ghi).`,
        pointerIndex: i,
        indexMarkers: { [i]: "i", [minIdx]: "min" },
        swapping: [i, minIdx],
        destBadges: { [i]: `← ${valAtMin}`, [minIdx]: `← ${valAtI}` },
        moveNote: `Đổi chỗ: ${valAtMin} (từ [${minIdx}]) ↔ ${valAtI} (từ [${i}])`,
        sorted: [...sorted],
        vars: [`i = ${i}`, `minIdx = ${minIdx}`, `a[${i}] = ${a[i]}`, `write = ${stats.write}`],
        cppLine: 10,
        pyLine: 9
      }));
    }

    sorted.add(i);
    steps.push(createStepSnapshot(a, stats, {
      badge: "CỐ ĐỊNH",
      heading: `Cố định vị trí [${i}] (giá trị ${a[i]})`,
      desc: minIdx === i
        ? `Phần tử nhỏ nhất ${a[i]} đã nằm sẵn tại [${i}].`
        : `Vị trí [${i}] đã cố định giá trị nhỏ nhất ${a[i]} của lượt ${i + 1}.`,
      indexMarkers: { [i]: "i" },
      sorted: [...sorted],
      vars: [`i = ${i}`, `fixedIdx = ${i}`],
      cppLine: 2,
      pyLine: 3
    }));
  }

  steps.push(createStepSnapshot(a, stats, {
    badge: "HOÀN TẤT",
    heading: "Hoàn tất Selection Sort",
    desc: `Kết quả: [${a.join(", ")}] — ${stats.compare} lần so sánh, ${stats.swap} lần đổi chỗ, ${stats.write} lần ghi.`,
    sorted: Array.from({ length: n }, (_, idx) => idx),
    vars: [`n = ${n}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
    cppLine: 13,
    pyLine: 9
  }));

  return steps;
}

function generateInsertionSteps(inputArr) {
  if (inputArr.length <= 1) return buildEmptyOrSingleSteps(inputArr, "insertion");
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };

  steps.push(createStepSnapshot(a, stats, {
    badge: "KHỞI TẠO",
    heading: `Khởi tạo mảng gồm ${n} phần tử`,
    desc: `Mảng ban đầu: [${a.join(", ")}]. Coi [0] đã xếp; mỗi lượt lấy key = a[i], dịch các phần tử lớn hơn sang phải rồi chèn key.`,
    vars: [`n = ${n}`, `sortedPrefix = [0..0]`],
    sorted: [0],
    cppLine: 1,
    pyLine: 1
  }));

  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;
    stats.passLabel = String(i);
    const prevSorted = Array.from({ length: i }, (_, idx) => idx);

    steps.push(createStepSnapshot(a, stats, {
      badge: `CHÈN ${i}`,
      heading: `Lần chèn ${i}: giữ khóa key = ${key} tại [${i}]`,
      desc: `So sánh ngược từ j = ${j} về 0 với khóa key = ${key}.`,
      pointerIndex: i,
      indexMarkers: { [j]: "j", [i]: "i" },
      lifting: [i],
      keyIndex: i,
      sorted: prevSorted,
      vars: [`i = ${i}`, `j = ${j}`, `key = ${key}`],
      cppLine: 3,
      pyLine: 3
    }));

    while (j >= 0) {
      stats.compare += 1;
      const shouldShift = a[j] > key;

      steps.push(createStepSnapshot(a, stats, {
        badge: "SO SÁNH",
        heading: shouldShift
          ? `a[${j}] (${a[j]}) > key (${key}) → dịch sang phải vào [${j + 1}]`
          : `a[${j}] (${a[j]}) ≤ key (${key}) → dừng dịch, chèn key vào [${j + 1}]`,
        desc: shouldShift
          ? `Vì ${a[j]} > ${key}, dịch ${a[j]} sang phải 1 ô đến [${j + 1}].`
          : `Vì ${a[j]} ≤ ${key}, đặt khóa key = ${key} vào vị trí [${j + 1}].`,
        pointerIndex: j,
        indexMarkers: { [j]: "j", [i]: "i" },
        comparing: [j],
        lifting: [i],
        keyIndex: i,
        cmpBadges: { [j]: shouldShift ? `${a[j]} > ${key}` : `${a[j]} ≤ ${key}` },
        destBadges: shouldShift ? { [j + 1]: `← ${a[j]}` } : { [j + 1]: `key=${key}` },
        moveNote: shouldShift ? `Sẽ dịch ${a[j]} từ [${j}] sang [${j + 1}]` : `Sẽ chèn key (${key}) vào [${j + 1}]`,
        sorted: prevSorted,
        vars: [`i = ${i}`, `j = ${j}`, `key = ${key}`],
        cppLine: 5,
        pyLine: 5
      }));

      if (!shouldShift) break;

      const movedVal = a[j];
      a[j + 1] = movedVal;
      stats.swap += 1;
      stats.write += 1;
      const targetIdx = j + 1;
      j -= 1;

      steps.push(createStepSnapshot(a, stats, {
        badge: "DỊCH PHẢI",
        heading: `Dịch ${movedVal} từ [${targetIdx - 1}] sang [${targetIdx}] (+1 dịch, +1 ghi)`,
        desc: `Ghi a[${targetIdx}] = ${movedVal} (tổng dịch chuyển = ${stats.swap}, tổng ghi = ${stats.write}).`,
        pointerIndex: targetIdx,
        indexMarkers: { ...(j >= 0 ? { [j]: "j" } : {}), [i]: "i" },
        swapping: [targetIdx],
        lifting: [i],
        keyIndex: i,
        destBadges: { [targetIdx]: `← ${movedVal}` },
        moveNote: `Đã dịch ${movedVal} sang [${targetIdx}]`,
        sorted: prevSorted,
        vars: [`i = ${i}`, `j = ${j}`, `key = ${key}`, `shift = ${stats.swap}`, `write = ${stats.write}`],
        cppLine: 6,
        pyLine: 6
      }));
    }

    const insertIndex = j + 1;
    a[insertIndex] = key;
    stats.write += 1;
    const doneSorted = Array.from({ length: i + 1 }, (_, idx) => idx);

    steps.push(createStepSnapshot(a, stats, {
      badge: "CHÈN KEY",
      heading: `Chèn khóa key = ${key} vào vị trí [${insertIndex}] (+1 ghi)`,
      desc: `Ghi a[${insertIndex}] = ${key} (tổng ghi = ${stats.write}); đoạn [0..${i}] đã có thứ tự.`,
      pointerIndex: insertIndex,
      indexMarkers: insertIndex === i ? { [i]: "i" } : { [insertIndex]: "pos", [i]: "i" },
      swapping: [insertIndex],
      destBadges: { [insertIndex]: `key=${key}` },
      moveNote: `Khóa ${key} đã nằm tại [${insertIndex}]`,
      sorted: doneSorted,
      vars: [`i = ${i}`, `insertIdx = ${insertIndex}`, `key = ${key}`, `write = ${stats.write}`],
      cppLine: 9,
      pyLine: 8
    }));
  }

  steps.push(createStepSnapshot(a, stats, {
    badge: "HOÀN TẤT",
    heading: "Hoàn tất Insertion Sort",
    desc: `Kết quả: [${a.join(", ")}] — ${stats.compare} lần so sánh, ${stats.swap} lần dịch chuyển, ${stats.write} lần ghi.`,
    sorted: Array.from({ length: n }, (_, idx) => idx),
    vars: [`n = ${n}`, `compare = ${stats.compare}`, `shift = ${stats.swap}`, `write = ${stats.write}`],
    cppLine: 11,
    pyLine: 8
  }));

  return steps;
}

function generateQuickSteps(inputArr) {
  if (inputArr.length <= 1) return buildEmptyOrSingleSteps(inputArr, "quick");
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };
  const sorted = new Set();
  let partCount = 0;

  steps.push(createStepSnapshot(a, stats, {
    badge: "KHỞI TẠO",
    heading: `Khởi tạo mảng gồm ${n} phần tử`,
    desc: `Mảng ban đầu: [${a.join(", ")}]. Phân hoạch Lomuto chọn pivot = a[high], gom phần tử ≤ pivot sang trái rồi đặt chốt vào vị trí chuẩn.`,
    vars: [`n = ${n}`, `low = 0`, `high = ${n - 1}`],
    sorted: [],
    cppLine: 14,
    pyLine: 11
  }));

  function partition(low, high) {
    partCount += 1;
    const pivotIdx = high;
    const pivot = a[pivotIdx];
    let i = low - 1;
    stats.passLabel = String(partCount);

    steps.push(createStepSnapshot(a, stats, {
      badge: `PHÂN HOẠCH ${partCount}`,
      heading: `Đoạn [${low}..${high}]: chọn chốt pivot = ${pivot} tại [${pivotIdx}]`,
      desc: `Duyệt j từ ${low} đến ${high - 1} để gom các phần tử ≤ ${pivot} sang trái.`,
      pointerIndex: pivotIdx,
      indexMarkers: { ...(i >= 0 ? { [i]: "i" } : {}), [low]: "j", [pivotIdx]: "pivot" },
      pivotIndex: pivotIdx,
      sorted: [...sorted],
      vars: [`part = ${partCount}`, `low = ${low}`, `high = ${high}`, `pivot = ${pivot}`, `i = ${i}`],
      cppLine: 2,
      pyLine: 2
    }));

    for (let j = low; j < high; j++) {
      stats.compare += 1;
      const lePivot = a[j] <= pivot;

      steps.push(createStepSnapshot(a, stats, {
        badge: "SO SÁNH",
        heading: lePivot
          ? `a[${j}] (${a[j]}) ≤ pivot (${pivot}) → đưa sang vùng trái`
          : `a[${j}] (${a[j]}) > pivot (${pivot}) → giữ vùng phải`,
        desc: lePivot
          ? `Vì ${a[j]} ≤ ${pivot}, tăng i và đổi chỗ a[i] với a[${j}].`
          : `Vì ${a[j]} > ${pivot}, giữ nguyên bên phải chốt.`,
        pointerIndex: j,
        indexMarkers: { ...(i >= 0 ? { [i]: "i" } : {}), [j]: "j", [pivotIdx]: "pivot" },
        comparing: [j],
        pivotIndex: pivotIdx,
        cmpBadges: { [j]: lePivot ? `${a[j]} ≤ ${pivot}` : `${a[j]} > ${pivot}` },
        sorted: [...sorted],
        vars: [`low = ${low}`, `high = ${high}`, `j = ${j}`, `i = ${i}`, `pivot = ${pivot}`],
        cppLine: 5,
        pyLine: 5
      }));

      if (lePivot) {
        i += 1;
        if (i !== j) {
          const valI = a[i];
          const valJ = a[j];
          a[i] = valJ;
          a[j] = valI;
          stats.swap += 1;
          stats.write += 2;

          steps.push(createStepSnapshot(a, stats, {
            badge: "ĐỔI CHỖ",
            heading: `Đổi chỗ ${valJ} tại [${j}] với ${valI} tại [${i}] (+1 đổi chỗ, +2 ghi)`,
            desc: `Gom ${valJ} về vùng ≤ pivot tại [${i}] và chuyển ${valI} sang [${j}] (+2 ghi).`,
            pointerIndex: i,
            indexMarkers: { [i]: "i", [j]: "j", [pivotIdx]: "pivot" },
            swapping: [i, j],
            pivotIndex: pivotIdx,
            destBadges: { [i]: `← ${valJ}`, [j]: `← ${valI}` },
            moveNote: `Đổi chỗ: ${valJ} (từ [${j}]) ↔ ${valI} (từ [${i}])`,
            sorted: [...sorted],
            vars: [`i = ${i}`, `j = ${j}`, `pivot = ${pivot}`, `write = ${stats.write}`],
            cppLine: 7,
            pyLine: 7
          }));
        }
      }
    }

    const pi = i + 1;
    if (pi !== pivotIdx) {
      const valAtPi = a[pi];
      const valPivot = a[pivotIdx];
      a[pi] = valPivot;
      a[pivotIdx] = valAtPi;
      stats.swap += 1;
      stats.write += 2;

      steps.push(createStepSnapshot(a, stats, {
        badge: "ĐẶT CHỐT",
        heading: `Đưa chốt ${valPivot} từ [${pivotIdx}] về [${pi}] (đổi với ${valAtPi}) (+1 đổi chỗ, +2 ghi)`,
        desc: `Đặt chốt ${valPivot} vào vị trí chuẩn [${pi}] (+2 ghi).`,
        pointerIndex: pi,
        indexMarkers: { [pi]: "pi", [pivotIdx]: "pivot" },
        swapping: [pi, pivotIdx],
        pivotIndex: pi,
        destBadges: { [pi]: `← ${valPivot}`, [pivotIdx]: `← ${valAtPi}` },
        moveNote: `Chốt ${valPivot} chuyển từ [${pivotIdx}] sang [${pi}]`,
        sorted: [...sorted],
        vars: [`pi = ${pi}`, `pivot = ${pivot}`, `write = ${stats.write}`],
        cppLine: 10,
        pyLine: 8
      }));
    }

    sorted.add(pi);
    steps.push(createStepSnapshot(a, stats, {
      badge: "CHỐT CỐ ĐỊNH",
      heading: `Chốt ${a[pi]} đã nằm đúng vị trí [${pi}]`,
      desc: `Bên trái [${pi}] đều ≤ ${a[pi]}, bên phải [${pi}] đều > ${a[pi]}; tiếp tục đệ quy 2 nhánh.`,
      pointerIndex: pi,
      indexMarkers: { [pi]: "pi" },
      sorted: [...sorted],
      vars: [`pi = ${pi}`, `left = [${low}..${pi - 1}]`, `right = [${pi + 1}..${high}]`],
      cppLine: 17,
      pyLine: 14
    }));

    return pi;
  }

  function quickSortRec(low, high) {
    if (low < high) {
      const pi = partition(low, high);
      quickSortRec(low, pi - 1);
      quickSortRec(pi + 1, high);
    } else if (low === high && low >= 0 && low < n) {
      sorted.add(low);
    }
  }

  quickSortRec(0, n - 1);

  steps.push(createStepSnapshot(a, stats, {
    badge: "HOÀN TẤT",
    heading: "Hoàn tất Quick Sort",
    desc: `Kết quả: [${a.join(", ")}] — ${partCount} phân hoạch, ${stats.compare} lần so sánh, ${stats.swap} lần đổi chỗ, ${stats.write} lần ghi.`,
    sorted: Array.from({ length: n }, (_, idx) => idx),
    vars: [`n = ${n}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
    cppLine: 20,
    pyLine: 15
  }));

  return steps;
}

function generateMergeSteps(inputArr) {
  if (inputArr.length <= 1) return buildEmptyOrSingleSteps(inputArr, "merge");
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };
  let mergeCount = 0;

  steps.push(createStepSnapshot(a, stats, {
    badge: "KHỞI TẠO",
    heading: `Khởi tạo mảng gồm ${n} phần tử`,
    desc: `Mảng ban đầu: [${a.join(", ")}]. Chia đôi đoạn hiện tại tại m = (l + r) / 2 rồi trộn hai nửa đã xếp vào mảng chính.`,
    vars: [`n = ${n}`, `l = 0`, `r = ${n - 1}`],
    sorted: [],
    cppLine: 17,
    pyLine: 22
  }));

  function mergeRange(left, mid, right) {
    mergeCount += 1;
    stats.passLabel = String(mergeCount);

    const leftPart = a.slice(left, mid + 1);
    const rightPart = a.slice(mid + 1, right + 1);
    let i = 0, j = 0, k = left;

    steps.push(createStepSnapshot(a, stats, {
      badge: `TRỘN ${mergeCount}`,
      heading: `Trộn nửa trái [${left}..${mid}] (${leftPart.join(",")}) và nửa phải [${mid + 1}..${right}] (${rightPart.join(",")})`,
      desc: `Ghi hợp nhất lần lượt phần tử nhỏ hơn vào mảng chính a[k] từ [${left}] đến [${right}].`,
      pointerIndex: k,
      indexMarkers: { [left]: "i", [mid + 1]: "j" },
      comparing: [left, mid + 1],
      destBadges: { [k]: `ghi [${k}]` },
      vars: [`merge = ${mergeCount}`, `l = ${left}`, `m = ${mid}`, `r = ${right}`, `k = ${k}`],
      cppLine: 4,
      pyLine: 4
    }));

    while (i < leftPart.length && j < rightPart.length) {
      stats.compare += 1;
      const takeLeft = leftPart[i] <= rightPart[j];
      const valL = leftPart[i];
      const valR = rightPart[j];
      const chosen = takeLeft ? valL : valR;

      steps.push(createStepSnapshot(a, stats, {
        badge: "SO SÁNH",
        heading: `So sánh L[${i}] = ${valL} và R[${j}] = ${valR} → chọn ${chosen} ghi vào [${k}]`,
        desc: takeLeft ? `Vì ${valL} ≤ ${valR}, chọn ${valL} từ nửa trái để ghi vào [${k}].` : `Vì ${valL} > ${valR}, chọn ${valR} từ nửa phải để ghi vào [${k}].`,
        pointerIndex: k,
        indexMarkers: {
          ...(i < leftPart.length ? { [left + i]: "i" } : {}),
          ...(j < rightPart.length ? { [mid + 1 + j]: "j" } : {})
        },
        comparing: [left + i, mid + 1 + j],
        cmpBadges: {
          [left + i]: takeLeft ? `${valL} ≤ ${valR}` : `${valL} > ${valR}`,
          [mid + 1 + j]: !takeLeft ? `${valR} < ${valL}` : `${valR} ≥ ${valL}`
        },
        destBadges: { [k]: `← ${chosen}` },
        vars: [`i = ${i}`, `j = ${j}`, `k = ${k}`, `chosen = ${chosen}`],
        cppLine: 6,
        pyLine: 7
      }));

      a[k] = chosen;
      stats.write += 1;
      const writtenIdx = k;
      if (takeLeft) i += 1; else j += 1;
      k += 1;

      steps.push(createStepSnapshot(a, stats, {
        badge: "GHI MẢNG",
        heading: `Ghi hợp nhất ${chosen} vào mảng chính [${writtenIdx}] (+1 ghi)`,
        desc: `Cập nhật a[${writtenIdx}] = ${chosen} (tổng ghi = ${stats.write}).`,
        pointerIndex: Math.min(n - 1, k),
        indexMarkers: {
          ...(i < leftPart.length ? { [left + i]: "i" } : {}),
          ...(j < rightPart.length ? { [mid + 1 + j]: "j" } : {})
        },
        swapping: [writtenIdx],
        destBadges: { [writtenIdx]: `= ${chosen}` },
        moveNote: `Đã ghi hợp nhất ${chosen} vào [${writtenIdx}]`,
        vars: [`i = ${i}`, `j = ${j}`, `k = ${k}`, `write = ${stats.write}`],
        cppLine: takeLeft ? 7 : 9,
        pyLine: takeLeft ? 8 : 11
      }));
    }

    while (i < leftPart.length) {
      const chosen = leftPart[i++];
      const writtenIdx = k++;
      a[writtenIdx] = chosen;
      stats.write += 1;
      steps.push(createStepSnapshot(a, stats, {
        badge: "GHI DƯ L",
        heading: `Ghi nốt ${chosen} (từ nửa trái) vào mảng chính [${writtenIdx}] (+1 ghi)`,
        desc: `Ghi phần còn lại của nửa trái vào [${writtenIdx}] (tổng ghi = ${stats.write}).`,
        pointerIndex: Math.min(n - 1, k),
        indexMarkers: { ...(i < leftPart.length ? { [left + i]: "i" } : {}) },
        swapping: [writtenIdx],
        destBadges: { [writtenIdx]: `← ${chosen}` },
        vars: [`i = ${i}`, `k = ${k}`, `write = ${stats.write}`],
        cppLine: 13,
        pyLine: 14
      }));
    }

    while (j < rightPart.length) {
      const chosen = rightPart[j++];
      const writtenIdx = k++;
      a[writtenIdx] = chosen;
      stats.write += 1;
      steps.push(createStepSnapshot(a, stats, {
        badge: "GHI DƯ R",
        heading: `Ghi nốt ${chosen} (từ nửa phải) vào mảng chính [${writtenIdx}] (+1 ghi)`,
        desc: `Ghi phần còn lại của nửa phải vào [${writtenIdx}] (tổng ghi = ${stats.write}).`,
        pointerIndex: Math.min(n - 1, k),
        indexMarkers: { ...(j < rightPart.length ? { [mid + 1 + j]: "j" } : {}) },
        swapping: [writtenIdx],
        destBadges: { [writtenIdx]: `← ${chosen}` },
        vars: [`j = ${j}`, `k = ${k}`, `write = ${stats.write}`],
        cppLine: 14,
        pyLine: 18
      }));
    }

    const rangeSorted = left === 0 && right === n - 1 ? Array.from({ length: n }, (_, idx) => idx) : [];
    steps.push(createStepSnapshot(a, stats, {
      badge: "XONG TRỘN",
      heading: `Xong trộn đoạn [${left}..${right}]`,
      desc: `Đoạn [${left}..${right}] trên mảng chính hiện có thứ tự: [${a.slice(left, right + 1).join(", ")}].`,
      sorted: rangeSorted,
      vars: [`merge = ${mergeCount}`, `range = [${left}..${right}]`, `write = ${stats.write}`],
      cppLine: 22,
      pyLine: 26
    }));
  }

  function mergeSortRec(left, right) {
    if (left < right) {
      const mid = left + Math.floor((right - left) / 2);
      steps.push(createStepSnapshot(a, stats, {
        badge: "CHIA ĐÔI",
        heading: `Chia đoạn [${left}..${right}] tại m = ${mid}`,
        desc: `Tách thành [${left}..${mid}] và [${mid + 1}..${right}] rồi đệ quy sắp xếp từng nửa.`,
        pointerIndex: mid,
        indexMarkers: { [left]: "l", [mid]: "m", [right]: "r" },
        comparing: [left, right],
        vars: [`l = ${left}`, `m = ${mid}`, `r = ${right}`],
        cppLine: 19,
        pyLine: 24
      }));
      mergeSortRec(left, mid);
      mergeSortRec(mid + 1, right);
      mergeRange(left, mid, right);
    }
  }

  mergeSortRec(0, n - 1);

  steps.push(createStepSnapshot(a, stats, {
    badge: "HOÀN TẤT",
    heading: "Hoàn tất Merge Sort",
    desc: `Kết quả: [${a.join(", ")}] — ${mergeCount} lần trộn, ${stats.compare} lần so sánh, ${stats.write} lần ghi.`,
    sorted: Array.from({ length: n }, (_, idx) => idx),
    vars: [`n = ${n}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
    cppLine: 24,
    pyLine: 26
  }));

  return steps;
}

function generateHeapSteps(inputArr) {
  if (inputArr.length <= 1) return buildEmptyOrSingleSteps(inputArr, "heap");
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };
  const sorted = new Set();
  let totalHeapifyCalls = 0;

  steps.push(createStepSnapshot(a, stats, {
    badge: "KHỞI TẠO",
    heading: `Khởi tạo mảng gồm ${n} phần tử`,
    desc: `Mảng ban đầu: [${a.join(", ")}]. Xây Max-Heap (cha ≥ con), sau đó lần lượt đưa gốc lớn nhất a[0] về cuối vùng chưa xếp và vun lại đống.`,
    vars: [`n = ${n}`, `heapSize = ${n}`],
    sorted: [],
    cppLine: 13,
    pyLine: 13
  }));

  function heapify(heapSize, rootIdx, phaseLabel) {
    totalHeapifyCalls += 1;
    stats.passLabel = String(totalHeapifyCalls);
    let curr = rootIdx;

    while (true) {
      const left = 2 * curr + 1;
      const right = 2 * curr + 2;
      let largest = curr;

      if (left < heapSize) {
        stats.compare += 1;
        const leftBigger = a[left] > a[largest];
        if (leftBigger) largest = left;
        steps.push(createStepSnapshot(a, stats, {
          badge: phaseLabel,
          heading: leftBigger
            ? `Con trái a[${left}] (${a[left]}) > cha a[${curr}] (${a[curr]}) → largest = ${left}`
            : `So sánh cha a[${curr}] (${a[curr]}) với con trái a[${left}] (${a[left]}) → giữ [${largest}]`,
          desc: `Kiểm tra nút con trái l = 2*${curr} + 1 = ${left} trong heapSize = ${heapSize}.`,
          pointerIndex: curr,
          indexMarkers: { [curr]: "i", [left]: "l" },
          comparing: [curr, left],
          cmpBadges: { [left]: leftBigger ? `${a[left]} > ${a[curr]}` : `${a[left]} ≤ ${a[curr]}` },
          sorted: [...sorted],
          vars: [`heapSize = ${heapSize}`, `i = ${curr}`, `l = ${left}`, `largest = ${largest}`],
          cppLine: 5,
          pyLine: 5
        }));
      }

      if (right < heapSize) {
        stats.compare += 1;
        const prevLargest = largest;
        const rightBigger = a[right] > a[prevLargest];
        if (rightBigger) largest = right;
        steps.push(createStepSnapshot(a, stats, {
          badge: phaseLabel,
          heading: rightBigger
            ? `Con phải a[${right}] (${a[right]}) > a[${prevLargest}] (${a[prevLargest]}) → largest = ${right}`
            : `So sánh a[${prevLargest}] (${a[prevLargest]}) với con phải a[${right}] (${a[right]}) → giữ largest = ${prevLargest}`,
          desc: `Kiểm tra nút con phải r = 2*${curr} + 2 = ${right} trong heapSize = ${heapSize}.`,
          pointerIndex: largest,
          indexMarkers: { [curr]: "i", [right]: "r" },
          comparing: [prevLargest, right],
          cmpBadges: { [right]: rightBigger ? `${a[right]} > ${a[prevLargest]}` : `${a[right]} ≤ ${a[prevLargest]}` },
          sorted: [...sorted],
          vars: [`heapSize = ${heapSize}`, `i = ${curr}`, `r = ${right}`, `largest = ${largest}`],
          cppLine: 6,
          pyLine: 7
        }));
      }

      if (largest === curr) break;

      const valCurr = a[curr];
      const valLargest = a[largest];
      a[curr] = valLargest;
      a[largest] = valCurr;
      stats.swap += 1;
      stats.write += 2;

      steps.push(createStepSnapshot(a, stats, {
        badge: "HẠ VUN",
        heading: `Đổi chỗ ${valLargest} tại [${largest}] với ${valCurr} tại [${curr}] (+1 đổi chỗ, +2 ghi)`,
        desc: `Đưa nút lớn hơn lên vị trí cha [${curr}] và hạ ${valCurr} xuống [${largest}] (+2 ghi).`,
        pointerIndex: largest,
        indexMarkers: { [curr]: "i", [largest]: "top" },
        swapping: [curr, largest],
        destBadges: { [curr]: `← ${valLargest}`, [largest]: `← ${valCurr}` },
        moveNote: `Hạ vun: ${valLargest} (từ [${largest}]) ↔ ${valCurr} (từ [${curr}])`,
        sorted: [...sorted],
        vars: [`heapSize = ${heapSize}`, `i = ${curr}`, `largest = ${largest}`, `write = ${stats.write}`],
        cppLine: 8,
        pyLine: 10
      }));

      curr = largest;
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i, "XÂY HEAP");

  for (let end = n - 1; end > 0; end--) {
    const valRoot = a[0];
    const valEnd = a[end];
    a[0] = valEnd;
    a[end] = valRoot;
    stats.swap += 1;
    stats.write += 2;

    steps.push(createStepSnapshot(a, stats, {
      badge: "RÚT MAX",
      heading: `Đưa gốc lớn nhất ${valRoot} từ [0] về [${end}] (đổi với ${valEnd}) (+1 đổi chỗ, +2 ghi)`,
      desc: `Chuyển phần tử lớn nhất hiện tại về cuối vùng chưa xếp [${end}] (+2 ghi).`,
      pointerIndex: end,
      indexMarkers: { [0]: "root", [end]: "end" },
      swapping: [0, end],
      destBadges: { [0]: `← ${valEnd}`, [end]: `← ${valRoot}` },
      moveNote: `Rút max: ${valRoot} (từ [0]) ↔ ${valEnd} (từ [${end}])`,
      sorted: [...sorted],
      vars: [`end = ${end}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
      cppLine: 18,
      pyLine: 18
    }));

    sorted.add(end);
    if (end === 1) sorted.add(0);

    steps.push(createStepSnapshot(a, stats, {
      badge: "CỐ ĐỊNH",
      heading: `Cố định vị trí [${end}] (giá trị ${a[end]})`,
      desc: end === 1 ? `Chỉ còn [0] nên toàn bộ mảng đã sắp xếp xong.` : `Thu gọn đống còn [0..${end - 1}] và vun lại từ gốc [0].`,
      indexMarkers: { [end]: "end" },
      sorted: [...sorted],
      vars: [`heapSize = ${end}`, `fixedIdx = ${end}`],
      cppLine: 19,
      pyLine: 19
    }));

    if (end > 1) heapify(end, 0, "VUN LẠI");
  }

  steps.push(createStepSnapshot(a, stats, {
    badge: "HOÀN TẤT",
    heading: "Hoàn tất Heap Sort",
    desc: `Kết quả: [${a.join(", ")}] — ${totalHeapifyCalls} lần heapify, ${stats.compare} lần so sánh, ${stats.swap} lần đổi chỗ, ${stats.write} lần ghi.`,
    sorted: Array.from({ length: n }, (_, idx) => idx),
    vars: [`n = ${n}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
    cppLine: 21,
    pyLine: 19
  }));

  return steps;
}

function generateRadixSteps(inputArr) {
  if (inputArr.length <= 1) return buildEmptyOrSingleSteps(inputArr, "radix");
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  const stats = { compare: 0, swap: 0, write: 0, passLabel: "1" };

  const hasNeg = a.some((x) => x < 0);
  if (hasNeg) {
    const negs = a.filter((x) => x < 0).map((x) => Math.abs(x));
    const poss = a.filter((x) => x >= 0);
    const maxAbs = Math.max(1, ...a.map((x) => Math.abs(x)));

    steps.push(createStepSnapshot(a, stats, {
      badge: "TÁCH DẤU",
      heading: `Tách ${negs.length} số âm và ${poss.length} số không âm`,
      desc: `Mảng ban đầu: [${a.join(", ")}]. Xếp theo từng chữ số trên hai nhóm rồi ghép nhóm âm (đảo ngược trị tuyệt đối) trước nhóm không âm.`,
      vars: [`n = ${n}`, `neg = ${negs.length}`, `pos = ${poss.length}`],
      sorted: [],
      cppLine: 14,
      pyLine: 15
    }));

    function radixSortNonNegLocal(arr) {
      if (arr.length <= 1) return [...arr];
      const work = [...arr];
      const m = work.length;
      const mx = Math.max(...work);
      for (let exp = 1; Math.floor(mx / exp) > 0; exp *= 10) {
        const cnt = new Array(10).fill(0);
        for (let i = 0; i < m; i++) cnt[Math.floor(work[i] / exp) % 10] += 1;
        for (let d = 1; d < 10; d++) cnt[d] += cnt[d - 1];
        const out = new Array(m).fill(0);
        for (let i = m - 1; i >= 0; i--) {
          const dig = Math.floor(work[i] / exp) % 10;
          cnt[dig] -= 1;
          out[cnt[dig]] = work[i];
        }
        for (let i = 0; i < m; i++) work[i] = out[i];
      }
      return work;
    }

    for (let exp = 1; Math.floor(maxAbs / exp) > 0; exp *= 10) {
      stats.passLabel = String(exp);
      steps.push(createStepSnapshot(a, stats, {
        badge: `BẬC ${exp}`,
        heading: `Xếp ổn định theo chữ số bậc exp = ${exp} (nhóm âm & không âm)`,
        desc: `Phân loại từng nhóm theo chữ số ở hàng ${exp} trước khi ghép kết quả.`,
        vars: [`exp = ${exp}`, `maxAbs = ${maxAbs}`, `compare = —`],
        sorted: [],
        cppLine: 16,
        pyLine: 18
      }));
    }

    const sortedNegAsc = radixSortNonNegLocal(negs).reverse().map((v) => -v);
    const sortedPosAsc = radixSortNonNegLocal(poss);
    const merged = [...sortedNegAsc, ...sortedPosAsc];

    for (let i = 0; i < n; i++) {
      a[i] = merged[i];
      stats.write += 1;
    }

    steps.push(createStepSnapshot(a, stats, {
      badge: "GHI MẢNG",
      heading: `Ghép nhóm âm và nhóm không âm vào mảng chính (+${n} ghi)`,
      desc: `Cập nhật đầy đủ ${n} phần tử đã xếp theo chữ số vào mảng chính.`,
      swapping: Array.from({ length: n }, (_, idx) => idx),
      sorted: Array.from({ length: n }, (_, idx) => idx),
      vars: [`n = ${n}`, `write = ${stats.write}`, `compare = —`],
      cppLine: 11,
      pyLine: 13
    }));

    steps.push(createStepSnapshot(a, stats, {
      badge: "HOÀN TẤT",
      heading: "Hoàn tất Radix Sort",
      desc: `Kết quả: [${a.join(", ")}] — ${stats.write} lần ghi vào mảng chính.`,
      sorted: Array.from({ length: n }, (_, idx) => idx),
      vars: [`n = ${n}`, `compare = —`, `swap = 0`, `write = ${stats.write}`],
      cppLine: 19,
      pyLine: 20
    }));

    return steps;
  }

  const maxVal = Math.max(...a);

  steps.push(createStepSnapshot(a, stats, {
    badge: "KHỞI TẠO",
    heading: `Khởi tạo mảng ${n} số không âm (mx = ${maxVal})`,
    desc: `Mảng ban đầu: [${a.join(", ")}]. Phân loại ổn định theo từng hàng chữ số từ hàng đơn vị (exp = 1) lên cao.`,
    vars: [`n = ${n}`, `mx = ${maxVal}`, `exp = 1`, `compare = —`],
    sorted: [],
    cppLine: 15,
    pyLine: 16
  }));

  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    stats.passLabel = String(exp);

    steps.push(createStepSnapshot(a, stats, {
      badge: `BẬC ${exp}`,
      heading: `Lượt theo hàng chữ số exp = ${exp}`,
      desc: `Tính chữ số ở hàng ${exp} theo công thức (x / ${exp}) % 10.`,
      vars: [`exp = ${exp}`, `mx = ${maxVal}`, `compare = —`],
      sorted: [],
      cppLine: 16,
      pyLine: 18
    }));

    const cnt = new Array(10).fill(0);
    for (let i = 0; i < n; i++) {
      const dig = Math.floor(a[i] / exp) % 10;
      cnt[dig] += 1;
      steps.push(createStepSnapshot(a, stats, {
        badge: "ĐỌC CHỮ SỐ",
        heading: `a[${i}] = ${a[i]} → chữ số bậc ${exp} là ${dig}`,
        desc: `Tăng tần suất chữ số ${dig} lên ${cnt[dig]}.`,
        pointerIndex: i,
        indexMarkers: { [i]: "i" },
        comparing: [i],
        cmpBadges: { [i]: `bậc ${exp}: ${dig}` },
        sorted: [],
        vars: [`exp = ${exp}`, `i = ${i}`, `val = ${a[i]}`, `dig = ${dig}`, `compare = —`],
        cppLine: 5,
        pyLine: 6
      }));
    }

    for (let d = 1; d < 10; d++) cnt[d] += cnt[d - 1];

    const output = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
      const dig = Math.floor(a[i] / exp) % 10;
      cnt[dig] -= 1;
      output[cnt[dig]] = a[i];
    }

    for (let i = 0; i < n; i++) {
      a[i] = output[i];
      stats.write += 1;
    }

    const isLastPass = Math.floor(maxVal / (exp * 10)) === 0;
    steps.push(createStepSnapshot(a, stats, {
      badge: "GHI MẢNG",
      heading: `Ghi mảng đã xếp theo bậc exp = ${exp} (+${n} ghi)`,
      desc: `Mảng sau lượt exp = ${exp}: [${a.join(", ")}] (tổng ghi = ${stats.write}).`,
      swapping: Array.from({ length: n }, (_, idx) => idx),
      sorted: isLastPass ? Array.from({ length: n }, (_, idx) => idx) : [],
      vars: [`exp = ${exp}`, `write = ${stats.write}`, `nextExp = ${exp * 10}`, `compare = —`],
      cppLine: 11,
      pyLine: 13
    }));
  }

  steps.push(createStepSnapshot(a, stats, {
    badge: "HOÀN TẤT",
    heading: "Hoàn tất Radix Sort",
    desc: `Kết quả: [${a.join(", ")}] — ${stats.write} lần ghi vào mảng chính.`,
    sorted: Array.from({ length: n }, (_, idx) => idx),
    vars: [`n = ${n}`, `compare = —`, `swap = 0`, `write = ${stats.write}`],
    cppLine: 19,
    pyLine: 20
  }));

  return steps;
}

function generateStepsForAlgo(algoKey, arr) {
  switch (algoKey) {
    case "selection": return generateSelectionSteps(arr);
    case "insertion": return generateInsertionSteps(arr);
    case "quick": return generateQuickSteps(arr);
    case "merge": return generateMergeSteps(arr);
    case "heap": return generateHeapSteps(arr);
    case "radix": return generateRadixSteps(arr);
    case "bubble":
    default: return generateBubbleSteps(arr);
  }
}

function renderFlowchart() {
  if (!els.flowchartBox || !els.flowchartTitle) return;
  const fc = FLOWCHARTS[state.algo] || FLOWCHARTS.bubble;
  const meta = ALGO_META[state.algo] || ALGO_META.bubble;
  const isEn = appSettings.lang === "en";
  const isDark = appSettings.theme === "dark";
  els.flowchartTitle.textContent = `${meta.name} — PowerDesigner`;

  const p = isDark
    ? {
        bg: "#0b1220", grid: "rgba(148, 163, 184, 0.10)", frame: "#334155",
        hdr: "#1e3a8a", hdrTxt: "#f8fafc",
        termFill: "#172554", termStroke: "#60a5fa", termTxt: "#eff6ff",
        procFill: "#111827", procStroke: "#3b82f6", procBand: "#1d4ed8", procTxt: "#f8fafc",
        subFill: "#0f172a", subStroke: "#64748b", subTxt: "#e2e8f0",
        decFill: "#272011", decStroke: "#f59e0b", decTxt: "#fef3c7",
        line: "#94a3b8", active: "#60a5fa", yes: "#93c5fd", no: "#cbd5e1"
      }
    : {
        bg: "#ffffff", grid: "#e2e8f0", frame: "#cbd5e1",
        hdr: "#1e40af", hdrTxt: "#ffffff",
        termFill: "#dbeafe", termStroke: "#1e40af", termTxt: "#0f172a",
        procFill: "#ffffff", procStroke: "#1e40af", procBand: "#eff6ff", procTxt: "#0f172a",
        subFill: "#f8fafc", subStroke: "#475569", subTxt: "#0f172a",
        decFill: "#fffbeb", decStroke: "#b45309", decTxt: "#0f172a",
        line: "#334155", active: "#1e40af", yes: "#1e40af", no: "#334155"
      };

  const startLines = wrapFlowText(fc.start, 28);
  const initLines = wrapFlowText(fc.init, 36);
  const outerCondLines = wrapFlowText(fc.outerCond, 24);
  const condLines = wrapFlowText(fc.cond, 24);
  const yesLines = wrapFlowText(fc.yesBranch, 28);
  const noLines = wrapFlowText(fc.noBranch, 26);
  const stepLines = wrapFlowText(fc.outerStep, 42);
  const endLines = wrapFlowText(fc.end, 28);

  els.flowchartBox.innerHTML = `
    <svg class="flowchart-svg" viewBox="0 0 780 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lưu đồ PowerDesigner ${escapeXml(meta.name)}">
      <defs>
        <pattern id="pd-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="${p.grid}" stroke-width="0.7" />
        </pattern>
        <marker id="fc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="${p.line}" />
        </marker>
        <marker id="fc-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="${p.active}" />
        </marker>
      </defs>

      <rect x="0" y="0" width="780" height="600" fill="${p.bg}" />
      <rect x="0" y="0" width="780" height="600" fill="url(#pd-grid)" />
      <rect x="6" y="6" width="768" height="588" rx="4" fill="none" stroke="${p.frame}" stroke-width="1.2" />

      <rect x="12" y="12" width="756" height="28" rx="3" fill="${p.hdr}" />
      <text x="24" y="30" fill="${p.hdrTxt}" font-size="11.5" font-weight="800">
        POWERDESIGNER · ${escapeXml(meta.name.toUpperCase())} (${escapeXml((isEn ? meta.mechanismEn : meta.mechanism).toUpperCase())})
      </text>

      <rect x="260" y="52" width="240" height="38" rx="19" fill="${p.termFill}" stroke="${p.termStroke}" stroke-width="1.8" />
      ${renderSvgTextLines(380, 71, startLines, p.termTxt, 11.5, "700")}
      <line x1="380" y1="90" x2="380" y2="112" stroke="${p.line}" stroke-width="1.6" marker-end="url(#fc-arrow)" />

      <rect x="205" y="114" width="350" height="48" rx="6" fill="${p.procFill}" stroke="${p.procStroke}" stroke-width="1.6" />
      <rect x="206" y="115" width="348" height="14" fill="${p.procBand}" />
      <text x="215" y="125" fill="${p.active}" font-size="9" font-weight="800">INIT</text>
      ${renderSvgTextLines(380, 145, initLines, p.procTxt, 11.5, "600")}
      <line x1="380" y1="162" x2="380" y2="184" stroke="${p.line}" stroke-width="1.6" marker-end="url(#fc-arrow)" />

      <polygon points="380,186 530,222 380,258 230,222" fill="${p.decFill}" stroke="${p.decStroke}" stroke-width="1.8" />
      <text x="380" y="202" text-anchor="middle" fill="${p.decStroke}" font-size="9" font-weight="800">LOOP</text>
      ${renderSvgTextLines(380, 226, outerCondLines, p.decTxt, 11.5, "700")}

      <polyline points="530,222 712,222 712,554 512,554" fill="none" stroke="${p.line}" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#fc-arrow)" />
      <text x="546" y="214" fill="${p.no}" font-size="11" font-weight="700">${isEn ? "No / Done" : "Sai / Hết"}</text>

      <line x1="380" y1="258" x2="380" y2="284" stroke="${p.active}" stroke-width="1.6" marker-end="url(#fc-arrow-blue)" />
      <text x="392" y="275" fill="${p.yes}" font-size="11" font-weight="700">${isEn ? "Yes" : "Đúng"}</text>

      <polygon points="380,286 530,322 380,358 230,322" fill="${p.decFill}" stroke="${p.decStroke}" stroke-width="1.8" />
      <text x="380" y="302" text-anchor="middle" fill="${p.decStroke}" font-size="9" font-weight="800">CHECK</text>
      ${renderSvgTextLines(380, 326, condLines, p.decTxt, 11.5, "700")}

      <polyline points="230,322 165,322 165,380" fill="none" stroke="${p.active}" stroke-width="1.6" marker-end="url(#fc-arrow-blue)" />
      <text x="182" y="314" fill="${p.yes}" font-size="11" font-weight="700">${isEn ? "Yes" : "Đúng"}</text>
      <rect x="38" y="382" width="254" height="56" rx="6" fill="${p.procFill}" stroke="${p.procStroke}" stroke-width="1.6" />
      <rect x="39" y="383" width="252" height="14" fill="${p.procBand}" />
      <text x="46" y="393" fill="${p.active}" font-size="9" font-weight="800">ACTION</text>
      ${renderSvgTextLines(165, 417, yesLines, p.procTxt, 11, "600")}

      <polyline points="530,322 595,322 595,380" fill="none" stroke="${p.line}" stroke-width="1.6" marker-end="url(#fc-arrow)" />
      <text x="546" y="314" fill="${p.no}" font-size="11" font-weight="700">${isEn ? "No" : "Sai"}</text>
      <rect x="468" y="382" width="254" height="56" rx="6" fill="${p.subFill}" stroke="${p.subStroke}" stroke-width="1.6" />
      <rect x="469" y="383" width="252" height="14" fill="${p.grid}" />
      <text x="476" y="393" fill="${p.no}" font-size="9" font-weight="800">ELSE</text>
      ${renderSvgTextLines(595, 417, noLines, p.subTxt, 11, "600")}

      <polyline points="165,438 165,460 595,460 595,438" fill="none" stroke="${p.line}" stroke-width="1.6" />
      <line x1="380" y1="460" x2="380" y2="480" stroke="${p.line}" stroke-width="1.6" marker-end="url(#fc-arrow)" />

      <rect x="185" y="482" width="390" height="42" rx="6" fill="${p.procFill}" stroke="${p.procStroke}" stroke-width="1.6" />
      ${renderSvgTextLines(380, 503, stepLines, p.procTxt, 11, "600")}

      <polyline points="185,503 82,503 82,222 228,222" fill="none" stroke="${p.active}" stroke-width="1.6" marker-end="url(#fc-arrow-blue)" />
      <text x="26" y="362" fill="${p.yes}" font-size="10.5" font-weight="700" transform="rotate(-90 26 362)">${isEn ? "LOOP" : "LẶP"}</text>

      <rect x="250" y="535" width="260" height="38" rx="19" fill="${p.termFill}" stroke="${p.termStroke}" stroke-width="1.8" />
      ${renderSvgTextLines(380, 554, endLines, p.termTxt, 11.5, "700")}
    </svg>
  `;
}

function renderComplexityAndMeta() {
  const meta = ALGO_META[state.algo] || ALGO_META.bubble;
  const isEn = appSettings.lang === "en";

  els.compBest.textContent = meta.best;
  els.compAvg.textContent = meta.avg;
  els.compWorst.textContent = meta.worst;
  els.compSpace.textContent = meta.space;
  els.compMech.textContent = isEn ? meta.mechanismEn : meta.mechanism;
  if (els.compStableVal) els.compStableVal.textContent = isEn ? meta.stableLabelEn : meta.stableLabel;
  els.compStable.className = `comp-pill ${meta.stable ? "stable-yes" : "stable-no"}`;

  els.stageAlgoName.textContent = meta.name;
  els.stageAlgoSub.textContent = isEn ? meta.subEn : meta.sub;
  els.kpiCompareLabel.textContent = isEn ? meta.compareLabelTitleEn : meta.compareLabelTitle;
  if (els.kpiSwapLabel) els.kpiSwapLabel.textContent = isEn ? meta.swapLabelTitleEn : meta.swapLabelTitle;
  els.kpiPassLabel.textContent = isEn ? meta.passLabelTitleEn : meta.passLabelTitle;
  els.kpiConvention.textContent = isEn ? meta.conventionEn : meta.convention;
  els.ideaText.textContent = isEn ? meta.ideaEn : meta.idea;

  els.defComplexity.textContent = isEn ? meta.complexityEn : meta.complexity;
  els.defSpace.textContent = isEn ? meta.spaceDetailEn : meta.spaceDetail;
  els.defReason.textContent = isEn ? meta.reasonEn : meta.reason;
  els.defWhy.textContent = isEn ? meta.whyEn : meta.why;

  renderFlowchart();
  if (!els.compareModal.classList.contains("hidden")) {
    populateCompareTargetOptions();
    renderCompareModalContent();
  }
}

function initCodeViewer() {
  const algoSnippets = CODE_SNIPPETS[state.algo] || CODE_SNIPPETS.bubble;
  const lines = algoSnippets[state.lang] || algoSnippets.cpp;
  els.codeViewer.innerHTML = lines
    .map((lineText, idx) => {
      const lineNo = idx + 1;
      const escaped = lineText.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      return `<div class="code-line" data-line="${lineNo}"><span class="line-num">${String(lineNo).padStart(2, "0")}</span><span>${escaped}</span></div>`;
    })
    .join("");
}

function renderCode(step) {
  if (!step) return;
  const algoSnippets = CODE_SNIPPETS[state.algo] || CODE_SNIPPETS.bubble;
  const lines = algoSnippets[state.lang] || algoSnippets.cpp;
  const activeLine = state.lang === "cpp" ? step.cppLine : step.pyLine;
  const lineEls = els.codeViewer.querySelectorAll(".code-line");
  if (lineEls.length !== lines.length) initCodeViewer();
  els.codeViewer.querySelectorAll(".code-line").forEach((el) => {
    const lineNo = Number(el.dataset.line);
    el.classList.toggle("active-line", lineNo === activeLine);
  });
}

function renderBarsAndPointers(step) {
  ensureStageScaleNote();
  const arr = step.arr;
  const n = arr.length;

  if (n === 0) {
    els.pointerLane.innerHTML = "";
    els.barsContainer.innerHTML = `<div class="empty-stage-msg">${appSettings.lang === "en" ? "Empty array (0 elements)" : "Mảng rỗng (0 phần tử)"}</div>`;
    if (els.moveBanner) els.moveBanner.classList.add("hidden");
    return;
  }

  const dupTags = buildDuplicateTags(arr);
  let minVal = Infinity;
  for (const v of arr) if (v < minVal) minVal = v;
  const shiftedVals = arr.map((v) => v - minVal + 1);
  const maxShifted = Math.max(1, ...shiftedVals);

  const comparingSet = new Set(step.comparing || []);
  const swappingArr = Array.isArray(step.swapping) ? step.swapping : [];
  const swappingSet = new Set(swappingArr);
  const liftingSet = new Set(step.lifting || []);
  const sortedSet = new Set(step.sorted || []);
  const cmpBadges = step.cmpBadges || {};
  const destBadges = step.destBadges || {};
  const indexMarkers = step.indexMarkers || {};

  const canAnimatePairSwap =
    state.algo === "bubble" || state.algo === "selection" || state.algo === "quick" || state.algo === "heap";

  let swapLeftIdx = null;
  let swapRightIdx = null;
  if (canAnimatePairSwap && swappingArr.length === 2 && swappingArr[0] !== swappingArr[1]) {
    swapLeftIdx = Math.min(swappingArr[0], swappingArr[1]);
    swapRightIdx = Math.max(swappingArr[0], swappingArr[1]);
  }

  if (typeof step.pointerIndex === "number" && step.pointerIndex >= 0 && step.pointerIndex < n) {
    const pct = ((step.pointerIndex + 0.5) / n) * 100;
    els.pointerLane.innerHTML = `<div class="pointer-badge" style="left: ${pct.toFixed(2)}%;">▼ [${step.pointerIndex}]</div>`;
  } else {
    els.pointerLane.innerHTML = "";
  }

  els.barsContainer.innerHTML = arr
    .map((val, idx) => {
      const ratio = shiftedVals[idx] / maxShifted;
      const heightPx = Math.max(36, Math.round(42 + ratio * 145));

      let stateClass = "";
      if (swappingSet.has(idx)) stateClass = "swapping";
      else if (comparingSet.has(idx)) stateClass = "comparing";
      else if (sortedSet.has(idx)) stateClass = "sorted";

      let unitAnimClass = "";
      let unitStyle = "";
      if (swapLeftIdx !== null && swapRightIdx !== null) {
        const span = swapRightIdx - swapLeftIdx;
        if (idx === swapLeftIdx) {
          unitAnimClass = "swap-lift-left";
          unitStyle = `style="--swap-dx: calc(${span} * (100% + 8px));"`;
        } else if (idx === swapRightIdx) {
          unitAnimClass = "swap-lift-right";
          unitStyle = `style="--swap-dx: calc(${span} * (100% + 8px));"`;
        }
      } else if (state.algo === "insertion" && liftingSet.has(idx)) {
        unitAnimClass = "bar-lifted-key";
      }

      let accentClass = "";
      let roleHtml = "";
      if (state.algo === "quick" && step.pivotIndex === idx) {
        accentClass = "accent-pivot";
        roleHtml = `<span class="bar-role role-pivot">PIVOT</span>`;
      } else if (state.algo === "insertion" && step.keyIndex === idx) {
        accentClass = "accent-key";
        roleHtml = `<span class="bar-role role-key">KEY</span>`;
      } else if (state.algo === "selection" && step.minIndex === idx) {
        accentClass = "accent-min";
        roleHtml = `<span class="bar-role role-min">min</span>`;
      }

      const cmpHtml = cmpBadges[idx] ? `<span class="bar-cmp-tag">${cmpBadges[idx]}</span>` : "";
      const destHtml = destBadges[idx] ? `<span class="bar-dest-tag">${destBadges[idx]}</span>` : "";
      const tagHtml = dupTags[idx] ? `<sup>${dupTags[idx]}</sup>` : "";
      const markerText = indexMarkers[idx] || "";
      const markerClass =
        markerText === "j" || markerText === "j+1" ? "marker-j"
        : markerText === "i" ? "marker-i"
        : markerText === "min" ? "marker-min"
        : "marker-sub";
      const markerHtml = markerText
        ? `<span class="bar-marker ${markerClass}">▲ ${markerText}</span>`
        : `<span class="bar-marker-spacer"></span>`;

      return `
        <div class="bar-unit ${unitAnimClass}" ${unitStyle}>
          <div class="bar-top-stack">${roleHtml}${cmpHtml}${destHtml}</div>
          <div class="bar-rect ${stateClass} ${accentClass}" style="height: ${heightPx}px;">
            <span class="bar-value">${val}${tagHtml}</span>
          </div>
          <span class="bar-index">[${idx}]</span>
          ${markerHtml}
        </div>
      `;
    })
    .join("");

  if (els.moveBanner) {
    if (step.moveNote) {
      els.moveBanner.textContent = step.moveNote;
      els.moveBanner.classList.remove("hidden");
    } else {
      els.moveBanner.textContent = "";
      els.moveBanner.classList.add("hidden");
    }
  }
}

function updateKpiCard(boxEl, valEl, nextVal, prevVal) {
  if (!valEl) return;
  const nextStr = String(nextVal);
  const prevStr = String(prevVal);
  valEl.textContent = nextStr;
  if (!boxEl) return;
  if (nextStr !== prevStr) {
    boxEl.classList.remove("kpi-changed");
    void boxEl.offsetWidth;
    boxEl.classList.add("kpi-changed");
  } else {
    boxEl.classList.remove("kpi-changed");
  }
}

function renderAll() {
  if (!state.steps.length) return;
  const total = state.steps.length;
  state.stepIndex = Math.max(0, Math.min(total - 1, state.stepIndex));
  const step = state.steps[state.stepIndex];
  const isEn = appSettings.lang === "en";

  els.stepCounter.textContent = isEn ? `STEP ${state.stepIndex + 1} / ${total}` : `BƯỚC ${state.stepIndex + 1} / ${total}`;
  els.stepScrubber.max = String(Math.max(0, total - 1));
  els.stepScrubber.value = String(state.stepIndex);

  const compareDisplay = state.algo === "radix" ? "—" : step.compare;
  updateKpiCard(els.kpiCompare?.parentElement, els.kpiCompare, compareDisplay, state.lastStats.compare);
  updateKpiCard(els.kpiSwap?.parentElement, els.kpiSwap, step.swap, state.lastStats.swap);
  updateKpiCard(els.kpiWrite?.parentElement, els.kpiWrite, step.write, state.lastStats.write);
  if (els.kpiPass) els.kpiPass.textContent = String(step.passLabel ?? "0");
  state.lastStats = { compare: compareDisplay, swap: step.swap, write: step.write };

  renderBarsAndPointers(step);

  els.stepBadge.textContent = step.badge;
  els.stepHeading.textContent = step.heading;
  els.stepDesc.textContent = step.desc;

  els.varsContainer.innerHTML = (step.vars || []).map((v) => `<span class="var-chip">${v}</span>`).join("");
  renderCode(step);

  els.btnFirst.disabled = state.stepIndex <= 0;
  els.btnPrev.disabled = state.stepIndex <= 0;
  els.btnNext.disabled = state.stepIndex >= total - 1;
  els.btnLast.disabled = state.stepIndex >= total - 1;
}

function getIntervalMs() {
  const baseMs = 950 - (state.speedSlider - 1) * 82;
  return Math.max(65, Math.round(baseMs / state.rate));
}

function startPlayback() {
  stopPlayback();
  if (state.stepIndex >= state.steps.length - 1) {
    state.stepIndex = 0;
    state.lastStats = { compare: -1, swap: -1, write: -1 };
    renderAll();
  }
  state.playing = true;
  const t = UI_TEXT[appSettings.lang] || UI_TEXT.vi;
  els.btnPlay.textContent = t.btnPause;

  const tick = () => {
    if (!state.playing) return;
    if (state.stepIndex < state.steps.length - 1) {
      state.stepIndex += 1;
      renderAll();
      state.timerId = setTimeout(tick, getIntervalMs());
    } else {
      stopPlayback();
    }
  };

  state.timerId = setTimeout(tick, getIntervalMs());
}

function stopPlayback() {
  state.playing = false;
  if (state.timerId !== null) {
    clearTimeout(state.timerId);
    state.timerId = null;
  }
  const t = UI_TEXT[appSettings.lang] || UI_TEXT.vi;
  els.btnPlay.textContent = t.btnPlay;
}

function rebuildSimulation(resetStep = true) {
  stopPlayback();
  renderComplexityAndMeta();
  showInputError("");
  state.steps = generateStepsForAlgo(state.algo, state.array);
  if (resetStep || state.stepIndex >= state.steps.length) state.stepIndex = 0;
  state.lastStats = { compare: -1, swap: -1, write: -1 };
  initCodeViewer();
  renderAll();
}

function setActiveAlgo(algoKey) {
  if (!ALGO_META[algoKey]) return;
  state.algo = algoKey;
  els.algoTabs.forEach((btn) => btn.classList.toggle("active", btn.dataset.algo === algoKey));
  rebuildSimulation(true);
  if (state.mode === "benchmark") {
    ensureBenchmarkScopeNote();
    if (benchRowsSnapshot.length) renderBenchmarkRows(benchRowsSnapshot, "");
  }
}

function setActivePreset(presetKey) {
  els.presetBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.preset === presetKey));
}

function setBenchStatusText(msg) {
  const banner = document.getElementById("bench-status-banner");
  if (!banner) return;
  if (!msg) {
    banner.textContent = "";
    banner.classList.add("hidden");
  } else {
    banner.textContent = msg;
    banner.classList.remove("hidden");
  }
}

function stopBenchmarkWorker(statusMsg = "", clearSnapshot = false) {
  const t = UI_TEXT[appSettings.lang] || UI_TEXT.vi;
  benchRunCounter += 1;
  benchRunning = false;
  if (benchWorker) {
    benchWorker.terminate();
    benchWorker = null;
  }
  if (clearSnapshot) {
    benchRowsSnapshot = [];
    benchResultsStale = false;
    if (els.benchResults) els.benchResults.innerHTML = "";
  }
  if (els.btnRunBench) {
    els.btnRunBench.disabled = false;
    els.btnRunBench.textContent = t.benchRunBtn;
  }
  const stopBtn = ensureStopButton();
  if (stopBtn) stopBtn.classList.add("hidden");
  setBenchStatusText(statusMsg);
}

function handleBenchmarkParamChange() {
  const t = UI_TEXT[appSettings.lang] || UI_TEXT.vi;
  const wasRunning = benchRunning;
  stopBenchmarkWorker("", true);
  ensureBenchmarkScopeNote();

  const n = Number(els.benchSize?.value || 0);
  const distLabel = getSelectedDistLabel();
  if (n > 0) {
    const prefix = wasRunning ? (appSettings.lang === "en" ? "Cancelled previous run. " : "Đã hủy lượt chạy trước. ") : "";
    setBenchStatusText(prefix + t.benchParamChangedEmpty(n, distLabel));
  }
}

function switchMode(modeKey) {
  stopPlayback();
  closeCompareModal();
  closeSettingsModal();
  state.mode = modeKey;
  const isViz = modeKey === "visualize";
  if (isViz) {
    stopBenchmarkWorker("", false);
    renderAll();
  } else {
    applyBenchmarkStaticTexts();
  }
  els.modeViz.classList.toggle("active", isViz);
  els.modeBench.classList.toggle("active", !isViz);
  els.modeViz.setAttribute("aria-selected", String(isViz));
  els.modeBench.setAttribute("aria-selected", String(!isViz));
  els.vizView.classList.toggle("hidden", !isViz);
  els.benchView.classList.toggle("hidden", isViz);
}

function renderBenchmarkRows(rows, runningName) {
  const t = UI_TEXT[appSettings.lang] || UI_TEXT.vi;
  const isEn = appSettings.lang === "en";
  const validTimes = rows.filter((r) => !r.skipped && r.done && r.ms !== null).map((r) => r.ms);
  const maxTime = Math.max(0.01, ...validTimes);

  const totalCount = rows.length || 7;
  const completedCount = rows.filter((r) => r.done).length;
  const overallPct = Math.min(100, Math.round((completedCount / totalCount) * 100));

  const progressHtml = benchRunning
    ? `
      <div class="bench-overall-progress">
        <div class="bench-overall-meta">
          <span>${runningName ? (isEn ? `Running: ${runningName}` : `Đang chạy: ${runningName}`) : ""}</span>
          <strong>${completedCount}/${totalCount} (${overallPct}%)</strong>
        </div>
        <div class="bench-bar-track"><div class="bench-bar-fill" style="width:${Math.max(6, overallPct)}%;"></div></div>
      </div>
    `
    : "";

  const staleClass = benchResultsStale && !benchRunning ? "bench-stale" : "";

  els.benchResults.innerHTML =
    progressHtml +
    `<div class="${staleClass}">` +
    rows
      .map((r) => {
        const selectedClass = r.type === state.algo ? "bench-row-selected" : "";
        const selectedChip = r.type === state.algo ? `<span class="bench-selected-chip">${t.benchSelectedBadge}</span>` : "";

        if (r.skipped) {
          return `
            <div class="bench-row ${selectedClass}">
              <div class="bench-row-top">
                <div class="bench-row-name"><strong>${r.name}</strong>${selectedChip}</div>
                <span class="bench-time-tag">${t.benchSkipped}</span>
              </div>
              <div class="bench-bar-track"><div class="bench-bar-fill" style="width: 0%;"></div></div>
            </div>
          `;
        }
        if (!r.done) {
          const isCurrent = benchRunning && r.name === runningName;
          const isHeavyN = Number(els.benchSize?.value || 0) >= 50000 && ["bubble", "selection", "insertion"].includes(r.type);
          return `
            <div class="bench-row ${selectedClass}">
              <div class="bench-row-top">
                <div class="bench-row-name"><strong>${r.name}</strong>${selectedChip}</div>
                <span class="bench-stat-chip">${isCurrent ? t.benchRunningChip : t.benchQueuedChip}</span>
              </div>
              ${isCurrent && isHeavyN ? `<div class="bench-heavy-hint">${t.benchHeavyQuadraticHint(Number(els.benchSize?.value || 0))}</div>` : ""}
              <div class="bench-bar-track"><div class="bench-bar-fill" style="width: ${isCurrent ? "55%" : "0%"};"></div></div>
            </div>
          `;
        }

        const pct = Math.min(100, Math.max(4, (r.ms / maxTime) * 100));
        const timeLabel = r.ms < 0.01 ? "< 0.010 ms" : `${r.ms.toFixed(3)} ms`;
        const isNoCompare = r.metrics?.compareKind === "none";
        const cLabel = isEn ? "Comparisons" : "So sánh";
        const cVal = isNoCompare ? "—" : formatBigCount(r.metrics?.compares);
        const moveLabel = r.type === "insertion" ? t.benchShiftShort : t.benchSwapShort;

        return `
          <div class="bench-row ${selectedClass}">
            <div class="bench-row-top">
              <div class="bench-row-name"><strong>${r.name}</strong>${selectedChip}</div>
              <div class="bench-metrics-right">
                <span class="bench-stat-chip">${cLabel}: ${cVal}</span>
                <span class="bench-stat-chip">${moveLabel}: ${formatBigCount(r.metrics?.swaps)}</span>
                <span class="bench-stat-chip">${t.benchWriteShort}: ${formatBigCount(r.metrics?.writes)}</span>
                <span class="bench-time-tag">${timeLabel}</span>
              </div>
            </div>
            <div class="bench-bar-track"><div class="bench-bar-fill" style="width: ${pct.toFixed(1)}%;"></div></div>
          </div>
        `;
      })
      .join("") +
    `</div>`;
}

function createBenchmarkWorker() {
  const workerCode = `
    function shuffleInPlace(arr) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
      }
      return arr;
    }

    function generateArr(n, dist) {
      const arr = new Array(n);
      if (dist === "asc") {
        for (let i = 0; i < n; i++) arr[i] = i + 1;
      } else if (dist === "desc") {
        for (let i = 0; i < n; i++) arr[i] = n - i;
      } else if (dist === "dup") {
        const pool = [10, 25, 40, 55, 70, 85, 100];
        for (let i = 0; i < n; i++) arr[i] = pool[Math.floor(Math.random() * pool.length)];
      } else if (dist === "negative") {
        const half = Math.floor(n / 2);
        for (let i = 0; i < n; i++) arr[i] = i - half;
        shuffleInPlace(arr);
      } else {
        for (let i = 0; i < n; i++) arr[i] = i + 1;
        shuffleInPlace(arr);
      }
      return arr;
    }

    function runBubble(src) {
      const a = src.slice(), n = a.length;
      let compares = 0, swaps = 0, writes = 0;
      const t0 = performance.now();
      for (let i = 0; i < n - 1; i++) {
        let changed = false;
        for (let j = 0; j < n - 1 - i; j++) {
          compares++;
          if (a[j] > a[j + 1]) {
            const tmp = a[j]; a[j] = a[j + 1]; a[j + 1] = tmp;
            swaps++; writes += 2; changed = true;
          }
        }
        if (!changed) break;
      }
      return { ms: performance.now() - t0, metrics: { compares, swaps, writes, compareKind: "compare" } };
    }

    function runSelection(src) {
      const a = src.slice(), n = a.length;
      let compares = 0, swaps = 0, writes = 0;
      const t0 = performance.now();
      for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
          compares++;
          if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx !== i) {
          const tmp = a[i]; a[i] = a[minIdx]; a[minIdx] = tmp;
          swaps++; writes += 2;
        }
      }
      return { ms: performance.now() - t0, metrics: { compares, swaps, writes, compareKind: "compare" } };
    }

    function runInsertion(src) {
      const a = src.slice(), n = a.length;
      let compares = 0, shifts = 0, writes = 0;
      const t0 = performance.now();
      for (let i = 1; i < n; i++) {
        const key = a[i];
        let j = i - 1;
        while (j >= 0) {
          compares++;
          if (a[j] > key) { a[j + 1] = a[j]; shifts++; writes++; j--; }
          else break;
        }
        a[j + 1] = key; writes++;
      }
      return { ms: performance.now() - t0, metrics: { compares, swaps: shifts, writes, compareKind: "compare" } };
    }

    function runQuick3WayRandom(src) {
      const a = src.slice(), n = a.length;
      let compares = 0, swaps = 0, writes = 0;
      const stackL = new Int32Array(256), stackR = new Int32Array(256);
      let top = 0;
      if (n > 1) { stackL[top] = 0; stackR[top] = n - 1; top++; }
      function swap(i, j) {
        if (i === j) return;
        const tmp = a[i]; a[i] = a[j]; a[j] = tmp; swaps++; writes += 2;
      }
      const t0 = performance.now();
      while (top > 0) {
        top--;
        let lo = stackL[top], hi = stackR[top];
        while (lo < hi) {
          const pivot = a[lo + Math.floor(Math.random() * (hi - lo + 1))];
          let lt = lo, i = lo, gt = hi;
          while (i <= gt) {
            compares++;
            if (a[i] < pivot) { swap(lt, i); lt++; i++; }
            else { compares++; if (a[i] > pivot) { swap(i, gt); gt--; } else i++; }
          }
          if ((lt - 1) - lo < hi - (gt + 1)) {
            if (gt + 1 < hi) { stackL[top] = gt + 1; stackR[top] = hi; top++; }
            hi = lt - 1;
          } else {
            if (lo < lt - 1) { stackL[top] = lo; stackR[top] = lt - 1; top++; }
            lo = gt + 1;
          }
        }
      }
      return { ms: performance.now() - t0, metrics: { compares, swaps, writes, compareKind: "compare" } };
    }

    function runMerge(src) {
      const a = src.slice(), n = a.length;
      let compares = 0, swaps = 0, writes = 0;
      const aux = new Array(n);
      function mergeRange(left, mid, right) {
        for (let idx = left; idx <= right; idx++) aux[idx] = a[idx];
        let i = left, j = mid + 1, k = left;
        while (i <= mid && j <= right) {
          compares++;
          if (aux[i] <= aux[j]) a[k++] = aux[i++]; else a[k++] = aux[j++];
          writes++;
        }
        while (i <= mid) { a[k++] = aux[i++]; writes++; }
        while (j <= right) { a[k++] = aux[j++]; writes++; }
      }
      function sortRec(left, right) {
        if (left >= right) return;
        const mid = left + ((right - left) >> 1);
        sortRec(left, mid); sortRec(mid + 1, right); mergeRange(left, mid, right);
      }
      const t0 = performance.now();
      if (n > 1) sortRec(0, n - 1);
      return { ms: performance.now() - t0, metrics: { compares, swaps, writes, compareKind: "compare" } };
    }

    function runHeap(src) {
      const a = src.slice(), n = a.length;
      let compares = 0, swaps = 0, writes = 0;
      function siftDown(heapSize, rootIdx) {
        let curr = rootIdx;
        while (true) {
          const l = 2 * curr + 1, r = 2 * curr + 2;
          let largest = curr;
          if (l < heapSize) { compares++; if (a[l] > a[largest]) largest = l; }
          if (r < heapSize) { compares++; if (a[r] > a[largest]) largest = r; }
          if (largest === curr) break;
          const tmp = a[curr]; a[curr] = a[largest]; a[largest] = tmp;
          swaps++; writes += 2; curr = largest;
        }
      }
      const t0 = performance.now();
      for (let i = (n >> 1) - 1; i >= 0; i--) siftDown(n, i);
      for (let end = n - 1; end > 0; end--) {
        const tmp = a[0]; a[0] = a[end]; a[end] = tmp;
        swaps++; writes += 2; siftDown(end, 0);
      }
      return { ms: performance.now() - t0, metrics: { compares, swaps, writes, compareKind: "compare" } };
    }

    function radixSortNonNegArray(arr, writeCounter) {
      const m = arr.length;
      if (m <= 1) return arr.slice();
      const work = arr.slice();
      let maxVal = work[0];
      for (let i = 1; i < m; i++) if (work[i] > maxVal) maxVal = work[i];
      const out = new Array(m);
      for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
        const cnt = new Array(10).fill(0);
        for (let i = 0; i < m; i++) cnt[Math.floor(work[i] / exp) % 10]++;
        for (let d = 1; d < 10; d++) cnt[d] += cnt[d - 1];
        for (let i = m - 1; i >= 0; i--) {
          const dig = Math.floor(work[i] / exp) % 10;
          cnt[dig]--; out[cnt[dig]] = work[i];
        }
        for (let i = 0; i < m; i++) { work[i] = out[i]; writeCounter.writes++; }
      }
      return work;
    }

    function runRadix(src) {
      const a = src.slice(), n = a.length;
      const writeCounter = { writes: 0 };
      const t0 = performance.now();
      if (n > 1) {
        const negAbs = [], nonNeg = [];
        for (let i = 0; i < n; i++) {
          if (a[i] < 0) negAbs.push(Math.abs(a[i])); else nonNeg.push(a[i]);
        }
        if (negAbs.length > 0) {
          const sortedNegAbs = radixSortNonNegArray(negAbs, writeCounter);
          let idx = 0;
          for (let i = sortedNegAbs.length - 1; i >= 0; i--) { a[idx++] = -sortedNegAbs[i]; writeCounter.writes++; }
          const sortedNonNeg = radixSortNonNegArray(nonNeg, writeCounter);
          for (let i = 0; i < sortedNonNeg.length; i++) { a[idx++] = sortedNonNeg[i]; writeCounter.writes++; }
        } else {
          const sorted = radixSortNonNegArray(a, writeCounter);
          for (let i = 0; i < n; i++) a[i] = sorted[i];
        }
      }
      return { ms: performance.now() - t0, metrics: { compares: null, swaps: 0, writes: writeCounter.writes, compareKind: "none" } };
    }

    const RUNNERS = {
      bubble: runBubble, selection: runSelection, insertion: runInsertion,
      quick: runQuick3WayRandom, merge: runMerge, heap: runHeap, radix: runRadix
    };

    self.onmessage = function(e) {
      const { runId, n, dist, algos } = e.data;
      const baseArr = generateArr(n, dist);
      for (const item of algos) {
        const fn = RUNNERS[item.type];
        if (!fn) continue;
        const res = fn(baseArr.slice());
        self.postMessage({ type: "algo_done", runId, name: item.name, ms: res.ms, metrics: res.metrics });
      }
      self.postMessage({ type: "all_done", runId });
    };
  `;

  const blob = new Blob([workerCode], { type: "application/javascript" });
  const url = URL.createObjectURL(blob);
  const worker = new Worker(url);
  URL.revokeObjectURL(url);
  return worker;
}

function runBenchmarkSuite() {
  const t = UI_TEXT[appSettings.lang] || UI_TEXT.vi;
  const n = Math.max(1, Number(els.benchSize?.value) || 100);
  const dist = els.benchDist?.value || "random";

  stopBenchmarkWorker("", true);
  benchResultsStale = false;
  benchRunning = true;
  const currentRunId = benchRunCounter;

  if (els.btnRunBench) {
    els.btnRunBench.disabled = true;
    els.btnRunBench.textContent = t.benchRunningChip;
  }
  const stopBtn = ensureStopButton();
  if (stopBtn) stopBtn.classList.remove("hidden");
  ensureBenchmarkScopeNote();

  const skipQuadratic = n >= 100000;
  const specs = [
    { type: "bubble", name: "Bubble Sort", skipLarge: skipQuadratic },
    { type: "selection", name: "Selection Sort", skipLarge: skipQuadratic },
    { type: "insertion", name: "Insertion Sort", skipLarge: skipQuadratic },
    { type: "quick", name: "Quick Sort", skipLarge: false },
    { type: "merge", name: "Merge Sort", skipLarge: false },
    { type: "heap", name: "Heap Sort", skipLarge: false },
    { type: "radix", name: "Radix Sort", skipLarge: false }
  ];

  const rows = specs.map((s) => ({ type: s.type, name: s.name, ms: null, skipped: s.skipLarge, metrics: null, done: s.skipLarge }));
  benchRowsSnapshot = rows;

  const activeSpecs = specs.filter((s) => !s.skipLarge);
  let activeIndex = 0;

  setBenchStatusText(t.benchWorkerRunning(n));
  renderBenchmarkRows(rows, activeSpecs[0]?.name || "");

  const worker = createBenchmarkWorker();
  benchWorker = worker;

  worker.onmessage = (ev) => {
    const data = ev.data;
    if (!benchRunning || data.runId !== currentRunId || currentRunId !== benchRunCounter || benchWorker !== worker) return;
    if (data.type === "algo_done") {
      const target = rows.find((x) => x.name === data.name);
      if (target) { target.ms = data.ms; target.metrics = data.metrics; target.done = true; }
      activeIndex += 1;
      const nextName = activeSpecs[activeIndex]?.name || "";
      if (activeIndex < activeSpecs.length) setBenchStatusText(t.benchWorkerStep(nextName, activeIndex + 1, activeSpecs.length));
      renderBenchmarkRows(rows, nextName);
    } else if (data.type === "all_done") {
      benchResultsStale = false;
      stopBenchmarkWorker(t.benchWorkerDone(n), false);
      renderBenchmarkRows(rows, "");
    }
  };

  worker.postMessage({ runId: currentRunId, n, dist, algos: activeSpecs.map((s) => ({ type: s.type, name: s.name })) });
}

function bindEvents() {
  els.modeViz.addEventListener("click", () => switchMode("visualize"));
  els.modeBench.addEventListener("click", () => switchMode("benchmark"));

  if (els.benchSize) els.benchSize.addEventListener("change", handleBenchmarkParamChange);
  if (els.benchDist) els.benchDist.addEventListener("change", handleBenchmarkParamChange);

  if (els.btnOpenSettings) els.btnOpenSettings.addEventListener("click", openSettingsModal);
  if (els.btnCloseSettings) els.btnCloseSettings.addEventListener("click", closeSettingsModal);
  if (els.settingsModal) {
    els.settingsModal.addEventListener("click", (e) => {
      if (e.target === els.settingsModal) closeSettingsModal();
    });
  }

  document.querySelectorAll("[data-settings-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchSettingsTab(btn.dataset.settingsTab));
  });

  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appSettings.theme = btn.dataset.themeChoice;
      applyThemeSetting();
      saveSettings();
    });
  });

  document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appSettings.lang = btn.dataset.langChoice;
      applyLanguageSetting();
      saveSettings();
    });
  });

  els.algoTabs.forEach((tab) => tab.addEventListener("click", () => setActiveAlgo(tab.dataset.algo)));

  els.btnOpenCompare.addEventListener("click", openCompareModal);
  els.btnCloseCompare.addEventListener("click", closeCompareModal);
  els.compareModal.addEventListener("click", (e) => {
    if (e.target === els.compareModal) closeCompareModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (els.settingsModal && !els.settingsModal.classList.contains("hidden")) closeSettingsModal();
      else if (!els.compareModal.classList.contains("hidden")) closeCompareModal();
    }
  });

  els.compareTargetSelect.addEventListener("change", (e) => {
    state.compareTarget = e.target.value;
    renderCompareModalContent();
  });

  els.presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.preset;
      setActivePreset(key);
      state.array = key === "random" ? makeRandomArray(7) : [...(PRESETS[key] || PRESETS.sample)];
      els.arrayInput.value = state.array.join(", ");
      rebuildSimulation(true);
    });
  });

  els.btnApply.addEventListener("click", () => {
    const parsed = parseInputArray(els.arrayInput.value);
    if (parsed.error) { showInputError(parsed.error); return; }
    setActivePreset("");
    state.array = parsed.values;
    rebuildSimulation(true);
  });

  els.arrayInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") els.btnApply.click();
  });

  els.btnFirst.addEventListener("click", () => { stopPlayback(); state.stepIndex = 0; renderAll(); });
  els.btnPrev.addEventListener("click", () => { stopPlayback(); state.stepIndex = Math.max(0, state.stepIndex - 1); renderAll(); });
  els.btnPlay.addEventListener("click", () => { if (state.playing) stopPlayback(); else startPlayback(); });
  els.btnNext.addEventListener("click", () => { stopPlayback(); state.stepIndex = Math.min(state.steps.length - 1, state.stepIndex + 1); renderAll(); });
  els.btnLast.addEventListener("click", () => { stopPlayback(); state.stepIndex = Math.max(0, state.steps.length - 1); renderAll(); });

  els.rateBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.rate = Number(btn.dataset.rate) || 1;
      els.rateBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (state.playing) startPlayback();
    });
  });

  els.stepScrubber.addEventListener("input", (e) => {
    stopPlayback();
    state.stepIndex = Number(e.target.value) || 0;
    renderAll();
  });

  els.speedSlider.addEventListener("input", (e) => {
    state.speedSlider = Number(e.target.value) || 6;
    els.speedValue.textContent = String(state.speedSlider);
    if (state.playing) startPlayback();
  });

  els.langCpp.addEventListener("click", () => {
    state.lang = "cpp";
    els.langCpp.classList.add("active");
    els.langPy.classList.remove("active");
    initCodeViewer();
    renderAll();
  });

  els.langPy.addEventListener("click", () => {
    state.lang = "py";
    els.langPy.classList.add("active");
    els.langCpp.classList.remove("active");
    initCodeViewer();
    renderAll();
  });

  els.btnRunBench.addEventListener("click", runBenchmarkSuite);
}

function init() {
  loadSavedSettings();
  initHeaderLogo();
  applyThemeSetting();
  els.arrayInput.value = state.array.join(", ");
  els.speedValue.textContent = String(state.speedSlider);
  bindEvents();
  applyLanguageSetting();
  rebuildSimulation(true);
}

init();