window.PSORTVIS_ALGOS = window.PSORTVIS_ALGOS || {};

window.PSORTVIS_ALGOS.heap = {
  meta: {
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
  code: {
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
  flowchart: {
    start: "Bắt đầu heapSort(a, n)",
    step1: "Xây Max-Heap từ i = n/2-1 về 0; duyệt i = n-1 về 1",
    cond: "Con lớn hơn cha (a[l] hoặc a[r] > a[largest])?",
    yesBranch: "Cập nhật largest; đổi chỗ (+2 ghi) rồi heapify tiếp",
    noBranch: "Đạt cấu trúc Heap hợp lệ",
    afterLoop: "Đưa gốc a[0] về cuối i (+2 ghi) và heapify(a, i, 0)",
    end: "Kết thúc"
  },
  generateSteps(inputArr) {
    if (typeof buildEmptyOrSingleSteps === "function" && inputArr.length <= 1) {
      return buildEmptyOrSingleSteps(inputArr, "heap");
    }
    const a = [...inputArr];
    const n = a.length;
    const steps = [];
    const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };
    const sorted = new Set();
    let totalHeapifyCalls = 0;

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "KHỞI TẠO",
        heading: `Khởi tạo mảng gồm ${n} phần tử`,
        desc: `Mảng ban đầu: [${a.join(", ")}]. Xây Max-Heap (cha ≥ con), sau đó lần lượt đưa gốc lớn nhất a[0] về cuối vùng chưa xếp và vun lại đống.`,
        vars: [`n = ${n}`, `heapSize = ${n}`],
        sorted: [],
        cppLine: 13,
        pyLine: 13
      })
    );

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
          steps.push(
            createStepSnapshot(a, stats, {
              badge: phaseLabel,
              heading: leftBigger
                ? `Con trái a[${left}] (${a[left]}) > cha a[${curr}] (${a[curr]}) → largest = ${left}`
                : `So sánh cha a[${curr}] (${a[curr]}) với con trái a[${left}] (${a[left]}) → giữ [${largest}]`,
              desc: `Kiểm tra nút con trái l = 2*${curr} + 1 = ${left}.`,
              pointerIndex: curr,
              indexMarkers: { [curr]: "i", [left]: "l" },
              comparing: [curr, left],
              cmpBadges: {
                [left]: leftBigger ? `${a[left]} > ${a[curr]}` : `${a[left]} ≤ ${a[curr]}`
              },
              sorted: [...sorted],
              vars: [`heapSize = ${heapSize}`, `i = ${curr}`, `l = ${left}`, `largest = ${largest}`],
              cppLine: 5,
              pyLine: 5
            })
          );
        }

        if (right < heapSize) {
          stats.compare += 1;
          const rightBigger = a[right] > a[largest];
          if (rightBigger) largest = right;
          steps.push(
            createStepSnapshot(a, stats, {
              badge: phaseLabel,
              heading: rightBigger
                ? `Con phải a[${right}] (${a[right]}) > a[${largest === right ? curr : largest}] → largest = ${right}`
                : `So sánh với con phải a[${right}] (${a[right]}) → giữ largest = ${largest}`,
              desc: `Kiểm tra nút con phải r = 2*${curr} + 2 = ${right}.`,
              pointerIndex: largest,
              indexMarkers: { [curr]: "i", [right]: "r" },
              comparing: [largest, right],
              cmpBadges: {
                [right]: rightBigger ? `${a[right]} > hiện tại` : `${a[right]} ≤ hiện tại`
              },
              sorted: [...sorted],
              vars: [`heapSize = ${heapSize}`, `i = ${curr}`, `r = ${right}`, `largest = ${largest}`],
              cppLine: 6,
              pyLine: 7
            })
          );
        }

        if (largest === curr) break;

        const valCurr = a[curr];
        const valLargest = a[largest];
        a[curr] = valLargest;
        a[largest] = valCurr;
        stats.swap += 1;
        stats.write += 2;

        steps.push(
          createStepSnapshot(a, stats, {
            badge: "HẠ VUN",
            heading: `Đổi chỗ ${valLargest} tại [${largest}] với ${valCurr} tại [${curr}] (+1 đổi chỗ, +2 ghi)`,
            desc: `Đưa nút lớn hơn lên vị trí cha [${curr}] và hạ ${valCurr} xuống [${largest}] (+2 ghi).`,
            pointerIndex: largest,
            indexMarkers: { [curr]: "i", [largest]: "top" },
            swapping: [curr, largest],
            destBadges: {
              [curr]: `← ${valLargest}`,
              [largest]: `← ${valCurr}`
            },
            moveNote: `Hạ vun: ${valLargest} (từ [${largest}]) ↔ ${valCurr} (từ [${curr}])`,
            sorted: [...sorted],
            vars: [`heapSize = ${heapSize}`, `i = ${curr}`, `largest = ${largest}`, `write = ${stats.write}`],
            cppLine: 8,
            pyLine: 10
          })
        );

        curr = largest;
      }
    }

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      heapify(n, i, "XÂY HEAP");
    }

    for (let end = n - 1; end > 0; end--) {
      const valRoot = a[0];
      const valEnd = a[end];
      a[0] = valEnd;
      a[end] = valRoot;
      stats.swap += 1;
      stats.write += 2;

      steps.push(
        createStepSnapshot(a, stats, {
          badge: "RÚT MAX",
          heading: `Đưa gốc lớn nhất ${valRoot} từ [0] về [${end}] (đổi với ${valEnd}) (+1 đổi chỗ, +2 ghi)`,
          desc: `Chuyển phần tử lớn nhất hiện tại về cuối vùng chưa xếp [${end}] (+2 ghi).`,
          pointerIndex: end,
          indexMarkers: { [0]: "root", [end]: "end" },
          swapping: [0, end],
          destBadges: {
            [0]: `← ${valEnd}`,
            [end]: `← ${valRoot}`
          },
          moveNote: `Rút max: ${valRoot} (từ [0]) ↔ ${valEnd} (từ [${end}])`,
          sorted: [...sorted],
          vars: [`end = ${end}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
          cppLine: 18,
          pyLine: 18
        })
      );

      sorted.add(end);
      if (end === 1) sorted.add(0);

      steps.push(
        createStepSnapshot(a, stats, {
          badge: "CỐ ĐỊNH",
          heading: `Cố định vị trí [${end}] (giá trị ${a[end]})`,
          desc: end === 1
            ? `Chỉ còn [0] nên toàn bộ mảng đã sắp xếp xong.`
            : `Thu gọn đống còn [0..${end - 1}] và vun lại từ gốc [0].`,
          indexMarkers: { [end]: "end" },
          sorted: [...sorted],
          vars: [`heapSize = ${end}`, `fixedIdx = ${end}`],
          cppLine: 19,
          pyLine: 19
        })
      );

      if (end > 1) {
        heapify(end, 0, "VUN LẠI");
      }
    }

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "HOÀN TẤT",
        heading: "Hoàn tất Heap Sort",
        desc: `Kết quả: [${a.join(", ")}] — ${totalHeapifyCalls} lần heapify, ${stats.compare} lần so sánh, ${stats.swap} lần đổi chỗ, ${stats.write} lần ghi.`,
        sorted: Array.from({ length: n }, (_, idx) => idx),
        vars: [`n = ${n}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
        cppLine: 21,
        pyLine: 19
      })
    );

    return steps;
  }
};