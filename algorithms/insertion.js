window.PSORTVIS_ALGOS = window.PSORTVIS_ALGOS || {};

window.PSORTVIS_ALGOS.insertion = {
  meta: {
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
  code: {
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
  flowchart: {
    start: "Bắt đầu (mảng a, n)",
    step1: "i = 1..n-1; key = a[i]; j = i-1",
    cond: "j >= 0 và a[j] > key?",
    yesBranch: "a[j+1] = a[j] (+1 dịch, +1 ghi); j--",
    noBranch: "Dừng vòng lặp dịch",
    afterLoop: "Gán a[j+1] = key (+1 ghi); sang i tiếp",
    end: "Kết thúc"
  },
  generateSteps(inputArr) {
    if (typeof buildEmptyOrSingleSteps === "function" && inputArr.length <= 1) {
      return buildEmptyOrSingleSteps(inputArr, "insertion");
    }
    const a = [...inputArr];
    const n = a.length;
    const steps = [];
    const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "KHỞI TẠO",
        heading: `Khởi tạo mảng gồm ${n} phần tử`,
        desc: `Mảng ban đầu: [${a.join(", ")}]. Coi [0] đã xếp; mỗi lượt lấy key = a[i], dịch các phần tử lớn hơn sang phải rồi chèn key.`,
        vars: [`n = ${n}`, `sortedPrefix = [0..0]`],
        sorted: [0],
        cppLine: 1,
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
        })
      );

      while (j >= 0) {
        stats.compare += 1;
        const shouldShift = a[j] > key;

        steps.push(
          createStepSnapshot(a, stats, {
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
            cmpBadges: {
              [j]: shouldShift ? `${a[j]} > ${key}` : `${a[j]} ≤ ${key}`
            },
            destBadges: shouldShift ? { [j + 1]: `← ${a[j]}` } : { [j + 1]: `key=${key}` },
            moveNote: shouldShift
              ? `Sẽ dịch ${a[j]} từ [${j}] sang [${j + 1}]`
              : `Sẽ chèn key (${key}) vào [${j + 1}]`,
            sorted: prevSorted,
            vars: [`i = ${i}`, `j = ${j}`, `key = ${key}`],
            cppLine: 5,
            pyLine: 5
          })
        );

        if (!shouldShift) break;

        const movedVal = a[j];
        a[j + 1] = movedVal;
        stats.swap += 1;
        stats.write += 1;
        const targetIdx = j + 1;
        j -= 1;

        steps.push(
          createStepSnapshot(a, stats, {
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
          heading: `Chèn khóa key = ${key} vào vị trí [${insertIndex}] (+1 ghi)`,
          desc: `Ghi a[${insertIndex}] = ${key} (tổng ghi = ${stats.write}); đoạn [0..${i}] đã có thứ tự.`,
          pointerIndex: insertIndex,
          indexMarkers: { [insertIndex]: "j", [i]: "i" },
          swapping: [insertIndex],
          destBadges: { [insertIndex]: `key=${key}` },
          moveNote: `Khóa ${key} đã nằm tại [${insertIndex}]`,
          sorted: doneSorted,
          vars: [`i = ${i}`, `insertIdx = ${insertIndex}`, `key = ${key}`, `write = ${stats.write}`],
          cppLine: 9,
          pyLine: 8
        })
      );
    }

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "HOÀN TẤT",
        heading: "Hoàn tất Insertion Sort",
        desc: `Kết quả: [${a.join(", ")}] — ${stats.compare} lần so sánh, ${stats.swap} lần dịch chuyển, ${stats.write} lần ghi.`,
        sorted: Array.from({ length: n }, (_, idx) => idx),
        vars: [`n = ${n}`, `compare = ${stats.compare}`, `shift = ${stats.swap}`, `write = ${stats.write}`],
        cppLine: 11,
        pyLine: 8
      })
    );

    return steps;
  }
};