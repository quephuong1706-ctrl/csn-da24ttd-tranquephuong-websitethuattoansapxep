window.PSORTVIS_ALGOS = window.PSORTVIS_ALGOS || {};

window.PSORTVIS_ALGOS.quick = {
  meta: {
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
  code: {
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
  flowchart: {
    start: "Bắt đầu quickSort(low, high)",
    step1: "low < high? pivot = a[high]; i = low-1; duyệt j",
    cond: "a[j] <= pivot?",
    yesBranch: "i++; swap(a[i], a[j]) (+2 ghi)",
    noBranch: "Giữ nguyên vị trí",
    afterLoop: "swap(a[i+1], a[high]) (+2 ghi); đệ quy trái và phải",
    end: "Kết thúc"
  },
  generateSteps(inputArr) {
    if (typeof buildEmptyOrSingleSteps === "function" && inputArr.length <= 1) {
      return buildEmptyOrSingleSteps(inputArr, "quick");
    }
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
        desc: `Mảng ban đầu: [${a.join(", ")}]. Phân hoạch Lomuto chọn pivot = a[high], gom phần tử ≤ pivot sang trái rồi đặt chốt vào vị trí chuẩn.`,
        vars: [`n = ${n}`, `low = 0`, `high = ${n - 1}`],
        sorted: [],
        cppLine: 14,
        pyLine: 11
      })
    );

    function partition(low, high) {
      partCount += 1;
      const pivotIdx = high;
      const pivot = a[pivotIdx];
      let i = low - 1;
      stats.passLabel = String(partCount);

      steps.push(
        createStepSnapshot(a, stats, {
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
        })
      );

      for (let j = low; j < high; j++) {
        stats.compare += 1;
        const lePivot = a[j] <= pivot;

        steps.push(
          createStepSnapshot(a, stats, {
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
            cmpBadges: {
              [j]: lePivot ? `${a[j]} ≤ ${pivot}` : `${a[j]} > ${pivot}`
            },
            sorted: [...sorted],
            vars: [`low = ${low}`, `high = ${high}`, `j = ${j}`, `i = ${i}`, `pivot = ${pivot}`],
            cppLine: 5,
            pyLine: 5
          })
        );

        if (lePivot) {
          i += 1;
          if (i !== j) {
            const valI = a[i];
            const valJ = a[j];
            a[i] = valJ;
            a[j] = valI;
            stats.swap += 1;
            stats.write += 2;

            steps.push(
              createStepSnapshot(a, stats, {
                badge: "ĐỔI CHỖ",
                heading: `Đổi chỗ ${valJ} tại [${j}] với ${valI} tại [${i}] (+1 đổi chỗ, +2 ghi)`,
                desc: `Gom ${valJ} về vùng ≤ pivot tại [${i}] và chuyển ${valI} sang [${j}] (+2 ghi).`,
                pointerIndex: i,
                indexMarkers: { [i]: "i", [j]: "j", [pivotIdx]: "pivot" },
                swapping: [i, j],
                pivotIndex: pivotIdx,
                destBadges: {
                  [i]: `← ${valJ}`,
                  [j]: `← ${valI}`
                },
                moveNote: `Đổi chỗ: ${valJ} (từ [${j}]) ↔ ${valI} (từ [${i}])`,
                sorted: [...sorted],
                vars: [`i = ${i}`, `j = ${j}`, `pivot = ${pivot}`, `write = ${stats.write}`],
                cppLine: 7,
                pyLine: 7
              })
            );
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

        steps.push(
          createStepSnapshot(a, stats, {
            badge: "ĐẶT CHỐT",
            heading: `Đưa chốt ${valPivot} từ [${pivotIdx}] về [${pi}] (đổi với ${valAtPi}) (+1 đổi chỗ, +2 ghi)`,
            desc: `Đặt chốt ${valPivot} vào vị trí chuẩn [${pi}] (+2 ghi).`,
            pointerIndex: pi,
            indexMarkers: { [pi]: "i", [pivotIdx]: "j" },
            swapping: [pi, pivotIdx],
            pivotIndex: pi,
            destBadges: {
              [pi]: `← ${valPivot}`,
              [pivotIdx]: `← ${valAtPi}`
            },
            moveNote: `Chốt ${valPivot} chuyển từ [${pivotIdx}] sang [${pi}]`,
            sorted: [...sorted],
            vars: [`pi = ${pi}`, `pivot = ${pivot}`, `write = ${stats.write}`],
            cppLine: 10,
            pyLine: 8
          })
        );
      }

      sorted.add(pi);
      steps.push(
        createStepSnapshot(a, stats, {
          badge: "CHỐT CỐ ĐỊNH",
          heading: `Chốt ${a[pi]} đã nằm đúng vị trí [${pi}]`,
          desc: `Bên trái [${pi}] đều ≤ ${a[pi]}, bên phải [${pi}] đều > ${a[pi]}; tiếp tục đệ quy 2 nhánh.`,
          pointerIndex: pi,
          indexMarkers: { [pi]: "i" },
          sorted: [...sorted],
          vars: [`pi = ${pi}`, `left = [${low}..${pi - 1}]`, `right = [${pi + 1}..${high}]`],
          cppLine: 17,
          pyLine: 14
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

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "HOÀN TẤT",
        heading: "Hoàn tất Quick Sort",
        desc: `Kết quả: [${a.join(", ")}] — ${partCount} phân hoạch, ${stats.compare} lần so sánh, ${stats.swap} lần đổi chỗ, ${stats.write} lần ghi.`,
        sorted: Array.from({ length: n }, (_, idx) => idx),
        vars: [`n = ${n}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
        cppLine: 20,
        pyLine: 15
      })
    );

    return steps;
  }
};