const LOGO_CANDIDATES = [
  "logo.png",
  "logo.jpg",
  "logo.jpeg",
  "logo.webp",
  "logo.svg",
  "assets/logo.png",
  "assets/logo.jpg",
  "images/logo.png",
  "../logo.png"
];

function initHeaderLogo() {
  const imgEl = document.querySelector(".header-logo-img");
  const fallbackEl = document.getElementById("header-fallback-icon");
  if (!imgEl || !fallbackEl) return;

  let idx = 0;
  const tryNext = () => {
    if (idx >= LOGO_CANDIDATES.length) {
      imgEl.style.display = "none";
      fallbackEl.style.display = "flex";
      return;
    }
    const candidate = LOGO_CANDIDATES[idx++];
    imgEl.onload = () => {
      imgEl.style.display = "block";
      fallbackEl.style.display = "none";
    };
    imgEl.onerror = tryNext;
    imgEl.src = candidate;
  };

  tryNext();
}

const CODE_SNIPPETS = {
  bubble: {
    cpp: [
      "#include <vector>",
      "#include <utility>",
      "using namespace std;",
      "",
      "void bubbleSort(vector<int>& a) {",
      "  int n = (int)a.size();",
      "  for (int i = 0; i < n - 1; ++i) {",
      "    bool changed = false;",
      "    for (int j = 0; j < n - 1 - i; ++j) {",
      "      if (a[j] > a[j + 1]) {",
      "        swap(a[j], a[j + 1]);",
      "        changed = true;",
      "      }",
      "    }",
      "    if (!changed) break;",
      "  }",
      "}"
    ],
    py: [
      "def bubble_sort(a):",
      "    n = len(a)",
      "    for i in range(n - 1):",
      "        changed = False",
      "        for j in range(n - 1 - i):",
      "            if a[j] > a[j + 1]:",
      "                a[j], a[j + 1] = a[j + 1], a[j]",
      "                changed = True",
      "        if not changed:",
      "            break",
      "    return a"
    ]
  },
  selection: {
    cpp: [
      "#include <vector>",
      "#include <utility>",
      "using namespace std;",
      "",
      "void selectionSort(vector<int>& a) {",
      "  int n = (int)a.size();",
      "  for (int i = 0; i < n - 1; ++i) {",
      "    int minIdx = i;",
      "    for (int j = i + 1; j < n; ++j) {",
      "      if (a[j] < a[minIdx]) minIdx = j;",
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
      "            a[i], a[min_idx] = a[min_idx], a[i]",
      "    return a"
    ]
  },
  insertion: {
    cpp: [
      "#include <vector>",
      "using namespace std;",
      "",
      "void insertionSort(vector<int>& a) {",
      "  int n = (int)a.size();",
      "  for (int i = 1; i < n; ++i) {",
      "    int key = a[i], j = i - 1;",
      "    while (j >= 0 && a[j] > key) {",
      "      a[j + 1] = a[j];",
      "      --j;",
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
      "        a[j + 1] = key",
      "    return a"
    ]
  },
  quick: {
    cpp: [
      "#include <vector>",
      "#include <utility>",
      "using namespace std;",
      "",
      "int partitionLomuto(vector<int>& a, int low, int high) {",
      "  int pivot = a[high], i = low - 1;",
      "  for (int j = low; j < high; ++j) {",
      "    if (a[j] <= pivot) {",
      "      ++i;",
      "      swap(a[i], a[j]);",
      "    }",
      "  }",
      "  swap(a[i + 1], a[high]);",
      "  return i + 1;",
      "}",
      "void quickSort(vector<int>& a, int low, int high) {",
      "  if (low < high) {",
      "    int pi = partitionLomuto(a, low, high);",
      "    quickSort(a, low, pi - 1);",
      "    quickSort(a, pi + 1, high);",
      "  }",
      "}"
    ],
    py: [
      "def partition_lomuto(a, low, high):",
      "    pivot, i = a[high], low - 1",
      "    for j in range(low, high):",
      "        if a[j] <= pivot:",
      "            i += 1",
      "            a[i], a[j] = a[j], a[i]",
      "    a[i + 1], a[high] = a[high], a[i + 1]",
      "    return i + 1",
      "",
      "def quick_sort(a, low, high):",
      "    if low < high:",
      "        pi = partition_lomuto(a, low, high)",
      "        quick_sort(a, low, pi - 1)",
      "        quick_sort(a, pi + 1, high)"
    ]
  },
  merge: {
    cpp: [
      "#include <vector>",
      "using namespace std;",
      "",
      "void mergeRange(vector<int>& a, int left, int mid, int right) {",
      "  vector<int> L(a.begin() + left, a.begin() + mid + 1);",
      "  vector<int> R(a.begin() + mid + 1, a.begin() + right + 1);",
      "  int i = 0, j = 0, k = left;",
      "  while (i < (int)L.size() && j < (int)R.size()) {",
      "    if (L[i] <= R[j]) a[k++] = L[i++];",
      "    else a[k++] = R[j++];",
      "  }",
      "  while (i < (int)L.size()) a[k++] = L[i++];",
      "  while (j < (int)R.size()) a[k++] = R[j++];",
      "}",
      "void mergeSort(vector<int>& a, int left, int right) {",
      "  if (left < right) {",
      "    int mid = left + (right - left) / 2;",
      "    mergeSort(a, left, mid);",
      "    mergeSort(a, mid + 1, right);",
      "    mergeRange(a, left, mid, right);",
      "  }",
      "}"
    ],
    py: [
      "def merge_range(a, left, mid, right):",
      "    L = a[left:mid + 1]",
      "    R = a[mid + 1:right + 1]",
      "    i = j = 0; k = left",
      "    while i < len(L) and j < len(R):",
      "        if L[i] <= R[j]:",
      "            a[k] = L[i]; i += 1",
      "        else:",
      "            a[k] = R[j]; j += 1",
      "        k += 1",
      "    while i < len(L): a[k] = L[i]; i += 1; k += 1",
      "    while j < len(R): a[k] = R[j]; j += 1; k += 1",
      "",
      "def merge_sort(a, left, right):",
      "    if left < right:",
      "        mid = (left + right) // 2",
      "        merge_sort(a, left, mid)",
      "        merge_sort(a, mid + 1, right)",
      "        merge_range(a, left, mid, right)"
    ]
  },
  heap: {
    cpp: [
      "#include <vector>",
      "#include <utility>",
      "using namespace std;",
      "",
      "void siftDown(vector<int>& a, int heapSize, int i) {",
      "  int largest = i, l = 2 * i + 1, r = 2 * i + 2;",
      "  if (l < heapSize && a[l] > a[largest]) largest = l;",
      "  if (r < heapSize && a[r] > a[largest]) largest = r;",
      "  if (largest != i) {",
      "    swap(a[i], a[largest]);",
      "    siftDown(a, heapSize, largest);",
      "  }",
      "}",
      "void heapSort(vector<int>& a) {",
      "  int n = (int)a.size();",
      "  for (int i = n / 2 - 1; i >= 0; --i) siftDown(a, n, i);",
      "  for (int end = n - 1; end > 0; --end) {",
      "    swap(a[0], a[end]);",
      "    siftDown(a, end, 0);",
      "  }",
      "}"
    ],
    py: [
      "def sift_down(a, heap_size, i):",
      "    largest, l, r = i, 2 * i + 1, 2 * i + 2",
      "    if l < heap_size and a[l] > a[largest]: largest = l",
      "    if r < heap_size and a[r] > a[largest]: largest = r",
      "    if largest != i:",
      "        a[i], a[largest] = a[largest], a[i]",
      "        sift_down(a, heap_size, largest)",
      "",
      "def heap_sort(a):",
      "    n = len(a)",
      "    for i in range(n // 2 - 1, -1, -1): sift_down(a, n, i)",
      "    for end in range(n - 1, 0, -1):",
      "        a[0], a[end] = a[end], a[0]",
      "        sift_down(a, end, 0)",
      "    return a"
    ]
  },
  radix: {
    cpp: [
      "#include <vector>",
      "#include <algorithm>",
      "using namespace std;",
      "",
      "void countSortByExp(vector<int>& a, int exp) {",
      "  int n = (int)a.size(), cnt[10] = {0};",
      "  for (int i = 0; i < n; ++i) cnt[(a[i] / exp) % 10]++;",
      "  for (int d = 1; d < 10; ++d) cnt[d] += cnt[d - 1];",
      "  vector<int> out(n);",
      "  for (int i = n - 1; i >= 0; --i) {",
      "    int dig = (a[i] / exp) % 10;",
      "    out[--cnt[dig]] = a[i];",
      "  }",
      "  for (int i = 0; i < n; ++i) a[i] = out[i];",
      "}",
      "void radixSort(vector<int>& a) {",
      "  if (a.empty()) return;",
      "  int mx = *max_element(a.begin(), a.end());",
      "  for (int exp = 1; mx / exp > 0; exp *= 10) countSortByExp(a, exp);",
      "}"
    ],
    py: [
      "def count_sort_by_exp(a, exp):",
      "    n = len(a)",
      "    cnt = [0] * 10",
      "    for x in a:",
      "        cnt[(x // exp) % 10] += 1",
      "    for d in range(1, 10):",
      "        cnt[d] += cnt[d - 1]",
      "    out = [0] * n",
      "    for i in range(n - 1, -1, -1):",
      "        dig = (a[i] // exp) % 10",
      "        cnt[dig] -= 1; out[cnt[dig]] = a[i]",
      "    for i in range(n): a[i] = out[i]",
      "",
      "def radix_sort(a):",
      "    if not a: return a",
      "    mx = max(a); exp = 1",
      "    while mx // exp > 0:",
      "        count_sort_by_exp(a, exp)",
      "        exp *= 10",
      "    return a"
    ]
  }
};

const ALGO_META = {
  bubble: {
    name: "Bubble Sort",
    sub: "Sắp xếp nổi bọt",
    subEn: "Adjacent pair swaps",
    tabSub: "Nổi bọt (So sánh)",
    tabSubEn: "Adjacent swap (Compare)",
    passLabelTitle: "LƯỢT",
    passLabelTitleEn: "PASS",
    compareLabelTitle: "SO SÁNH",
    compareLabelTitleEn: "COMPARISONS",
    swapLabelTitle: "ĐỔI CHỖ",
    swapLabelTitleEn: "SWAPS",
    mechanism: "So sánh cặp",
    mechanismEn: "Pairwise comparison",
    convention: "Quy ước thống nhất: 1 lần Đổi chỗ (swap) cập nhật 2 vị trí trên mảng chính = +2 Ghi dữ liệu (biến tạm và chỉ số không tính).",
    conventionEn: "Unified rule: 1 Swap updates 2 main-array slots = +2 Writes (temp variables and loop indices are not counted).",
    best: "O(n)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    stable: true,
    stableLabel: "Ổn định (Stable)",
    stableLabelEn: "Stable",
    idea: "So sánh từng cặp kề nhau và hoán vị khi a[j] > a[j + 1] để phần tử lớn nổi dần về cuối; dừng sớm nếu một lượt không phát sinh hoán vị.",
    ideaEn: "Compare adjacent pairs and swap when out of order so larger items move toward the end; stop early if a pass makes no swaps.",
    complexity: "Tốt nhất O(n) khi mảng đã có thứ tự và dừng sớm; Trung bình và Xấu nhất O(n²).",
    complexityEn: "Best O(n) on sorted input with early stop; Average and Worst O(n²).",
    spaceDetail: "O(1): chỉ sử dụng vài biến chỉ số, cờ changed và biến hoán vị tạm.",
    spaceDetailEn: "O(1): uses constant auxiliary memory for indices, a flag, and a swap temp.",
    reason: "Ổn định vì chỉ đổi chỗ khi a[j] > a[j + 1] nghiêm ngặt, giữ nguyên thứ tự các phần tử bằng nhau.",
    reasonEn: "Stable because swaps happen only on strict a[j] > a[j + 1], preserving relative order of equal items.",
    why: "Phù hợp cho mảng nhỏ, dữ liệu gần có thứ tự hoặc trực quan hóa cách hoán vị kề nhau hoạt động.",
    whyEn: "Suited for small arrays, nearly sorted inputs, or visualizing adjacent element swaps."
  },
  selection: {
    name: "Selection Sort",
    sub: "Sắp xếp chọn",
    subEn: "Select minimum per pass",
    tabSub: "Chọn (So sánh)",
    tabSubEn: "Select min (Compare)",
    passLabelTitle: "LƯỢT",
    passLabelTitleEn: "PASS",
    compareLabelTitle: "SO SÁNH",
    compareLabelTitleEn: "COMPARISONS",
    swapLabelTitle: "ĐỔI CHỖ",
    swapLabelTitleEn: "SWAPS",
    mechanism: "So sánh cặp",
    mechanismEn: "Pairwise comparison",
    convention: "Quy ước thống nhất: 1 lần Đổi chỗ (swap) cập nhật 2 vị trí trên mảng chính = +2 Ghi dữ liệu (biến tạm và chỉ số không tính).",
    conventionEn: "Unified rule: 1 Swap updates 2 main-array slots = +2 Writes (temp variables and loop indices are not counted).",
    best: "O(n²)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    stable: false,
    stableLabel: "Không ổn định (Unstable)",
    stableLabelEn: "Unstable",
    idea: "Ở mỗi lượt i, dò tìm phần tử nhỏ nhất (điều kiện nghiêm ngặt a[j] < a[minIdx]) trên đoạn [i..n - 1] rồi hoán vị đưa về vị trí i khi minIdx != i.",
    ideaEn: "In each pass i, find the minimum element (strict a[j] < a[minIdx]) in [i..n - 1] and swap it into position i when minIdx != i.",
    complexity: "Luôn O(n²) ở mọi trường hợp vì vòng lặp trong luôn quét hết đoạn chưa sắp xếp còn lại.",
    complexityEn: "Always O(n²) across all cases because the inner loop scans the remaining unsorted suffix.",
    spaceDetail: "O(1): sắp xếp tại chỗ, chỉ dùng biến chỉ số và biến tạm.",
    spaceDetailEn: "O(1): sorts in-place using only index variables and a temporary swap variable.",
    reason: "Không ổn định vì hoán vị giữa vị trí i và minIdx ở xa nhau có thể đảo thứ tự các phần tử trùng nhau.",
    reasonEn: "Unstable because swapping non-adjacent indices i and minIdx can reorder equal elements.",
    why: "Phù hợp khi muốn giới hạn số lần đổi chỗ (tối đa n - 1 hoán vị) trên tập nhỏ.",
    whyEn: "Useful on small data when minimizing swap count (at most n - 1 swaps) matters."
  },
  insertion: {
    name: "Insertion Sort",
    sub: "Sắp xếp chèn",
    subEn: "Insert into sorted prefix",
    tabSub: "Chèn (So sánh)",
    tabSubEn: "Insert key (Compare)",
    passLabelTitle: "LẦN CHÈN",
    passLabelTitleEn: "INSERTION",
    compareLabelTitle: "SO SÁNH",
    compareLabelTitleEn: "COMPARISONS",
    swapLabelTitle: "DỊCH CHUYỂN",
    swapLabelTitleEn: "SHIFTS",
    mechanism: "So sánh cặp",
    mechanismEn: "Pairwise comparison",
    convention: "Quy ước thống nhất: mỗi lần dịch sang phải (a[j+1] = a[j]) = +1 Dịch chuyển và +1 Ghi; đặt key vào vị trí mới (a[j+1] = key) = +1 Ghi.",
    conventionEn: "Unified rule: each right shift (a[j+1] = a[j]) = +1 Shift and +1 Write; placing key (a[j+1] = key) = +1 Write.",
    best: "O(n)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    stable: true,
    stableLabel: "Ổn định (Stable)",
    stableLabelEn: "Stable",
    idea: "Duy trì tiền tố [0..i - 1] đã có thứ tự; lấy giá trị khóa key = a[i], dịch các phần tử lớn hơn key sang phải (+1 Ghi mỗi lần dịch) rồi gán key vào chỉ số j + 1 (+1 Ghi).",
    ideaEn: "Maintain a sorted prefix [0..i - 1]; take key = a[i], shift elements > key right (+1 Write per shift), then write key at j + 1 (+1 Write).",
    complexity: "Tốt nhất O(n) trên mảng đã có thứ tự; Trung bình và Xấu nhất O(n²).",
    complexityEn: "Best O(n) on already-sorted arrays; Average and Worst O(n²).",
    spaceDetail: "O(1): chỉ dùng vài biến chỉ số và biến lưu giá trị khóa key.",
    spaceDetailEn: "O(1): uses constant extra space for loop indices and the current key.",
    reason: "Ổn định vì chỉ dịch các phần tử lớn hơn key (a[j] > key), bảo toàn thứ tự các phần tử bằng nhau.",
    reasonEn: "Stable because only elements strictly greater than key shift right, preserving equal items.",
    why: "Rất hiệu quả cho mảng nhỏ, dữ liệu đã/gần có thứ tự hoặc bổ sung phần tử theo luồng (online).",
    whyEn: "Effective for small arrays, nearly sorted inputs, or online incremental insertion."
  },
  quick: {
    name: "Quick Sort",
    sub: "Sắp xếp nhanh",
    subEn: "Partition around pivot",
    tabSub: "Nhanh (So sánh)",
    tabSubEn: "Pivot split (Compare)",
    passLabelTitle: "PHÂN HOẠCH",
    passLabelTitleEn: "PARTITION",
    compareLabelTitle: "SO SÁNH",
    compareLabelTitleEn: "COMPARISONS",
    swapLabelTitle: "ĐỔI CHỖ",
    swapLabelTitleEn: "SWAPS",
    mechanism: "So sánh cặp",
    mechanismEn: "Pairwise comparison",
    convention: "Quy ước thống nhất: 1 lần Đổi chỗ (swap) cập nhật 2 vị trí trên mảng chính = +2 Ghi dữ liệu. Mô phỏng dùng Lomuto (pivot = a[high]).",
    conventionEn: "Unified rule: 1 Swap updates 2 main-array slots = +2 Writes. Visualizer uses Lomuto partition (pivot = a[high]).",
    best: "O(n log n)",
    avg: "O(n log n)",
    worst: "O(n²)",
    space: "O(log n)",
    stable: false,
    stableLabel: "Không ổn định (Unstable)",
    stableLabelEn: "Unstable",
    idea: "Chọn chốt (pivot = a[high] theo Lomuto), gom phần tử <= pivot về phía trái, đưa chốt vào vị trí cuối cùng pi và đệ quy hai nhánh.",
    ideaEn: "Pick Lomuto pivot (a[high]), group items <= pivot on the left, place pivot at final index pi, and recurse on both sides.",
    complexity: "Tốt nhất và Trung bình O(n log n); Xấu nhất O(n²) ở Lomuto khi mảng đã xếp, giảm dần hoặc toàn trùng.",
    complexityEn: "Best and Average O(n log n); Lomuto Worst O(n²) on sorted, reverse-sorted, or all-equal inputs.",
    spaceDetail: "O(log n) trung bình cho ngăn xếp đệ quy; tối đa O(n) ở trường hợp xấu nhất của Lomuto (bản Benchmark dùng Random Pivot + 3-way khử đệ quy).",
    spaceDetailEn: "O(log n) average call stack; up to O(n) in Lomuto worst case (Benchmark uses iterative Random Pivot + 3-way partition).",
    reason: "Không ổn định vì các phép hoán vị khi phân hoạch có thể làm đổi thứ tự tương đối của các khóa trùng nhau.",
    reasonEn: "Unstable because partition swaps can alter the relative order of equal keys.",
    why: "Dữ liệu lớn trong bộ nhớ khi cần tốc độ thực tế cao (thực tế thường chọn chốt ngẫu nhiên/trung vị hoặc phân hoạch 3 chiều).",
    whyEn: "Large in-memory datasets needing high practical speed (random/median pivot or 3-way partition is often used)."
  },
  merge: {
    name: "Merge Sort",
    sub: "Sắp xếp trộn",
    subEn: "Split and merge halves",
    tabSub: "Trộn (So sánh)",
    tabSubEn: "Merge sort (Compare)",
    passLabelTitle: "LẦN TRỘN",
    passLabelTitleEn: "MERGE",
    compareLabelTitle: "SO SÁNH",
    compareLabelTitleEn: "COMPARISONS",
    swapLabelTitle: "ĐỔI CHỖ",
    swapLabelTitleEn: "SWAPS",
    mechanism: "So sánh cặp",
    mechanismEn: "Pairwise comparison",
    convention: "Quy ước thống nhất: mỗi lần ghi phần tử vào mảng chính a[k] = +1 Ghi dữ liệu (không hoán đổi cặp).",
    conventionEn: "Unified rule: each write to main array a[k] = +1 Write (no pairwise swaps).",
    best: "O(n log n)",
    avg: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)",
    stable: true,
    stableLabel: "Ổn định (Stable)",
    stableLabelEn: "Stable",
    idea: "Chia đôi đoạn hiện tại (Divide) cho đến khi còn 1 phần tử, rồi trộn (Merge) hai nửa đã sắp xếp thành đoạn tăng dần.",
    ideaEn: "Divide the range into halves down to size 1, then merge sorted halves into an ordered segment.",
    complexity: "Luôn O(n log n) ở mọi trường hợp (Best, Average, Worst) nhờ chia đôi cân bằng.",
    complexityEn: "Guaranteed O(n log n) across Best, Average, and Worst cases due to balanced halving.",
    spaceDetail: "O(n): cần mảng phụ kích thước tuyến tính để lưu/trộn các đoạn con.",
    spaceDetailEn: "O(n): requires linear auxiliary space to hold/merge subarrays.",
    reason: "Ổn định vì khi hai phần tử bằng nhau (L[i] <= R[j]), thuật toán ưu tiên lấy từ nửa trái trước.",
    reasonEn: "Stable because on ties (L[i] <= R[j]) it picks from the left half first, keeping original order.",
    why: "Cần hiệu năng O(n log n) đảm bảo trong mọi tình huống và bắt buộc giữ tính ổn định.",
    whyEn: "When guaranteed O(n log n) time and stability are required regardless of input order."
  },
  heap: {
    name: "Heap Sort",
    sub: "Sắp xếp vun đống",
    subEn: "Max-Heap extraction",
    tabSub: "Vun đống (So sánh)",
    tabSubEn: "Max-Heap (Compare)",
    passLabelTitle: "TỔNG LẦN VUN",
    passLabelTitleEn: "SIFT CALLS",
    compareLabelTitle: "SO SÁNH",
    compareLabelTitleEn: "COMPARISONS",
    swapLabelTitle: "ĐỔI CHỖ",
    swapLabelTitleEn: "SWAPS",
    mechanism: "So sánh cặp",
    mechanismEn: "Pairwise comparison",
    convention: "Quy ước thống nhất: 1 lần Đổi chỗ (swap) cập nhật 2 vị trí trên mảng chính = +2 Ghi dữ liệu. Tổng lần vun tính cả Pha 1 và Pha 2.",
    conventionEn: "Unified rule: 1 Swap updates 2 main-array slots = +2 Writes. Sift calls count both Phase 1 and Phase 2.",
    best: "O(n log n)",
    avg: "O(n log n)",
    worst: "O(n log n)",
    space: "O(1)",
    stable: false,
    stableLabel: "Không ổn định (Unstable)",
    stableLabelEn: "Unstable",
    idea: "Xây Max-Heap bằng siftDown (Pha 1), sau đó lặp lại việc đưa gốc lớn nhất về cuối đoạn và vun lại đống trên phần còn lại (Pha 2).",
    ideaEn: "Build a Max-Heap via siftDown (Phase 1), then repeatedly swap the root max to the end and sift down the remaining heap (Phase 2).",
    complexity: "Luôn O(n log n) ở cả Best, Average và Worst.",
    complexityEn: "Always O(n log n) in Best, Average, and Worst cases.",
    spaceDetail: "O(1): thao tác trực tiếp trên mảng với bộ nhớ phụ hằng số.",
    spaceDetailEn: "O(1): operates in-place on the array with constant extra memory.",
    reason: "Không ổn định vì hoán vị phần tử gốc ở đầu mảng với phần tử ở cuối đoạn có thể làm đổi thứ tự phần tử trùng.",
    reasonEn: "Unstable because swapping the root with the last heap item can change relative order of duplicates.",
    why: "Cần đảm bảo O(n log n) mọi trường hợp và tiết kiệm bộ nhớ phụ O(1).",
    whyEn: "When guaranteed O(n log n) worst-case time and O(1) extra space are desired."
  },
  radix: {
    name: "Radix Sort",
    sub: "Sắp xếp theo chữ số",
    subEn: "LSD digit sorting",
    tabSub: "Cơ số (Theo chữ số)",
    tabSubEn: "By digits (Digit)",
    passLabelTitle: "HÀNG SỐ",
    passLabelTitleEn: "DIGIT EXP",
    compareLabelTitle: "SO SÁNH",
    compareLabelTitleEn: "COMPARISONS",
    swapLabelTitle: "ĐỔI CHỖ",
    swapLabelTitleEn: "SWAPS",
    mechanism: "Theo chữ số",
    mechanismEn: "Digit-based",
    convention: "Quy ước thống nhất: Radix Sort xếp theo chữ số nên không so sánh cặp khóa (—); mỗi lần ghi phần tử vào mảng chính a[i] = +1 Ghi dữ liệu.",
    conventionEn: "Unified rule: Radix Sort sorts by digits without key comparisons (—); each write into main array a[i] = +1 Write.",
    best: "O(d · (n + k))",
    avg: "O(d · (n + k))",
    worst: "O(d · (n + k))",
    space: "O(n + k)",
    stable: true,
    stableLabel: "Ổn định (Stable)",
    stableLabelEn: "Stable",
    idea: "Sắp xếp ổn định từng lượt theo từng hàng chữ số từ đơn vị (exp = 1) lên hàng cao hơn cho tới khi vượt giá trị lớn nhất.",
    ideaEn: "Stably sort pass by pass from least significant digit (exp = 1) upward until past the maximum value.",
    complexity: "O(d · (n + k)) với d là số chữ số lớn nhất và k = 10 hệ thập phân.",
    complexityEn: "O(d · (n + k)) where d is max digit count and k = 10.",
    spaceDetail: "O(n + k): dùng mảng phụ kích thước n để ghi ngược ổn định và mảng đếm 10 chữ số.",
    spaceDetailEn: "O(n + k): uses an output array of size n for stable placement and a 10-bucket count array.",
    reason: "Ổn định vì duyệt ngược từ cuối mảng khi ghi vào mảng tạm, giữ nguyên thứ tự các phần tử cùng chữ số.",
    reasonEn: "Stable because iterating backward when placing items preserves relative order within each digit bucket.",
    why: "Tập lớn số nguyên không âm (hoặc số nguyên tách dấu âm/dương) có độ dài chữ số nhỏ hoặc cố định.",
    whyEn: "Large integer sets (non-negative directly, or negative/non-negative split by sign) with small or bounded digit counts."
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
        diffWay: `${rAlgo.name} partitions items stably by digit place without pairwise comparisons, whereas ${cAlgo.name} compares elements directly.`,
        currEdge: isCurrRadix
          ? `${rAlgo.name} excels on large integer arrays when digit count d is small.`
          : `${cAlgo.name} handles floats, arbitrary objects, and custom comparison rules.`,
        otherEdge: isCurrRadix
          ? `${cAlgo.name} works across general data types without needing an O(n) output buffer.`
          : `${rAlgo.name} scales linearly with n on integers with bounded digits.`,
        shortSpeech: `${cAlgo.name} compares element pairs directly, while ${rAlgo.name} groups items stably by digit place.`
      };
    }

    return {
      diffWay: `${rAlgo.name} xếp ổn định theo từng hàng chữ số mà không so sánh cặp trực tiếp, còn ${cAlgo.name} so sánh trực tiếp giá trị giữa các phần tử.`,
      currEdge: isCurrRadix
        ? `${rAlgo.name} nổi bật trên mảng lớn số nguyên có ít chữ số.`
        : `${cAlgo.name} áp dụng được cho số thực, cấu trúc phức tạp và tiêu chí so sánh tùy biến.`,
      otherEdge: isCurrRadix
        ? `${cAlgo.name} không phụ thuộc vào số chữ số và không cần mảng phụ theo n.`
        : `${rAlgo.name} chạy tuyến tính theo n khi dữ liệu là số nguyên ít chữ số.`,
      shortSpeech: `${cAlgo.name} đối chiếu từng cặp phần tử, còn ${rAlgo.name} phân loại ổn định theo từng chữ số.`
    };
  }

  if (isEn) {
    return {
      diffWay: `${curr.name} (${curr.subEn}) and ${other.name} (${other.subEn}) organize elements through distinct selection/partition rules and swap/write patterns.`,
      currEdge: `${curr.name} fits when its ${curr.avg} average time, ${curr.space} space, and ${curr.stable ? "stable" : "unstable"} behavior match the input.`,
      otherEdge: `${other.name} fits when its ${other.avg} average time, ${other.space} space, and ${other.stable ? "stable" : "unstable"} behavior fit better.`,
      shortSpeech: `${curr.name} and ${other.name} trade off time complexity, auxiliary memory, and stability in different ways.`
    };
  }

  return {
    diffWay: `${curr.name} (${curr.sub}) và ${other.name} (${other.sub}) khác nhau ở cách chọn phần tử, phạm vi so sánh và số lần ghi/đổi chỗ.`,
    currEdge: `${curr.name} phù hợp khi ưu tiên đặc tính ${curr.avg} (trung bình), bộ nhớ phụ ${curr.space} và tính ${curr.stable ? "ổn định" : "không ổn định"}.`,
    otherEdge: `${other.name} phù hợp hơn khi cần đặc tính ${other.avg} (trung bình), bộ nhớ phụ ${other.space} và tính ${other.stable ? "ổn định" : "không ổn định"}.`,
    shortSpeech: `${curr.name} và ${other.name} khác nhau về cách dịch chuyển phần tử và sự đánh đổi giữa tốc độ, bộ nhớ phụ và tính ổn định.`
  };
}

const FLOWCHARTS = {
  bubble: {
    start: "Bắt đầu (mảng a, n)",
    step1: "Lượt i = 0..n-2; changed = false; duyệt j = 0..n-2-i",
    cond: "a[j] > a[j+1]?",
    yesBranch: "swap(a[j], a[j+1]) (+2 ghi); changed = true",
    noBranch: "Giữ nguyên vị trí",
    afterLoop: "Hết vòng j: kiểm tra !changed → dừng sớm / tiếp i",
    end: "Kết thúc"
  },
  selection: {
    start: "Bắt đầu (mảng a, n)",
    step1: "i = 0..n-2; minIdx = i; duyệt j = i+1..n-1",
    cond: "a[j] < a[minIdx]?",
    yesBranch: "Cập nhật minIdx = j",
    noBranch: "Giữ minIdx hiện tại",
    afterLoop: "Hết vòng j: nếu minIdx != i → swap (+2 ghi)",
    end: "Kết thúc"
  },
  insertion: {
    start: "Bắt đầu (mảng a, n)",
    step1: "i = 1..n-1; key = a[i]; j = i-1",
    cond: "j >= 0 và a[j] > key?",
    yesBranch: "a[j+1] = a[j] (+1 dịch, +1 ghi); j--",
    noBranch: "Dừng vòng dịch",
    afterLoop: "Gán a[j+1] = key (+1 ghi); tiếp i",
    end: "Kết thúc"
  },
  quick: {
    start: "Bắt đầu quickSort(low, high)",
    step1: "low < high? pivot = a[high]; i = low-1; duyệt j",
    cond: "a[j] <= pivot?",
    yesBranch: "i++; swap(a[i], a[j]) (+2 ghi)",
    noBranch: "Giữ ở vùng > pivot",
    afterLoop: "swap(a[i+1], a[high]) (+2 ghi); đệ quy 2 nhánh",
    end: "Kết thúc"
  },
  merge: {
    start: "Bắt đầu mergeSort(left, right)",
    step1: "left < right? Chia tại mid; tách L, R",
    cond: "L[i] <= R[j]?",
    yesBranch: "Ghi L[i++] vào a[k++] (+1 ghi)",
    noBranch: "Ghi R[j++] vào a[k++] (+1 ghi)",
    afterLoop: "Ghi phần dư L hoặc R vào a[k++] (+1 ghi/lần)",
    end: "Kết thúc"
  },
  heap: {
    start: "Bắt đầu xây Max-Heap (Pha 1)",
    step1: "siftDown tìm largest trong (i, l, r)",
    cond: "largest != i?",
    yesBranch: "swap(a[i], a[largest]) (+2 ghi); siftDown tiếp",
    noBranch: "Đạt tính chất Max-Heap",
    afterLoop: "Pha 2: swap(a[0], a[end]) (+2 ghi); siftDown(end, 0)",
    end: "Kết thúc"
  },
  radix: {
    start: "Bắt đầu (tìm maxVal; exp = 1)",
    step1: "Lặp khi maxVal / exp > 0",
    cond: "Hàng số hiện tại còn chữ số?",
    yesBranch: "Đếm tần suất & ghi ngược ổn định",
    noBranch: "Thoát vòng lặp hàng số",
    afterLoop: "Ghi lại a (+1 ghi/phần tử); tăng exp *= 10",
    end: "Kết thúc"
  }
};

const PRESETS = {
  sample: [2, 5, 1, 7, 8, 3, 6, 4],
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
    legSorted: "Đã cố định (chốt / đoạn xong)",
    legPivot: "Chốt",
    legKey: "Khóa",
    stageScaleNote: "Chiều cao cột chuẩn hóa tương đối để hiển thị rõ (kể cả số âm); giá trị thật hiển thị trên từng cột.",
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
    plainTitle: "Đối chiếu nhanh cơ chế hoạt động",
    plainSub: "Tóm tắt thực tế",
    plain1Title: "Xử lý phần tử",
    plain1Desc: "Bubble đẩy phần tử lớn dần về cuối qua từng cặp kề nhau; Selection chọn nhỏ nhất đưa lên đầu; Insertion chèn từng phần tử vào vị trí đúng phía trước.",
    plain2Title: "Chia để trị và theo chữ số",
    plain2Desc: "Quick phân hoạch quanh chốt; Merge chia đôi và trộn; Heap rút dần gốc Max-Heap; Radix phân loại theo từng hàng chữ số.",
    plain3Title: "Dữ liệu gần có thứ tự",
    plain3Desc: "Bubble (có cờ dừng sớm) và Insertion chạy nhanh trên dữ liệu đã hoặc gần có thứ tự; Selection vẫn quét hết phần còn lại.",
    plain4Title: "Bộ nhớ và điều kiện dữ liệu",
    plain4Desc: "Merge tốn thêm mảng phụ O(n) nhưng ổn định; Radix chạy nhanh với số nguyên có ít chữ số (hỗ trợ cả số âm bằng cách tách dấu/trị tuyệt đối).",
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
      "Quy ước đo thực tế 100% từ mã chạy thật: (1) Mỗi thuật toán nhận bản sao mảng độc lập ([...baseArr]) sinh cho kích thước N và dạng dữ liệu đã chọn; ở N ≥ 100.000 nhóm O(n²) tự bỏ qua để tránh treo trình duyệt. (2) Đổi chỗ vs Dịch chuyển: 1 lần Đổi chỗ (Bubble, Selection, Quick, Heap) = +2 Ghi vào mảng chính; ở Insertion Sort, mỗi lần dịch sang phải a[j+1] = a[j] = +1 Dịch chuyển và +1 Ghi, cộng thêm +1 Ghi khi đặt key vào a[j+1]. (3) Merge Sort đếm thực tế số lần ghi vào mảng phụ và ghi ngược về mảng chính; Radix Sort chạy thật trên từng hàng chữ số LSD (có hỗ trợ tách/đảo dấu cho số âm) và đếm thực tế số lần ghi vào mảng tạm + ghi ngược về mảng chính (Đổi chỗ = 0, So sánh = —). (4) Quick Sort ở Benchmark dùng Random Pivot + 3-way partitioning + khử đệ quy để tránh suy biến O(n²) và tràn stack ở 1.000.000 phần tử.",
    benchSkipped: "Bỏ qua do N ≥ 100.000",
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
      `Đang chạy thật trên ${formatBigCount(n)} phần tử — nhóm O(n²) có thể mất vài giây, vui lòng đợi hoặc bấm "⏹ Dừng".`,
    benchWorkerRunning: (n) => `Đang chạy đánh giá thực tế cả 7 thuật toán (${formatBigCount(n)} phần tử) — bấm "⏹ Dừng" bất cứ lúc nào.`,
    benchWorkerStep: (name, idx, total) => `Đang chạy thực tế ${name} (${idx}/${total})...`,
    benchWorkerDone: (n) => `Hoàn tất chạy đánh giá thực tế cả 7 thuật toán trên ${formatBigCount(n)} phần tử.`,
    benchWorkerStopped: "Đã dừng đánh giá và hủy tiến trình đang chạy. Bạn có thể chọn cấu hình và bấm Chạy đánh giá.",
    helpItems: [
      "<strong>Dữ liệu:</strong> Chọn 1 trong 7 thuật toán, bấm dữ liệu mẫu hoặc nhập tối đa 16 số nguyên rồi bấm <strong>Áp dụng</strong>.",
      "<strong>Mô phỏng:</strong> Dùng <strong>Chạy / Tạm dừng</strong>, <strong>Lùi</strong>, <strong>Tiến</strong>, <strong>Đầu</strong>, <strong>Cuối</strong> và thanh điều chỉnh tốc độ.",
      "<strong>Màu cột:</strong> Xanh dương là đang xét; đỏ là đổi chỗ hoặc ghi vào mảng; xanh lá là chốt đã yên vị trí cuối hoặc đoạn đã cố định; tím/vàng là chốt hoặc khóa.",
      "<strong>Đánh giá quy mô lớn:</strong> Chuyển sang tab <strong>Đánh giá quy mô lớn</strong> để chạy thực tế cả 7 thuật toán theo kích thước mảng."
    ],
    aboutItems: [
      "<strong>Mục đích:</strong> Trực quan hóa từng bước thuật toán sắp xếp, lưu đồ khối, mã nguồn C++/Python và kiểm thử hiệu năng thực tế trên tập dữ liệu lớn.",
      "<strong>So sánh:</strong> Số lần đối chiếu giá trị phần tử/điều kiện (với Radix Sort là — vì phân loại theo chữ số).",
      "<strong>Đổi chỗ / Dịch chuyển:</strong> Số lần hoán đổi cặp phần tử (1 đổi chỗ = +2 ghi) hoặc số lần dịch chuyển phần tử sang phải ở Insertion Sort (+1 dịch, +1 ghi mỗi lần dịch, +1 ghi khi đặt key).",
      "<strong>Ghi dữ liệu:</strong> Đếm số lần ghi giá trị vào mảng chính (và mảng đệm/thùng chứa ở chế độ benchmark thực thi thật)."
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
    plainTitle: "Quick mechanism overview",
    plainSub: "Practical summary",
    plain1Title: "Element handling",
    plain1Desc: "Bubble shifts larger items right via adjacent swaps; Selection picks the minimum each pass; Insertion places each item into its sorted spot.",
    plain2Title: "Divide-and-conquer & digits",
    plain2Desc: "Quick partitions around a pivot; Merge splits and merges; Heap extracts from a Max-Heap; Radix sorts by digit place.",
    plain3Title: "Nearly sorted input",
    plain3Desc: "Bubble (with early stop) and Insertion run fast on sorted/nearly sorted data; Selection still scans the remaining suffix.",
    plain4Title: "Memory & input constraints",
    plain4Desc: "Merge uses O(n) extra space but stays stable; Radix runs by digit place (supporting negatives via sign splitting/reversal).",
    benchTitle: "Large-scale benchmark (100 – 1,000,000 items)",
    benchMetricNote: "Real array execution · Time (ms) · Operation counts",
    benchSizeLabel: "Array size (n):",
    benchDistLabel: "Distribution:",
    benchRunBtn: "Run benchmark",
    benchStopBtn: "⏹ Stop",
    benchScopeBanner: (algoName) =>
      `Executes all 7 algorithms for real on independent copies of the generated array (selected algorithm above: ${algoName} is highlighted).`,
    benchSelectedBadge: "Selected",
    benchFootnote:
      "Real-execution rules: (1) Each algorithm runs for real on its own copy of the generated array for size N and distribution; for N ≥ 100,000, O(n²) algorithms are skipped to prevent UI freeze. (2) Swaps vs Shifts: 1 Swap (Bubble, Selection, Quick, Heap) = +2 main-array Writes; in Insertion Sort, each right shift a[j+1] = a[j] = +1 Shift and +1 Write, plus +1 Write when placing key at a[j+1]. (3) Merge Sort counts actual buffer writes and main-array copy-backs; Radix Sort runs real LSD digit passes (splitting/reversing negative values cleanly) and counts actual output/main-array writes (Swaps = 0, Comparisons = —). (4) Benchmark Quick Sort uses Random Pivot + 3-way partitioning + iterative stack to prevent O(n²) degradation and stack overflow at 1,000,000 items.",
    benchSkipped: "Skipped for N ≥ 100,000",
    benchRunningChip: "Running...",
    benchQueuedChip: "Queued",
    benchSwapShort: "Swaps",
    benchShiftShort: "Shifts",
    benchWriteShort: "Writes",
    benchParamChangedStale: (n, distLabel) =>
      `Showing results from the previous run — click "Run benchmark" to update for the new setup (${formatBigCount(n)} items · ${distLabel}).`,
    benchParamChangedEmpty: (n, distLabel) =>
      `Selected ${formatBigCount(n)} items (${distLabel}) — click "Run benchmark" to run all 7 algorithms.`,
    benchHeavyQuadraticHint: (n) =>
      `Running for real on ${formatBigCount(n)} items — O(n²) algorithms may take a few seconds; wait or click "⏹ Stop".`,
    benchWorkerRunning: (n) => `Running real benchmark for all 7 algorithms (${formatBigCount(n)} items) — click "⏹ Stop" anytime.`,
    benchWorkerStep: (name, idx, total) => `Running ${name} (${idx}/${total})...`,
    benchWorkerDone: (n) => `Finished real benchmark for all 7 algorithms on ${formatBigCount(n)} items.`,
    benchWorkerStopped: "Benchmark stopped and cancelled. Select a setup and click Run benchmark.",
    helpItems: [
      "<strong>Data:</strong> Pick one of 7 algorithms, choose a preset or enter up to 16 integers, then click <strong>Apply</strong>.",
      "<strong>Playback:</strong> Use <strong>Run / Pause</strong>, <strong>Prev</strong>, <strong>Next</strong>, <strong>First</strong>, <strong>Last</strong>, and the speed slider.",
      "<strong>Bar colors:</strong> Blue is inspecting; red is swap or array write; teal marks final pivot placement or sorted regions; purple/amber mark pivot or key.",
      "<strong>Benchmark:</strong> Switch to <strong>Benchmark</strong> to run all 7 algorithms for real across array sizes."
    ],
    aboutItems: [
      "<strong>Purpose:</strong> Step-by-step sorting visualizer, flowcharts, C++/Python snippets, and real large-scale benchmarks.",
      "<strong>Comparisons:</strong> Element/condition comparisons (shown as — for Radix Sort since it sorts by digit buckets).",
      "<strong>Swaps / Shifts:</strong> Pairwise swaps (1 swap = +2 writes) or right shifts in Insertion Sort (+1 shift, +1 write per shift, +1 write when placing key).",
      "<strong>Writes:</strong> Counts writes into the main array (and auxiliary/output buffers in real benchmark execution)."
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
  if (noteEl) {
    noteEl.textContent = t.stageScaleNote;
  }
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
    scopeEl.style.cssText =
      "margin: 10px 0 12px; padding: 9px 12px; border-radius: 8px; font-size: 13px; line-height: 1.45; border: 1px solid rgba(96, 165, 250, 0.32); background: rgba(59, 130, 246, 0.08);";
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

  const benchTitle = els.benchView.querySelector(".bench-header h2, .bench-title, h2");
  if (benchTitle) benchTitle.textContent = t.benchTitle;

  const benchNote = els.benchView.querySelector(".bench-metric-note, .bench-header span");
  if (benchNote) benchNote.textContent = t.benchMetricNote;

  const sizeLabel = els.benchSize ? els.benchSize.previousElementSibling : null;
  if (sizeLabel && sizeLabel.tagName === "LABEL") sizeLabel.textContent = t.benchSizeLabel;

  const distLabel = els.benchDist ? els.benchDist.previousElementSibling : null;
  if (distLabel && distLabel.tagName === "LABEL") distLabel.textContent = t.benchDistLabel;

  if (els.btnRunBench) {
    els.btnRunBench.style.minWidth = "136px";
    if (!benchRunning) {
      els.btnRunBench.textContent = t.benchRunBtn;
    }
  }

  const stopBtn = ensureStopButton();
  if (stopBtn) {
    stopBtn.textContent = t.benchStopBtn;
  }

  ensureBenchmarkScopeNote();

  const footEl = els.benchView.querySelector(".bench-footnote, .bench-note");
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

  setText("leg-comparing", t.legComparing);
  setText("leg-swapping", t.legSwapping);
  setText("leg-unsorted", t.legUnsorted);
  setText("leg-sorted", t.legSorted);
  setText("leg-pivot", t.legPivot);
  setText("leg-key", t.legKey);

  setText("label-plain-title", t.plainTitle);
  setText("label-plain-sub", t.plainSub);
  setText("plain-item-1-title", t.plain1Title);
  setText("plain-item-1-desc", t.plain1Desc);
  setText("plain-item-2-title", t.plain2Title);
  setText("plain-item-2-desc", t.plain2Desc);
  setText("plain-item-3-title", t.plain3Title);
  setText("plain-item-3-desc", t.plain3Desc);
  setText("plain-item-4-title", t.plain4Title);
  setText("plain-item-4-desc", t.plain4Desc);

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
    if (key && t.presets[key]) {
      btn.textContent = t.presets[key];
    }
  });

  els.algoTabs.forEach((tab) => {
    const meta = ALGO_META[tab.dataset.algo];
    const subSpan = tab.querySelector(".algo-tab-sub-label, .tab-text span");
    if (meta && subSpan) {
      subSpan.textContent = isEn ? meta.tabSubEn : meta.tabSub;
    }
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

function makeRandomArray(len = 8) {
  const arr = [];
  for (let i = 0; i < len; i++) {
    arr.push(Math.floor(Math.random() * 25) + 1);
  }
  return arr;
}

function parseInputArray(rawText) {
  const isEn = appSettings.lang === "en";
  if (!rawText || !rawText.trim()) {
    return { values: [] };
  }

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
      return {
        error: isEn ? `"${p}" is not a valid integer.` : `Giá trị "${p}" không phải là số nguyên hợp lệ.`
      };
    }
    const val = Number(p);
    if (val < -999 || val > 999) {
      return {
        error: isEn ? `Value ${val} is outside -999..999.` : `Giá trị ${val} nằm ngoài khoảng -999 đến 999.`
      };
    }
    nums.push(val);
  }

  return { values: nums };
}

function validateAlgoInput() {
  return "";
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
  for (const v of values) {
    totalMap[v] = (totalMap[v] || 0) + 1;
  }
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
    comparing: Array.isArray(meta.comparing) ? [...meta.comparing] : [],
    swapping: Array.isArray(meta.swapping) ? [...meta.swapping] : [],
    sorted: Array.isArray(meta.sorted) ? [...meta.sorted] : [],
    pivotIndex: meta.pivotIndex ?? null,
    keyIndex: meta.keyIndex ?? null,
    minIndex: meta.minIndex ?? null,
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
        desc: "Không có phần tử nào cần so sánh hoặc xử lý; mảng rỗng đã ở trạng thái hợp lệ.",
        vars: ["n = 0", "compare = 0", "swap = 0", "write = 0"],
        sorted: [],
        cppLine: 6,
        pyLine: 2
      })
    ];
  }
  return [
    createStepSnapshot(a, stats, {
      badge: "HOÀN TẤT",
      heading: `Mảng có 1 phần tử (giá trị ${a[0]} tại chỉ số 0)`,
      desc: `Với n = 1, ${ALGO_META[algoKey]?.name || "thuật toán"} không cần so sánh hay di chuyển phần tử.`,
      vars: ["n = 1", `a[0] = ${a[0]}`, "compare = 0", "swap = 0", "write = 0"],
      sorted: [0],
      cppLine: 5,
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

  steps.push(
    createStepSnapshot(a, stats, {
      badge: "KHỞI TẠO",
      heading: `Khởi tạo mảng gồm ${n} phần tử`,
      desc: `Mảng ban đầu: [${a.join(", ")}]. Đẩy dần phần tử lớn nhất chưa cố định về cuối đoạn qua từng lượt.`,
      vars: [`n = ${n}`, `bound = ${n - 1}`],
      sorted: [],
      cppLine: 5,
      pyLine: 1
    })
  );

  for (let i = 0; i < n - 1; i++) {
    let changed = false;
    const bound = n - 1 - i;
    stats.passLabel = String(i + 1);

    steps.push(
      createStepSnapshot(a, stats, {
        badge: `LƯỢT ${i + 1}`,
        heading: `Bắt đầu lượt ${i + 1}: duyệt j từ 0 đến ${bound - 1}`,
        desc: `Khởi tạo cờ changed = false để kiểm tra lượt này có đổi chỗ hay không.`,
        vars: [`n = ${n}`, `i = ${i}`, `j = 0`, `bound = ${bound}`, `changed = false`],
        sorted: [...sorted],
        cppLine: 7,
        pyLine: 3
      })
    );

    for (let j = 0; j < bound; j++) {
      stats.compare += 1;
      const shouldSwap = a[j] > a[j + 1];
      steps.push(
        createStepSnapshot(a, stats, {
          badge: "SO SÁNH",
          heading: `Đối chiếu cặp kề a[${j}] (${a[j]}) và a[${j + 1}] (${a[j + 1]})`,
          desc: shouldSwap
            ? `Vì a[${j}] (${a[j]}) > a[${j + 1}] (${a[j + 1]}) nên hoán vị hai phần tử kề nhau.`
            : `Vì a[${j}] (${a[j]}) <= a[${j + 1}] (${a[j + 1]}) nên cặp phần tử đã đúng thứ tự.`,
          pointerIndex: j,
          comparing: [j, j + 1],
          sorted: [...sorted],
          vars: [`n = ${n}`, `i = ${i}`, `j = ${j}`, `bound = ${bound}`, `changed = ${changed}`],
          cppLine: 10,
          pyLine: 6
        })
      );

      if (shouldSwap) {
        const tmp = a[j];
        a[j] = a[j + 1];
        a[j + 1] = tmp;
        stats.swap += 1;
        stats.write += 2;
        changed = true;

        steps.push(
          createStepSnapshot(a, stats, {
            badge: "ĐỔI CHỖ",
            heading: `Đổi chỗ phần tử tại chỉ số ${j} và ${j + 1} (+1 đổi chỗ, +2 ghi)`,
            desc: `Ghi vào 2 vị trí a[${j}] và a[${j + 1}] trên mảng chính (+2 ghi dữ liệu), đặt changed = true.`,
            pointerIndex: j + 1,
            swapping: [j, j + 1],
            sorted: [...sorted],
            vars: [`n = ${n}`, `i = ${i}`, `j = ${j}`, `bound = ${bound}`, `changed = true`, `write = ${stats.write}`],
            cppLine: 11,
            pyLine: 7
          })
        );
      }
    }

    sorted.add(bound);
    steps.push(
      createStepSnapshot(a, stats, {
        badge: "CỐ ĐỊNH",
        heading: `Cố định chỉ số ${bound} (giá trị a[${bound}] = ${a[bound]})`,
        desc: `Phần tử lớn nhất của đoạn chưa sắp xếp đã về đúng vị trí cuối lượt tại chỉ số ${bound}.`,
        sorted: [...sorted],
        vars: [`n = ${n}`, `i = ${i}`, `bound = ${bound}`, `changed = ${changed}`],
        cppLine: 15,
        pyLine: 9
      })
    );

    if (!changed) {
      for (let k = 0; k < bound; k++) sorted.add(k);
      steps.push(
        createStepSnapshot(a, stats, {
          badge: "DỪNG SỚM",
          heading: `Dừng sớm sau lượt ${i + 1}`,
          desc: `Không có lần đổi chỗ nào ở lượt này nên mảng đã sắp xếp tăng dần hoàn toàn.`,
          sorted: Array.from({ length: n }, (_, idx) => idx),
          vars: [`n = ${n}`, `i = ${i}`, `changed = false`],
          cppLine: 15,
          pyLine: 9
        })
      );
      break;
    }
  }

  const finalSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push(
    createStepSnapshot(a, stats, {
      badge: "HOÀN TẤT",
      heading: "Hoàn tất sắp xếp nổi bọt",
      desc: `Mảng kết quả: [${a.join(", ")}] sau ${stats.compare} phép so sánh, ${stats.swap} lần đổi chỗ và ${stats.write} lần ghi dữ liệu (${stats.swap} × 2 = ${stats.write}).`,
      sorted: finalSorted,
      vars: [`n = ${n}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
      cppLine: 17,
      pyLine: 11
    })
  );

  return steps;
}

function generateSelectionSteps(inputArr) {
  if (inputArr.length <= 1) return buildEmptyOrSingleSteps(inputArr, "selection");
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };
  const sorted = new Set();

  steps.push(
    createStepSnapshot(a, stats, {
      badge: "KHỞI TẠO",
      heading: `Khởi tạo mảng gồm ${n} phần tử`,
      desc: `Mảng ban đầu: [${a.join(", ")}]. Mỗi lượt tìm phần tử nhỏ nhất (điều kiện a[j] < a[minIdx]) trên [i..n-1] rồi đưa về chỉ số i khi minIdx != i.`,
      vars: [`n = ${n}`, `i = 0`],
      sorted: [],
      cppLine: 5,
      pyLine: 1
    })
  );

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    stats.passLabel = String(i + 1);

    steps.push(
      createStepSnapshot(a, stats, {
        badge: `LƯỢT ${i + 1}`,
        heading: `Lượt ${i + 1}: khởi tạo minIdx = ${i} (giá trị a[${i}] = ${a[minIdx]})`,
        desc: `Duyệt j từ ${i + 1} đến ${n - 1} để tìm phần tử nhỏ hơn nghiêm ngặt (${a[minIdx]}).`,
        pointerIndex: i,
        minIndex: minIdx,
        sorted: [...sorted],
        vars: [`n = ${n}`, `i = ${i}`, `minIdx = ${minIdx}`, `minVal = ${a[minIdx]}`],
        cppLine: 8,
        pyLine: 4
      })
    );

    for (let j = i + 1; j < n; j++) {
      stats.compare += 1;
      const isSmaller = a[j] < a[minIdx];
      if (isSmaller) minIdx = j;

      steps.push(
        createStepSnapshot(a, stats, {
          badge: isSmaller ? "CẬP NHẬT MIN" : "SO SÁNH",
          heading: `So sánh a[${j}] (${a[j]}) với min hiện tại tại chỉ số ${minIdx} (${a[minIdx]})`,
          desc: isSmaller
            ? `Vì a[${j}] (${a[j]}) < ${a[minIdx]} nên cập nhật minIdx = ${j}.`
            : a[j] === a[minIdx]
              ? `Vì a[${j}] bằng ${a[minIdx]} (không nhỏ hơn nghiêm ngặt) nên giữ nguyên minIdx = ${minIdx}, tránh đổi chỗ dư thừa.`
              : `Vì a[${j}] (${a[j]}) lớn hơn ${a[minIdx]} nên giữ nguyên minIdx = ${minIdx}.`,
          pointerIndex: j,
          comparing: [j],
          minIndex: minIdx,
          sorted: [...sorted],
          vars: [`n = ${n}`, `i = ${i}`, `j = ${j}`, `minIdx = ${minIdx}`, `minVal = ${a[minIdx]}`],
          cppLine: 10,
          pyLine: 6
        })
      );
    }

    if (minIdx !== i) {
      const tmp = a[i];
      a[i] = a[minIdx];
      a[minIdx] = tmp;
      stats.swap += 1;
      stats.write += 2;

      steps.push(
        createStepSnapshot(a, stats, {
          badge: "ĐỔI CHỖ",
          heading: `Đổi chỗ chỉ số ${i} và ${minIdx} (+1 đổi chỗ, +2 ghi)`,
          desc: `Ghi vào 2 vị trí a[${i}] và a[${minIdx}] trên mảng chính (+2 ghi dữ liệu).`,
          pointerIndex: i,
          swapping: [i, minIdx],
          sorted: [...sorted],
          vars: [`n = ${n}`, `i = ${i}`, `minIdx = ${minIdx}`, `a[${i}] = ${a[i]}`, `write = ${stats.write}`],
          cppLine: 13,
          pyLine: 9
        })
      );
    }

    sorted.add(i);
    steps.push(
      createStepSnapshot(a, stats, {
        badge: "CỐ ĐỊNH",
        heading: `Cố định chỉ số ${i} (giá trị a[${i}] = ${a[i]})`,
        desc: minIdx === i
          ? `minIdx == i nên không cần đổi chỗ; đoạn [0..${i}] đã có đủ các phần tử nhỏ nhất.`
          : `Đoạn [0..${i}] đã có đủ các phần tử nhỏ nhất theo đúng thứ tự.`,
        sorted: [...sorted],
        vars: [`n = ${n}`, `i = ${i}`, `fixedIdx = ${i}`],
        cppLine: 7,
        pyLine: 3
      })
    );
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push(
    createStepSnapshot(a, stats, {
      badge: "HOÀN TẤT",
      heading: "Hoàn tất sắp xếp chọn",
      desc: `Mảng kết quả: [${a.join(", ")}] sau ${stats.compare} phép so sánh, ${stats.swap} lần đổi chỗ và ${stats.write} lần ghi dữ liệu (${stats.swap} × 2 = ${stats.write}).`,
      sorted: allSorted,
      vars: [`n = ${n}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
      cppLine: 16,
      pyLine: 10
    })
  );

  return steps;
}

function generateInsertionSteps(inputArr) {
  if (inputArr.length <= 1) return buildEmptyOrSingleSteps(inputArr, "insertion");
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };

  steps.push(
    createStepSnapshot(a, stats, {
      badge: "KHỞI TẠO",
      heading: `Khởi tạo mảng gồm ${n} phần tử`,
      desc: `Mảng ban đầu: [${a.join(", ")}]. Coi [0] là đoạn đã sắp xếp; mỗi lần dịch sang phải = +1 dịch chuyển và +1 ghi, đặt key = +1 ghi.`,
      vars: [`n = ${n}`, `sortedPrefix = [0..0]`],
      sorted: [0],
      cppLine: 4,
      pyLine: 1
    })
  );

  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;
    stats.passLabel = String(i);
    const prevSorted = Array.from({ length: i }, (_, idx) => idx);

    steps.push(
      createStepSnapshot(a, stats, {
        badge: `CHÈN ${i}`,
        heading: `Lần chèn ${i}: lấy khóa key = a[${i}] = ${key}`,
        desc: `Dò ngược chỉ số j từ ${j} về 0 để tìm vị trí chèn cho khóa key = ${key}.`,
        pointerIndex: i,
        keyIndex: i,
        sorted: prevSorted,
        vars: [`i = ${i}`, `j = ${j}`, `key = ${key}`],
        cppLine: 7,
        pyLine: 3
      })
    );

    while (j >= 0) {
      stats.compare += 1;
      const shouldShift = a[j] > key;

      steps.push(
        createStepSnapshot(a, stats, {
          badge: "SO SÁNH",
          heading: `So sánh a[${j}] (${a[j]}) với khóa key (${key})`,
          desc: shouldShift
            ? `Vì a[${j}] (${a[j]}) > key (${key}) nên dịch phần tử tại chỉ số ${j} sang chỉ số ${j + 1} (+1 dịch chuyển, +1 ghi).`
            : `Vì a[${j}] (${a[j]}) <= key (${key}) nên dừng dịch và đặt key vào chỉ số ${j + 1} (+1 ghi).`,
          pointerIndex: j,
          comparing: [j],
          keyIndex: i,
          sorted: prevSorted,
          vars: [`i = ${i}`, `j = ${j}`, `key = ${key}`],
          cppLine: 8,
          pyLine: 5
        })
      );

      if (!shouldShift) break;

      a[j + 1] = a[j];
      stats.swap += 1;
      stats.write += 1;
      const shiftedIdx = j;
      j -= 1;

      steps.push(
        createStepSnapshot(a, stats, {
          badge: "DỊCH CHUYỂN",
          heading: `Dịch ${a[shiftedIdx + 1]} từ chỉ số ${shiftedIdx} sang ${shiftedIdx + 1} (+1 dịch, +1 ghi)`,
          desc: `Ghi 1 lần vào mảng chính a[${shiftedIdx + 1}] (tổng dịch chuyển = ${stats.swap}, tổng ghi = ${stats.write}), cập nhật j = ${j}.`,
          pointerIndex: shiftedIdx + 1,
          swapping: [shiftedIdx, shiftedIdx + 1],
          keyIndex: i,
          sorted: prevSorted,
          vars: [`i = ${i}`, `j = ${j}`, `key = ${key}`, `shift = ${stats.swap}`, `write = ${stats.write}`],
          cppLine: 9,
          pyLine: 6
        })
      );
    }

    const insertIndex = j + 1;
    a[insertIndex] = key;
    stats.write += 1;
    const doneSorted = Array.from({ length: i + 1 }, (_, idx) => idx);

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "CHÈN KEY",
        heading: `Gán key = ${key} vào chỉ số ${insertIndex} (+1 ghi)`,
        desc: `Ghi 1 lần vào mảng chính tại a[${insertIndex}] (tổng ghi = ${stats.write}); đoạn [0..${i}] đã có thứ tự.`,
        pointerIndex: insertIndex,
        keyIndex: null,
        sorted: doneSorted,
        vars: [`i = ${i}`, `j = ${j}`, `insertIdx = ${insertIndex}`, `key = ${key}`, `write = ${stats.write}`],
        cppLine: 12,
        pyLine: 8
      })
    );
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push(
    createStepSnapshot(a, stats, {
      badge: "HOÀN TẤT",
      heading: "Hoàn tất sắp xếp chèn",
      desc: `Mảng kết quả: [${a.join(", ")}] sau ${stats.compare} phép so sánh, ${stats.swap} lần dịch chuyển (+${stats.swap} ghi dịch) và ${n - 1} lần đặt key (+${n - 1} ghi key) = ${stats.write} lần ghi dữ liệu.`,
      keyIndex: null,
      sorted: allSorted,
      vars: [`n = ${n}`, `compare = ${stats.compare}`, `shift = ${stats.swap}`, `write = ${stats.write}`],
      cppLine: 14,
      pyLine: 9
    })
  );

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

  steps.push(
    createStepSnapshot(a, stats, {
      badge: "KHỞI TẠO",
      heading: `Khởi tạo mảng gồm ${n} phần tử`,
      desc: `Mảng ban đầu: [${a.join(", ")}]. Thực hiện phân hoạch Lomuto (pivot = a[high]) và đệ quy hai nhánh trái, phải.`,
      vars: [`n = ${n}`, `low = 0`, `high = ${n - 1}`],
      sorted: [],
      cppLine: 16,
      pyLine: 10
    })
  );

  function partition(low, high) {
    partCount += 1;
    let partSwaps = 0;
    const pivotIdx = high;
    const pivot = a[pivotIdx];
    let i = low - 1;
    stats.passLabel = String(partCount);

    steps.push(
      createStepSnapshot(a, stats, {
        badge: `CHỌN CHỐT ${partCount}`,
        heading: `Phân hoạch [${low}..${high}]: chọn chốt pivot = a[${pivotIdx}] = ${pivot}`,
        desc: `Khởi tạo biên trái i = ${i} và duyệt j từ ${low} đến ${high - 1}.`,
        pointerIndex: pivotIdx,
        pivotIndex: pivotIdx,
        sorted: [...sorted],
        vars: [`part = ${partCount}`, `low = ${low}`, `high = ${high}`, `pivot = ${pivot}`, `i = ${i}`],
        cppLine: 6,
        pyLine: 2
      })
    );

    for (let j = low; j < high; j++) {
      stats.compare += 1;
      const lePivot = a[j] <= pivot;

      steps.push(
        createStepSnapshot(a, stats, {
          badge: "SO SÁNH",
          heading: `So sánh a[${j}] (${a[j]}) với chốt pivot (${pivot})`,
          desc: lePivot
            ? `Vì a[${j}] (${a[j]}) <= pivot (${pivot}) nên tăng i và đưa phần tử tại chỉ số ${j} sang vùng bên trái.`
            : `Vì a[${j}] (${a[j]}) > pivot (${pivot}) nên giữ phần tử tại chỉ số ${j} ở vùng bên phải.`,
          pointerIndex: j,
          comparing: [j],
          pivotIndex: pivotIdx,
          sorted: [...sorted],
          vars: [`low = ${low}`, `high = ${high}`, `j = ${j}`, `i = ${i}`, `pivot = ${pivot}`],
          cppLine: 8,
          pyLine: 4
        })
      );

      if (lePivot) {
        i += 1;
        if (i !== j) {
          const tmp = a[i];
          a[i] = a[j];
          a[j] = tmp;
          stats.swap += 1;
          partSwaps += 1;
          stats.write += 2;

          steps.push(
            createStepSnapshot(a, stats, {
              badge: "ĐỔI CHỖ",
              heading: `Hoán vị chỉ số ${i} và ${j} (+1 đổi chỗ, +2 ghi)`,
              desc: `Ghi vào 2 vị trí a[${i}] và a[${j}] trên mảng chính (+2 ghi dữ liệu).`,
              pointerIndex: i,
              swapping: [i, j],
              pivotIndex: pivotIdx,
              sorted: [...sorted],
              vars: [`i = ${i}`, `j = ${j}`, `pivot = ${pivot}`, `write = ${stats.write}`],
              cppLine: 10,
              pyLine: 6
            })
          );
        }
      }
    }

    const pi = i + 1;
    if (pi !== pivotIdx) {
      const tmp = a[pi];
      a[pi] = a[pivotIdx];
      a[pivotIdx] = tmp;
      stats.swap += 1;
      partSwaps += 1;
      stats.write += 2;

      steps.push(
        createStepSnapshot(a, stats, {
          badge: "ĐẶT CHỐT",
          heading: `Đổi chỗ chỉ số ${pi} và ${pivotIdx} (+1 đổi chỗ, +2 ghi) để đưa chốt về pi = ${pi}`,
          desc: `Ghi vào 2 vị trí a[${pi}] và a[${pivotIdx}] trên mảng chính (+2 ghi dữ liệu).`,
          pointerIndex: pi,
          swapping: [pi, pivotIdx],
          pivotIndex: pi,
          sorted: [...sorted],
          vars: [`pi = ${pi}`, `pivot = ${pivot}`, `write = ${stats.write}`],
          cppLine: 13,
          pyLine: 7
        })
      );
    }

    sorted.add(pi);
    steps.push(
      createStepSnapshot(a, stats, {
        badge: "CHỐT ĐÃ YÊN VỊ",
        heading: `Chốt giá trị ${a[pi]} đã yên vị tại chỉ số pi = ${pi}`,
        desc: pi === pivotIdx && partSwaps === 0
          ? `Chốt đã nằm sẵn ở cuối đoạn [${low}..${high}] nên không cần đổi chỗ; tiếp tục phân hoạch nhánh trái [${low}..${pi - 1}] và nhánh phải [${pi + 1}..${high}].`
          : `Tiếp tục phân hoạch nhánh trái [${low}..${pi - 1}] và nhánh phải [${pi + 1}..${high}].`,
        pointerIndex: pi,
        sorted: [...sorted],
        vars: [`pi = ${pi}`, `left = [${low}..${pi - 1}]`, `right = [${pi + 1}..${high}]`],
        cppLine: 14,
        pyLine: 8
      })
    );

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

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push(
    createStepSnapshot(a, stats, {
      badge: "HOÀN TẤT",
      heading: "Hoàn tất Quick Sort (Lomuto)",
      desc: `Mảng kết quả: [${a.join(", ")}] sau ${partCount} lần phân hoạch, ${stats.compare} phép so sánh, ${stats.swap} lần đổi chỗ và ${stats.write} lần ghi dữ liệu.`,
      sorted: allSorted,
      vars: [`n = ${n}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
      cppLine: 22,
      pyLine: 14
    })
  );

  return steps;
}

function generateMergeSteps(inputArr) {
  if (inputArr.length <= 1) return buildEmptyOrSingleSteps(inputArr, "merge");
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };
  let mergeCount = 0;

  steps.push(
    createStepSnapshot(a, stats, {
      badge: "KHỞI TẠO",
      heading: `Khởi tạo mảng gồm ${n} phần tử`,
      desc: `Mảng ban đầu: [${a.join(", ")}]. Chia đôi liên tục rồi trộn hai nửa đã sắp xếp trở lại mảng chính (+1 ghi mỗi lần ghi vào a[k]).`,
      vars: [`n = ${n}`, `left = 0`, `right = ${n - 1}`],
      sorted: [],
      cppLine: 15,
      pyLine: 14
    })
  );

  function mergeRange(left, mid, right) {
    mergeCount += 1;
    stats.passLabel = String(mergeCount);

    const leftPart = a.slice(left, mid + 1);
    const rightPart = a.slice(mid + 1, right + 1);
    let i = 0;
    let j = 0;
    let k = left;

    steps.push(
      createStepSnapshot(a, stats, {
        badge: `TRỘN ${mergeCount}`,
        heading: `Bắt đầu trộn đoạn [${left}..${mid}] và [${mid + 1}..${right}]`,
        desc: `Tách nửa trái L = [${leftPart.join(", ")}] và nửa phải R = [${rightPart.join(", ")}] để ghi tuần tự vào chỉ số k từ ${left} đến ${right}.`,
        pointerIndex: k,
        comparing: [left, mid + 1],
        vars: [`merge = ${mergeCount}`, `left = ${left}`, `mid = ${mid}`, `right = ${right}`, `k = ${k}`],
        cppLine: 7,
        pyLine: 4
      })
    );

    while (i < leftPart.length && j < rightPart.length) {
      stats.compare += 1;
      const takeLeft = leftPart[i] <= rightPart[j];

      steps.push(
        createStepSnapshot(a, stats, {
          badge: "SO SÁNH",
          heading: `So sánh phần tử tạm L[${i}] (${leftPart[i]}) và R[${j}] (${rightPart[j]})`,
          desc: takeLeft
            ? `L[${i}] <= R[${j}] nên chọn giá trị ${leftPart[i]} để ghi vào chỉ số k = ${k} của mảng chính (+1 ghi).`
            : `L[${i}] > R[${j}] nên chọn giá trị ${rightPart[j]} để ghi vào chỉ số k = ${k} của mảng chính (+1 ghi).`,
          pointerIndex: k,
          comparing: [Math.min(n - 1, left + i), Math.min(n - 1, mid + 1 + j)],
          vars: [`i = ${i}`, `j = ${j}`, `k = ${k}`],
          cppLine: 9,
          pyLine: 6
        })
      );

      const chosen = takeLeft ? leftPart[i++] : rightPart[j++];
      a[k] = chosen;
      stats.write += 1;

      steps.push(
        createStepSnapshot(a, stats, {
          badge: "GHI MẢNG",
          heading: `Ghi ${chosen} vào a[${k}] (+1 ghi)`,
          desc: `Tăng chỉ số ghi k lên ${k + 1} (tổng ghi dữ liệu = ${stats.write}).`,
          pointerIndex: k,
          swapping: [k],
          vars: [`i = ${i}`, `j = ${j}`, `k = ${k + 1}`, `write = ${stats.write}`],
          cppLine: takeLeft ? 9 : 10,
          pyLine: takeLeft ? 7 : 9
        })
      );
      k += 1;
    }

    while (i < leftPart.length) {
      const chosen = leftPart[i++];
      a[k] = chosen;
      stats.write += 1;
      steps.push(
        createStepSnapshot(a, stats, {
          badge: "GHI DƯ L",
          heading: `Ghi phần dư L (${chosen}) vào a[${k}] (+1 ghi)`,
          desc: `Nửa phải R đã hết nên ghi tiếp phần còn lại của L vào a[${k}] (tổng ghi = ${stats.write}).`,
          pointerIndex: k,
          swapping: [k],
          vars: [`i = ${i}`, `k = ${k + 1}`, `write = ${stats.write}`],
          cppLine: 12,
          pyLine: 11
        })
      );
      k += 1;
    }

    while (j < rightPart.length) {
      const chosen = rightPart[j++];
      a[k] = chosen;
      stats.write += 1;
      steps.push(
        createStepSnapshot(a, stats, {
          badge: "GHI DƯ R",
          heading: `Ghi phần dư R (${chosen}) vào a[${k}] (+1 ghi)`,
          desc: `Nửa trái L đã hết nên ghi tiếp phần còn lại của R vào a[${k}] (tổng ghi = ${stats.write}).`,
          pointerIndex: k,
          swapping: [k],
          vars: [`j = ${j}`, `k = ${k + 1}`, `write = ${stats.write}`],
          cppLine: 13,
          pyLine: 12
        })
      );
      k += 1;
    }

    const rangeSorted = left === 0 && right === n - 1 ? Array.from({ length: n }, (_, idx) => idx) : [];
    steps.push(
      createStepSnapshot(a, stats, {
        badge: "XONG TRỘN",
        heading: `Hoàn tất trộn đoạn chỉ số [${left}..${right}]`,
        desc: `Đoạn sau trộn: [${a.slice(left, right + 1).join(", ")}].`,
        sorted: rangeSorted,
        vars: [`merge = ${mergeCount}`, `range = [${left}..${right}]`, `write = ${stats.write}`],
        cppLine: 14,
        pyLine: 12
      })
    );
  }

  function mergeSortRec(left, right) {
    if (left < right) {
      const mid = left + Math.floor((right - left) / 2);
      steps.push(
        createStepSnapshot(a, stats, {
          badge: "CHIA ĐÔI",
          heading: `Chia đoạn [${left}..${right}] tại chỉ số mid = ${mid}`,
          desc: `Tách thành nhánh trái [${left}..${mid}] và nhánh phải [${mid + 1}..${right}] trước khi trộn.`,
          pointerIndex: mid,
          comparing: [left, right],
          vars: [`left = ${left}`, `mid = ${mid}`, `right = ${right}`],
          cppLine: 17,
          pyLine: 16
        })
      );
      mergeSortRec(left, mid);
      mergeSortRec(mid + 1, right);
      mergeRange(left, mid, right);
    }
  }

  mergeSortRec(0, n - 1);

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push(
    createStepSnapshot(a, stats, {
      badge: "HOÀN TẤT",
      heading: "Hoàn tất Merge Sort",
      desc: `Mảng kết quả: [${a.join(", ")}] sau ${mergeCount} lần trộn, ${stats.compare} phép so sánh và ${stats.write} lần ghi dữ liệu vào mảng chính.`,
      sorted: allSorted,
      vars: [`n = ${n}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
      cppLine: 22,
      pyLine: 19
    })
  );

  return steps;
}

function generateHeapSteps(inputArr) {
  if (inputArr.length <= 1) return buildEmptyOrSingleSteps(inputArr, "heap");
  const a = [...inputArr];
  const n = a.length;
  const steps = [];
  const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };
  const sorted = new Set();
  let totalSiftCalls = 0;

  steps.push(
    createStepSnapshot(a, stats, {
      badge: "KHỞI TẠO",
      heading: `Khởi tạo mảng gồm ${n} phần tử`,
      desc: `Mảng ban đầu: [${a.join(", ")}]. Pha 1 xây Max-Heap từ dưới lên; Pha 2 rút gốc lớn nhất (chỉ số 0) đưa về cuối và vun lại đống.`,
      vars: [`n = ${n}`, `heapSize = ${n}`, `siftCalls = 0`],
      sorted: [],
      cppLine: 14,
      pyLine: 9
    })
  );

  function siftDown(heapSize, rootIdx, phaseLabel) {
    totalSiftCalls += 1;
    stats.passLabel = String(totalSiftCalls);
    let curr = rootIdx;

    while (true) {
      const left = 2 * curr + 1;
      const right = 2 * curr + 2;
      let largest = curr;

      if (left < heapSize) {
        stats.compare += 1;
        if (a[left] > a[largest]) largest = left;
        steps.push(
          createStepSnapshot(a, stats, {
            badge: phaseLabel,
            heading: `${phaseLabel} (lần vun ${totalSiftCalls}): so sánh nút cha a[${curr}] (${a[curr]}) với con trái a[${left}] (${a[left]})`,
            desc: `Chỉ số lớn nhất tạm thời trong cụm là largest = ${largest}.`,
            pointerIndex: curr,
            comparing: [curr, left],
            sorted: [...sorted],
            vars: [`siftCalls = ${totalSiftCalls}`, `heapSize = ${heapSize}`, `curr = ${curr}`, `left = ${left}`, `largest = ${largest}`],
            cppLine: 7,
            pyLine: 3
          })
        );
      }

      if (right < heapSize) {
        stats.compare += 1;
        if (a[right] > a[largest]) largest = right;
        steps.push(
          createStepSnapshot(a, stats, {
            badge: phaseLabel,
            heading: `${phaseLabel} (lần vun ${totalSiftCalls}): so sánh với con phải a[${right}] (${a[right]})`,
            desc: `Chỉ số lớn nhất tạm thời trong cụm là largest = ${largest}.`,
            pointerIndex: largest,
            comparing: [largest, right],
            sorted: [...sorted],
            vars: [`siftCalls = ${totalSiftCalls}`, `heapSize = ${heapSize}`, `curr = ${curr}`, `right = ${right}`, `largest = ${largest}`],
            cppLine: 8,
            pyLine: 4
          })
        );
      }

      if (largest === curr) break;

      const tmp = a[curr];
      a[curr] = a[largest];
      a[largest] = tmp;
      stats.swap += 1;
      stats.write += 2;

      steps.push(
        createStepSnapshot(a, stats, {
          badge: "SIFT DOWN",
          heading: `Đổi chỗ chỉ số ${curr} và ${largest} (+1 đổi chỗ, +2 ghi)`,
          desc: `Ghi vào 2 vị trí a[${curr}] và a[${largest}] trên mảng chính (+2 ghi dữ liệu) rồi tiếp tục hạ vun từ ${largest}.`,
          pointerIndex: largest,
          swapping: [curr, largest],
          sorted: [...sorted],
          vars: [`siftCalls = ${totalSiftCalls}`, `heapSize = ${heapSize}`, `curr = ${curr}`, `largest = ${largest}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
          cppLine: 10,
          pyLine: 6
        })
      );

      curr = largest;
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(n, i, "PHA 1 · XÂY HEAP");
  }

  for (let end = n - 1; end > 0; end--) {
    const extractIdx = n - end;
    const tmp = a[0];
    a[0] = a[end];
    a[end] = tmp;
    stats.swap += 1;
    stats.write += 2;

    steps.push(
      createStepSnapshot(a, stats, {
        badge: `PHA 2 · RÚT MAX ${extractIdx}`,
        heading: `Đổi chỗ gốc 0 với cuối đống ${end} (+1 đổi chỗ, +2 ghi)`,
        desc: `Đưa giá trị lớn nhất hiện tại (${a[end]}) về cuối đoạn tại chỉ số ${end} (+2 ghi dữ liệu).`,
        pointerIndex: end,
        swapping: [0, end],
        sorted: [...sorted],
        vars: [`extract = ${extractIdx}`, `end = ${end}`, `siftCalls = ${totalSiftCalls}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
        cppLine: 18,
        pyLine: 13
      })
    );

    sorted.add(end);
    if (end === 1) {
      sorted.add(0);
    }

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "CỐ ĐỊNH",
        heading: `Cố định chỉ số ${end} (giá trị a[${end}] = ${a[end]}) và thu gọn đống còn ${end} phần tử`,
        desc: end === 1
          ? `Chỉ còn 1 phần tử ở chỉ số 0 nên toàn bộ mảng đã sắp xếp xong.`
          : `Vun lại Max-Heap trên đoạn chỉ số [0..${end - 1}].`,
        sorted: [...sorted],
        vars: [`extract = ${extractIdx}`, `heapSize = ${end}`, `fixedIdx = ${end}`],
        cppLine: 19,
        pyLine: 14
      })
    );

    if (end > 1) {
      siftDown(end, 0, "PHA 2 · VUN LẠI");
    }
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push(
    createStepSnapshot(a, stats, {
      badge: "HOÀN TẤT",
      heading: "Hoàn tất Heap Sort",
      desc: `Mảng kết quả: [${a.join(", ")}] sau ${totalSiftCalls} lần gọi siftDown (Pha 1 + Pha 2), ${stats.compare} phép so sánh, ${stats.swap} lần đổi chỗ và ${stats.write} lần ghi dữ liệu (${stats.swap} × 2 = ${stats.write}).`,
      sorted: allSorted,
      vars: [`n = ${n}`, `siftCalls = ${totalSiftCalls}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
      cppLine: 21,
      pyLine: 15
    })
  );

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

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "TÁCH DẤU ÂM/DƯƠNG",
        heading: `Phát hiện số âm: tách ${negs.length} số âm (đảo dấu thành trị tuyệt đối) và ${poss.length} số không âm`,
        desc: `Mảng ban đầu: [${a.join(", ")}]. Sắp xếp theo chữ số từng nhóm rồi đặt nhóm âm (đảo lại thứ tự) trước nhóm không âm.`,
        vars: [`n = ${n}`, `negCount = ${negs.length}`, `posCount = ${poss.length}`],
        sorted: [],
        cppLine: 18,
        pyLine: 16
      })
    );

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

    const sortedNegAsc = radixSortNonNegLocal(negs).reverse().map((v) => -v);
    const sortedPosAsc = radixSortNonNegLocal(poss);
    const merged = [...sortedNegAsc, ...sortedPosAsc];

    for (let i = 0; i < n; i++) {
      a[i] = merged[i];
      stats.write += 1;
    }

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "HOÀN TẤT",
        heading: "Hoàn tất Radix Sort (hỗ trợ số âm)",
        desc: `Mảng kết quả: [${a.join(", ")}] sau ${stats.write} lần ghi vào mảng chính (nhóm âm xếp ngược trị tuyệt đối trước nhóm ≥ 0).`,
        sorted: Array.from({ length: n }, (_, idx) => idx),
        vars: [`n = ${n}`, `compare = —`, `swap = 0`, `write = ${stats.write}`],
        cppLine: 20,
        pyLine: 20
      })
    );

    return steps;
  }

  const maxVal = Math.max(...a);

  steps.push(
    createStepSnapshot(a, stats, {
      badge: "KHỞI TẠO",
      heading: `Khởi tạo mảng gồm ${n} số không âm (giá trị lớn nhất maxVal = ${maxVal})`,
      desc: `Mảng ban đầu: [${a.join(", ")}]. Phân loại ổn định theo từng hàng chữ số từ thấp lên cao; không dùng phép so sánh cặp khóa.`,
      vars: [`n = ${n}`, `maxVal = ${maxVal}`, `exp = 1`],
      sorted: [],
      cppLine: 18,
      pyLine: 16
    })
  );

  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    stats.passLabel = String(exp);

    steps.push(
      createStepSnapshot(a, stats, {
        badge: `BẬC ${exp}`,
        heading: `Bắt đầu lượt sắp xếp theo hàng chữ số exp = ${exp}`,
        desc: `Lấy chữ số (x / ${exp}) % 10, đếm cộng dồn và ghi ngược ổn định vào mảng chính (+${n} ghi ở cuối lượt).`,
        vars: [`exp = ${exp}`, `maxVal = ${maxVal}`],
        sorted: [],
        cppLine: 7,
        pyLine: 4
      })
    );

    const cnt = new Array(10).fill(0);
    for (let i = 0; i < n; i++) {
      const dig = Math.floor(a[i] / exp) % 10;
      cnt[dig] += 1;
      steps.push(
        createStepSnapshot(a, stats, {
          badge: "PHÂN LOẠI SỐ",
          heading: `a[${i}] = ${a[i]} → chữ số ở bậc ${exp} là ${dig}`,
          desc: `Tăng bộ đếm chữ số ${dig} lên ${cnt[dig]}.`,
          pointerIndex: i,
          comparing: [i],
          sorted: [],
          vars: [`exp = ${exp}`, `i = ${i}`, `val = ${a[i]}`, `digit = ${dig}`],
          cppLine: 7,
          pyLine: 5
        })
      );
    }

    for (let d = 1; d < 10; d++) {
      cnt[d] += cnt[d - 1];
    }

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
    steps.push(
      createStepSnapshot(a, stats, {
        badge: "GHI MẢNG",
        heading: `Ghi mảng đã xếp theo bậc exp = ${exp} (+${n} ghi)`,
        desc: `Mảng hiện tại: [${a.join(", ")}] (đã ghi ${n} phần tử vào mảng chính ở lượt này; tổng ghi dữ liệu = ${stats.write}).`,
        swapping: [],
        sorted: isLastPass ? Array.from({ length: n }, (_, idx) => idx) : [],
        vars: [`exp = ${exp}`, `write = ${stats.write}`, `nextExp = ${exp * 10}`],
        cppLine: 14,
        pyLine: 12
      })
    );
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push(
    createStepSnapshot(a, stats, {
      badge: "HOÀN TẤT",
      heading: "Hoàn tất Radix Sort",
      desc: `Mảng kết quả: [${a.join(", ")}] sau ${stats.write} lần ghi dữ liệu vào mảng chính.`,
      sorted: allSorted,
      vars: [`n = ${n}`, `compare = —`, `swap = 0`, `write = ${stats.write}`],
      cppLine: 20,
      pyLine: 20
    })
  );

  return steps;
}

function generateStepsForAlgo(algoKey, arr) {
  switch (algoKey) {
    case "selection":
      return generateSelectionSteps(arr);
    case "insertion":
      return generateInsertionSteps(arr);
    case "quick":
      return generateQuickSteps(arr);
    case "merge":
      return generateMergeSteps(arr);
    case "heap":
      return generateHeapSteps(arr);
    case "radix":
      return generateRadixSteps(arr);
    case "bubble":
    default:
      return generateBubbleSteps(arr);
  }
}

function renderFlowchart() {
  const fc = FLOWCHARTS[state.algo] || FLOWCHARTS.bubble;
  const meta = ALGO_META[state.algo] || ALGO_META.bubble;
  const isEn = appSettings.lang === "en";
  els.flowchartTitle.textContent = `${meta.name} — ${isEn ? meta.mechanismEn : meta.mechanism}`;

  els.flowchartBox.innerHTML = `
    <svg class="flowchart-svg" viewBox="0 0 680 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lưu đồ ${meta.name}">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
        </marker>
      </defs>

      <rect x="210" y="10" width="260" height="36" rx="18" fill="#0f172a" stroke="#3b82f6" stroke-width="1.5" />
      <text x="340" y="32" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">${fc.start}</text>

      <line x1="340" y1="46" x2="340" y2="70" stroke="#64748b" stroke-width="1.5" marker-end="url(#arrow)" />

      <rect x="155" y="72" width="370" height="38" rx="8" fill="#141d2e" stroke="#60a5fa" stroke-width="1.5" />
      <text x="340" y="95" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="600">${fc.step1}</text>

      <line x1="340" y1="110" x2="340" y2="134" stroke="#64748b" stroke-width="1.5" marker-end="url(#arrow)" />

      <polygon points="340,136 485,172 340,208 195,172" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5" />
      <text x="340" y="176" text-anchor="middle" fill="#fef3c7" font-size="12" font-weight="700">${fc.cond}</text>

      <line x1="195" y1="172" x2="135" y2="172" stroke="#64748b" stroke-width="1.5" />
      <line x1="135" y1="172" x2="135" y2="232" stroke="#64748b" stroke-width="1.5" marker-end="url(#arrow)" />
      <text x="155" y="165" fill="#93c5fd" font-size="11" font-weight="700">${isEn ? "Yes" : "Đúng"}</text>

      <rect x="15" y="234" width="240" height="40" rx="8" fill="#141d2e" stroke="#3b82f6" stroke-width="1.5" />
      <text x="135" y="258" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="600">${fc.yesBranch}</text>

      <line x1="485" y1="172" x2="545" y2="172" stroke="#64748b" stroke-width="1.5" />
      <line x1="545" y1="172" x2="545" y2="232" stroke="#64748b" stroke-width="1.5" marker-end="url(#arrow)" />
      <text x="505" y="165" fill="#94a3b8" font-size="11" font-weight="700">${isEn ? "No" : "Sai"}</text>

      <rect x="425" y="234" width="240" height="40" rx="8" fill="#0f172a" stroke="#475569" stroke-width="1.5" />
      <text x="545" y="258" text-anchor="middle" fill="#cbd5e1" font-size="11.5" font-weight="600">${fc.noBranch}</text>

      <line x1="135" y1="274" x2="135" y2="296" stroke="#64748b" stroke-width="1.5" />
      <line x1="545" y1="274" x2="545" y2="296" stroke="#64748b" stroke-width="1.5" />
      <line x1="135" y1="296" x2="545" y2="296" stroke="#64748b" stroke-width="1.5" />
      <line x1="340" y1="296" x2="340" y2="306" stroke="#64748b" stroke-width="1.5" marker-end="url(#arrow)" />

      <rect x="155" y="308" width="370" height="32" rx="8" fill="#141d2e" stroke="#60a5fa" stroke-width="1.5" />
      <text x="340" y="328" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="600">${fc.afterLoop}</text>

      <line x1="340" y1="340" x2="340" y2="352" stroke="#64748b" stroke-width="1.5" marker-end="url(#arrow)" />

      <rect x="210" y="354" width="260" height="30" rx="15" fill="#0f172a" stroke="#3b82f6" stroke-width="1.5" />
      <text x="340" y="373" text-anchor="middle" fill="#93c5fd" font-size="11.5" font-weight="700">${fc.end}</text>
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
  if (els.compStableVal) {
    els.compStableVal.textContent = isEn ? meta.stableLabelEn : meta.stableLabel;
  }
  els.compStable.className = `comp-pill ${meta.stable ? "stable-yes" : "stable-no"}`;

  els.stageAlgoName.textContent = meta.name;
  els.stageAlgoSub.textContent = isEn ? meta.subEn : meta.sub;
  els.kpiCompareLabel.textContent = isEn ? meta.compareLabelTitleEn : meta.compareLabelTitle;
  if (els.kpiSwapLabel) {
    els.kpiSwapLabel.textContent = isEn ? meta.swapLabelTitleEn : meta.swapLabelTitle;
  }
  els.kpiPassLabel.textContent = isEn ? meta.passLabelTitleEn : meta.passLabelTitle;
  els.kpiConvention.innerHTML = isEn ? meta.conventionEn : meta.convention;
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
      const escaped = lineText
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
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
  if (lineEls.length !== lines.length) {
    initCodeViewer();
  }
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
    return;
  }

  const dupTags = buildDuplicateTags(arr);

  let minVal = Infinity;
  for (const v of arr) {
    if (v < minVal) minVal = v;
  }

  const shiftedVals = arr.map((v) => v - minVal + 1);
  const maxShifted = Math.max(1, ...shiftedVals);

  const comparingSet = new Set(step.comparing || []);
  const swappingSet = new Set(step.swapping || []);
  const sortedSet = new Set(step.sorted || []);

  if (typeof step.pointerIndex === "number" && step.pointerIndex >= 0 && step.pointerIndex < n) {
    const pct = ((step.pointerIndex + 0.5) / n) * 100;
    els.pointerLane.innerHTML = `<div class="pointer-badge" style="left: ${pct.toFixed(2)}%;">▼</div>`;
  } else {
    els.pointerLane.innerHTML = "";
  }

  els.barsContainer.innerHTML = arr
    .map((val, idx) => {
      const ratio = shiftedVals[idx] / maxShifted;
      const heightPx = Math.max(36, Math.round(42 + ratio * 155));

      let stateClass = "";
      if (swappingSet.has(idx)) {
        stateClass = "swapping";
      } else if (comparingSet.has(idx)) {
        stateClass = "comparing";
      } else if (sortedSet.has(idx)) {
        stateClass = "sorted";
      }

      let accentClass = "";
      let roleHtml = "";
      if (step.pivotIndex === idx) {
        accentClass = "accent-pivot";
        roleHtml = `<div class="bar-role role-pivot">PIVOT</div>`;
      } else if (step.keyIndex === idx) {
        accentClass = "accent-key";
        roleHtml = `<div class="bar-role role-key">KEY</div>`;
      } else if (step.minIndex === idx) {
        accentClass = "accent-min";
        roleHtml = `<div class="bar-role role-min">MIN</div>`;
      }

      const tagHtml = dupTags[idx] ? `<sup>${dupTags[idx]}</sup>` : "";

      return `
        <div class="bar-unit">
          ${roleHtml}
          <div class="bar-rect ${stateClass} ${accentClass}" style="height: ${heightPx}px;">
            <span class="bar-value">${val}${tagHtml}</span>
          </div>
          <span class="bar-index">${idx}</span>
        </div>
      `;
    })
    .join("");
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

  els.varsContainer.innerHTML = (step.vars || [])
    .map((v) => `<span class="var-chip">${v}</span>`)
    .join("");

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
  const warnMsg = validateAlgoInput(state.algo, state.array);
  showInputError(warnMsg);

  if (warnMsg) {
    state.steps = [
      createStepSnapshot(state.array, { compare: 0, swap: 0, write: 0, passLabel: "-" }, {
        badge: "LƯU Ý DỮ LIỆU",
        heading: "Dữ liệu chưa phù hợp với thuật toán",
        desc: warnMsg,
        vars: [`algo = ${state.algo}`, `n = ${state.array.length}`],
        cppLine: 1,
        pyLine: 1
      })
    ];
  } else {
    state.steps = generateStepsForAlgo(state.algo, state.array);
  }

  if (resetStep || state.stepIndex >= state.steps.length) {
    state.stepIndex = 0;
  }
  state.lastStats = { compare: -1, swap: -1, write: -1 };
  initCodeViewer();
  renderAll();
}

function setActiveAlgo(algoKey) {
  if (!ALGO_META[algoKey]) return;
  state.algo = algoKey;
  els.algoTabs.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.algo === algoKey);
  });
  rebuildSimulation(true);

  if (state.mode === "benchmark") {
    ensureBenchmarkScopeNote();
    if (benchRowsSnapshot.length) {
      renderBenchmarkRows(benchRowsSnapshot, "");
    }
  }
}

function setActivePreset(presetKey) {
  els.presetBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.preset === presetKey);
  });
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
    if (els.benchResults) {
      els.benchResults.innerHTML = "";
    }
  }
  if (els.btnRunBench) {
    els.btnRunBench.disabled = false;
    els.btnRunBench.textContent = t.benchRunBtn;
  }
  const stopBtn = ensureStopButton();
  if (stopBtn) {
    stopBtn.classList.add("hidden");
  }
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
    const prefix = wasRunning
      ? (appSettings.lang === "en" ? "Cancelled previous run. " : "Đã hủy lượt chạy trước. ")
      : "";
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
      <div class="bench-overall-progress" style="margin-bottom: 10px;">
        <div style="display:flex; justify-content:space-between; font-size:12.5px; margin-bottom:4px; gap:8px; flex-wrap:wrap;">
          <span>${runningName ? (isEn ? `Running: ${runningName}` : `Đang chạy: ${runningName}`) : ""}</span>
          <strong>${completedCount}/${totalCount} (${overallPct}%)</strong>
        </div>
        <div class="bench-bar-track" style="height:6px;">
          <div class="bench-bar-fill" style="width:${Math.max(6, overallPct)}%; transition: width 0.2s ease;"></div>
        </div>
      </div>
    `
    : "";

  const staleOpacityStyle = benchResultsStale && !benchRunning ? "opacity: 0.72;" : "";

  els.benchResults.innerHTML =
    progressHtml +
    `<div style="${staleOpacityStyle} transition: opacity 0.2s ease;">` +
    rows
      .map((r) => {
        const isSelectedAlgo = r.type === state.algo;
        const rowHighlightStyle = isSelectedAlgo
          ? "border: 1.5px solid rgba(59, 130, 246, 0.75); background: rgba(59, 130, 246, 0.1); border-radius: 10px; padding: 10px 12px;"
          : "";
        const selectedChip = isSelectedAlgo
          ? `<span class="bench-stat-chip" style="background: rgba(59, 130, 246, 0.22); border-color: rgba(96, 165, 250, 0.6); font-weight: 700;">${t.benchSelectedBadge}</span>`
          : "";

        if (r.skipped) {
          return `
            <div class="bench-row" style="${rowHighlightStyle}">
              <div class="bench-row-top" style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <strong>${r.name}</strong>
                  ${selectedChip}
                </div>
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
            <div class="bench-row" style="${rowHighlightStyle}">
              <div class="bench-row-top" style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <strong>${r.name}</strong>
                  ${selectedChip}
                </div>
                <span class="bench-stat-chip">${isCurrent ? t.benchRunningChip : t.benchQueuedChip}</span>
              </div>
              ${isCurrent && isHeavyN
                ? `<div style="font-size:12px; opacity:0.85; margin:4px 0;">${t.benchHeavyQuadraticHint(Number(els.benchSize?.value || 0))}</div>`
                : ""
              }
              <div class="bench-bar-track"><div class="bench-bar-fill" style="width: ${isCurrent ? "55%" : "0%"}; transition: width 0.25s ease;"></div></div>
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
          <div class="bench-row" style="${rowHighlightStyle}">
            <div class="bench-row-top" style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <strong>${r.name}</strong>
                ${selectedChip}
              </div>
              <div class="bench-metrics-right" style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <span class="bench-stat-chip">${cLabel}: ${cVal}</span>
                <span class="bench-stat-chip">${moveLabel}: ${formatBigCount(r.metrics?.swaps)}</span>
                <span class="bench-stat-chip">${t.benchWriteShort}: ${formatBigCount(r.metrics?.writes)}</span>
                <span class="bench-time-tag" style="margin-left:4px;">${timeLabel}</span>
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
        const tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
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
        for (let i = 0; i < n; i++) {
          arr[i] = pool[Math.floor(Math.random() * pool.length)];
        }
      } else if (dist === "neg") {
        for (let i = 0; i < n; i++) {
          arr[i] = -(i + 1);
        }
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
          if (a[j] > key) {
            a[j + 1] = a[j];
            shifts++;
            writes++;
            j--;
          } else break;
        }
        a[j + 1] = key;
        writes++;
      }
      return { ms: performance.now() - t0, metrics: { compares, swaps: shifts, writes, compareKind: "compare" } };
    }

    function runQuick3WayRandom(src) {
      const a = src.slice(), n = a.length;
      let compares = 0, swaps = 0, writes = 0;
      const stackL = new Int32Array(256);
      const stackR = new Int32Array(256);
      let top = 0;
      if (n > 1) { stackL[top] = 0; stackR[top] = n - 1; top++; }

      function swap(i, j) {
        if (i === j) return;
        const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
        swaps++; writes += 2;
      }

      const t0 = performance.now();
      while (top > 0) {
        top--;
        let lo = stackL[top], hi = stackR[top];
        while (lo < hi) {
          const randIdx = lo + Math.floor(Math.random() * (hi - lo + 1));
          const pivot = a[randIdx];
          let lt = lo, i = lo, gt = hi;
          while (i <= gt) {
            compares++;
            if (a[i] < pivot) {
              swap(lt, i);
              lt++; i++;
            } else {
              compares++;
              if (a[i] > pivot) {
                swap(i, gt);
                gt--;
              } else {
                i++;
              }
            }
          }
          const leftLen = (lt - 1) - lo;
          const rightLen = hi - (gt + 1);
          if (leftLen < rightLen) {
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
        for (let idx = left; idx <= right; idx++) {
          aux[idx] = a[idx];
          writes++;
        }
        let i = left, j = mid + 1, k = left;
        while (i <= mid && j <= right) {
          compares++;
          if (aux[i] <= aux[j]) a[k++] = aux[i++];
          else a[k++] = aux[j++];
          writes++;
        }
        while (i <= mid) { a[k++] = aux[i++]; writes++; }
        while (j <= right) { a[k++] = aux[j++]; writes++; }
      }

      function sortRec(left, right) {
        if (left >= right) return;
        const mid = left + ((right - left) >> 1);
        sortRec(left, mid);
        sortRec(mid + 1, right);
        mergeRange(left, mid, right);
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
          swaps++; writes += 2;
          curr = largest;
        }
      }

      const t0 = performance.now();
      for (let i = (n >> 1) - 1; i >= 0; i--) siftDown(n, i);
      for (let end = n - 1; end > 0; end--) {
        const tmp = a[0]; a[0] = a[end]; a[end] = tmp;
        swaps++; writes += 2;
        siftDown(end, 0);
      }
      return { ms: performance.now() - t0, metrics: { compares, swaps, writes, compareKind: "compare" } };
    }

    function radixSortNonNegArray(arr, writeCounter) {
      const m = arr.length;
      if (m <= 1) return arr.slice();
      const work = arr.slice();
      let maxVal = work[0];
      for (let i = 1; i < m; i++) {
        if (work[i] > maxVal) maxVal = work[i];
      }
      const out = new Array(m);
      for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
        const cnt = new Array(10).fill(0);
        for (let i = 0; i < m; i++) {
          cnt[Math.floor(work[i] / exp) % 10]++;
        }
        for (let d = 1; d < 10; d++) cnt[d] += cnt[d - 1];
        for (let i = m - 1; i >= 0; i--) {
          const dig = Math.floor(work[i] / exp) % 10;
          cnt[dig]--;
          out[cnt[dig]] = work[i];
          writeCounter.writes++;
        }
        for (let i = 0; i < m; i++) {
          work[i] = out[i];
          writeCounter.writes++;
        }
      }
      return work;
    }

    function runRadix(src) {
      const a = src.slice(), n = a.length;
      const writeCounter = { writes: 0 };
      const t0 = performance.now();

      if (n > 1) {
        let hasNeg = false;
        for (let i = 0; i < n; i++) {
          if (a[i] < 0) { hasNeg = true; break; }
        }

        if (!hasNeg) {
          const sorted = radixSortNonNegArray(a, writeCounter);
          for (let i = 0; i < n; i++) {
            a[i] = sorted[i];
            writeCounter.writes++;
          }
        } else {
          const negAbs = [];
          const nonNeg = [];
          for (let i = 0; i < n; i++) {
            if (a[i] < 0) negAbs.push(-a[i]);
            else nonNeg.push(a[i]);
          }
          const sortedNegAbs = radixSortNonNegArray(negAbs, writeCounter);
          const sortedNonNeg = radixSortNonNegArray(nonNeg, writeCounter);

          let idx = 0;
          for (let i = sortedNegAbs.length - 1; i >= 0; i--) {
            a[idx++] = -sortedNegAbs[i];
            writeCounter.writes++;
          }
          for (let i = 0; i < sortedNonNeg.length; i++) {
            a[idx++] = sortedNonNeg[i];
            writeCounter.writes++;
          }
        }
      }

      return {
        ms: performance.now() - t0,
        metrics: { compares: null, swaps: 0, writes: writeCounter.writes, compareKind: "none" }
      };
    }

    const RUNNERS = {
      bubble: runBubble,
      selection: runSelection,
      insertion: runInsertion,
      quick: runQuick3WayRandom,
      merge: runMerge,
      heap: runHeap,
      radix: runRadix
    };

    self.onmessage = function(e) {
      const { runId, n, dist, algos } = e.data;
      const baseArr = generateArr(n, dist);
      for (const item of algos) {
        const fn = RUNNERS[item.type];
        if (!fn) continue;
        const res = fn(baseArr.slice());
        self.postMessage({
          type: "algo_done",
          runId,
          name: item.name,
          ms: res.ms,
          metrics: res.metrics
        });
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

  const rows = specs.map((s) => ({
    type: s.type,
    name: s.name,
    ms: null,
    skipped: s.skipLarge,
    metrics: null,
    done: s.skipLarge
  }));
  benchRowsSnapshot = rows;

  const activeSpecs = specs.filter((s) => !s.skipLarge);
  let activeIndex = 0;

  setBenchStatusText(t.benchWorkerRunning(n));
  renderBenchmarkRows(rows, activeSpecs[0]?.name || "");

  const worker = createBenchmarkWorker();
  benchWorker = worker;

  worker.onmessage = (ev) => {
    const data = ev.data;
    if (!benchRunning || data.runId !== currentRunId || currentRunId !== benchRunCounter || benchWorker !== worker) {
      return;
    }
    if (data.type === "algo_done") {
      const target = rows.find((x) => x.name === data.name);
      if (target) {
        target.ms = data.ms;
        target.metrics = data.metrics;
        target.done = true;
      }
      activeIndex += 1;
      const nextName = activeSpecs[activeIndex]?.name || "";
      if (activeIndex < activeSpecs.length) {
        setBenchStatusText(t.benchWorkerStep(nextName, activeIndex + 1, activeSpecs.length));
      }
      renderBenchmarkRows(rows, nextName);
    } else if (data.type === "all_done") {
      benchResultsStale = false;
      stopBenchmarkWorker(t.benchWorkerDone(n), false);
      renderBenchmarkRows(rows, "");
    }
  };

  worker.postMessage({
    runId: currentRunId,
    n,
    dist,
    algos: activeSpecs.map((s) => ({ type: s.type, name: s.name }))
  });
}

function bindEvents() {
  els.modeViz.addEventListener("click", () => switchMode("visualize"));
  els.modeBench.addEventListener("click", () => switchMode("benchmark"));

  if (els.benchSize) {
    els.benchSize.addEventListener("change", handleBenchmarkParamChange);
  }
  if (els.benchDist) {
    els.benchDist.addEventListener("change", handleBenchmarkParamChange);
  }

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

  els.algoTabs.forEach((tab) => {
    tab.addEventListener("click", () => setActiveAlgo(tab.dataset.algo));
  });

  els.btnOpenCompare.addEventListener("click", openCompareModal);
  els.btnCloseCompare.addEventListener("click", closeCompareModal);
  els.compareModal.addEventListener("click", (e) => {
    if (e.target === els.compareModal) {
      closeCompareModal();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (els.settingsModal && !els.settingsModal.classList.contains("hidden")) {
        closeSettingsModal();
      } else if (!els.compareModal.classList.contains("hidden")) {
        closeCompareModal();
      }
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
      showInputError("");
      const nextArr = key === "random" ? makeRandomArray(8) : [...(PRESETS[key] || PRESETS.sample)];
      state.array = nextArr;
      els.arrayInput.value = nextArr.join(", ");
      rebuildSimulation(true);
    });
  });

  els.btnApply.addEventListener("click", () => {
    const parsed = parseInputArray(els.arrayInput.value);
    if (parsed.error) {
      showInputError(parsed.error);
      return;
    }
    showInputError("");
    setActivePreset("");
    state.array = parsed.values;
    rebuildSimulation(true);
  });

  els.arrayInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      els.btnApply.click();
    }
  });

  els.btnFirst.addEventListener("click", () => {
    stopPlayback();
    state.stepIndex = 0;
    renderAll();
  });

  els.btnPrev.addEventListener("click", () => {
    stopPlayback();
    if (state.stepIndex > 0) {
      state.stepIndex -= 1;
      renderAll();
    }
  });

  els.btnPlay.addEventListener("click", () => {
    if (state.playing) {
      stopPlayback();
    } else {
      startPlayback();
    }
  });

  els.btnNext.addEventListener("click", () => {
    stopPlayback();
    if (state.stepIndex < state.steps.length - 1) {
      state.stepIndex += 1;
      renderAll();
    }
  });

  els.btnLast.addEventListener("click", () => {
    stopPlayback();
    state.stepIndex = Math.max(0, state.steps.length - 1);
    renderAll();
  });

  els.rateBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.rate = Number(btn.dataset.rate) || 1;
      els.rateBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (state.playing) {
        startPlayback();
      }
    });
  });

  els.stepScrubber.addEventListener("input", (e) => {
    stopPlayback();
    const target = Number(e.target.value) || 0;
    state.stepIndex = Math.max(0, Math.min(state.steps.length - 1, target));
    renderAll();
  });

  els.speedSlider.addEventListener("input", (e) => {
    state.speedSlider = Number(e.target.value) || 6;
    els.speedValue.textContent = String(state.speedSlider);
    if (state.playing) {
      startPlayback();
    }
  });

  els.langCpp.addEventListener("click", () => {
    state.lang = "cpp";
    els.langCpp.classList.add("active");
    els.langPy.classList.remove("active");
    initCodeViewer();
    renderCode(state.steps[state.stepIndex]);
  });

  els.langPy.addEventListener("click", () => {
    state.lang = "py";
    els.langPy.classList.add("active");
    els.langCpp.classList.remove("active");
    initCodeViewer();
    renderCode(state.steps[state.stepIndex]);
  });

  els.btnRunBench.addEventListener("click", runBenchmarkSuite);
}

function initApp() {
  loadSavedSettings();
  applyThemeSetting();
  ensureStopButton();
  ensureStageScaleNote();
  els.arrayInput.value = state.array.join(", ");
  els.speedValue.textContent = String(state.speedSlider);
  bindEvents();
  state.steps = generateStepsForAlgo(state.algo, state.array);
  initCodeViewer();
  applyLanguageSetting();
}

initApp();