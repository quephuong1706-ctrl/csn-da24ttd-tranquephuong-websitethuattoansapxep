window.PSORTVIS_ALGOS = window.PSORTVIS_ALGOS || {};

window.PSORTVIS_ALGOS.selection = {
  meta: {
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
  code: {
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
  flowchart: {
    start: "Bắt đầu (mảng a, n)",
    step1: "i = 0..n-2; minIdx = i; duyệt j = i+1..n-1",
    cond: "a[j] < a[minIdx]?",
    yesBranch: "Cập nhật minIdx = j",
    noBranch: "Giữ minIdx hiện tại",
    afterLoop: "Hết vòng j: nếu minIdx != i thì swap(a[i], a[minIdx]) (+2 ghi)",
    end: "Kết thúc"
  },
  generateSteps(inputArr) {
    if (typeof buildEmptyOrSingleSteps === "function" && inputArr.length <= 1) {
      return buildEmptyOrSingleSteps(inputArr, "selection");
    }
    const a = [...inputArr];
    const n = a.length;
    const steps = [];
    const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };
    const sorted = new Set();

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "KHỞI TẠO",
        heading: `Khởi tạo mảng gồm ${n} phần tử`,
        desc: `Mảng ban đầu: [${a.join(", ")}]. Mỗi lượt đặt mốc min tại đầu đoạn chưa xếp, tìm giá trị nhỏ nhất thật sự rồi đổi chỗ 1 lần đưa về đầu lượt.`,
        vars: [`n = ${n}`, `i = 0`],
        sorted: [],
        cppLine: 1,
        pyLine: 1
      })
    );

    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      stats.passLabel = String(i + 1);

      steps.push(
        createStepSnapshot(a, stats, {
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
        })
      );

      for (let j = i + 1; j < n; j++) {
        stats.compare += 1;
        const prevMinIdx = minIdx;
        const prevMinVal = a[prevMinIdx];
        const valJ = a[j];
        const isSmaller = valJ < prevMinVal;
        if (isSmaller) minIdx = j;

        steps.push(
          createStepSnapshot(a, stats, {
            badge: isSmaller ? "NEW MIN" : "KEEP MIN",
            heading: isSmaller
              ? `a[${j}] (${valJ}) < a[minIdx] (${prevMinVal}) → cập nhật minIdx = ${j}`
              : `So sánh a[${j}] (${valJ}) với a[minIdx] (${prevMinVal}) → giữ minIdx = ${prevMinIdx}`,
            desc: isSmaller
              ? `Tìm được số nhỏ hơn nên cập nhật mốc minIdx = ${j}.`
              : `Không nhỏ hơn ${prevMinVal} nên giữ nguyên mốc minIdx tại [${prevMinIdx}].`,
            pointerIndex: j,
            indexMarkers: { [i]: "i", [j]: "j", [minIdx]: "min" },
            comparing: [j, prevMinIdx],
            minIndex: minIdx,
            cmpBadges: {
              [j]: isSmaller ? `${valJ} < ${prevMinVal}` : `${valJ} ≥ ${prevMinVal}`
            },
            sorted: [...sorted],
            vars: [`i = ${i}`, `j = ${j}`, `minIdx = ${minIdx}`, `minVal = ${a[minIdx]}`],
            cppLine: isSmaller ? 6 : 5,
            pyLine: isSmaller ? 7 : 6
          })
        );
      }

      if (minIdx !== i) {
        const valAtI = a[i];
        const valAtMin = a[minIdx];
        a[i] = valAtMin;
        a[minIdx] = valAtI;
        stats.swap += 1;
        stats.write += 2;

        steps.push(
          createStepSnapshot(a, stats, {
            badge: "ĐỔI CHỖ",
            heading: `Đổi chỗ ${valAtMin} tại [${minIdx}] với ${valAtI} tại [${i}] (+1 đổi chỗ, +2 ghi)`,
            desc: `Đưa giá trị nhỏ nhất ${valAtMin} về đầu lượt [${i}] và chuyển ${valAtI} sang [${minIdx}] (+2 ghi).`,
            pointerIndex: i,
            indexMarkers: { [i]: "i", [minIdx]: "min" },
            swapping: [i, minIdx],
            destBadges: {
              [i]: `← ${valAtMin}`,
              [minIdx]: `← ${valAtI}`
            },
            moveNote: `Đổi chỗ: ${valAtMin} (từ [${minIdx}]) ↔ ${valAtI} (từ [${i}])`,
            sorted: [...sorted],
            vars: [`i = ${i}`, `minIdx = ${minIdx}`, `a[${i}] = ${a[i]}`, `write = ${stats.write}`],
            cppLine: 10,
            pyLine: 9
          })
        );
      }

      sorted.add(i);
      steps.push(
        createStepSnapshot(a, stats, {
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
        })
      );
    }

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "HOÀN TẤT",
        heading: "Hoàn tất Selection Sort",
        desc: `Kết quả: [${a.join(", ")}] — ${stats.compare} lần so sánh, ${stats.swap} lần đổi chỗ, ${stats.write} lần ghi.`,
        sorted: Array.from({ length: n }, (_, idx) => idx),
        vars: [`n = ${n}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
        cppLine: 13,
        pyLine: 9
      })
    );

    return steps;
  }
};