window.PSORTVIS_ALGOS = window.PSORTVIS_ALGOS || {};

window.PSORTVIS_ALGOS.merge = {
  meta: {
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
  code: {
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
  flowchart: {
    start: "Bắt đầu mergeSort(l, r)",
    step1: "l < r? Chia m; tách L, R; i=0, j=0, k=l",
    cond: "L[i] <= R[j]?",
    yesBranch: "Ghi L[i++] vào a[k++] (+1 ghi)",
    noBranch: "Ghi R[j++] vào a[k++] (+1 ghi)",
    afterLoop: "Ghi nốt phần còn lại của L hoặc R vào a[k++] (+1 ghi/lần)",
    end: "Kết thúc"
  },
  generateSteps(inputArr) {
    if (typeof buildEmptyOrSingleSteps === "function" && inputArr.length <= 1) {
      return buildEmptyOrSingleSteps(inputArr, "merge");
    }
    const a = [...inputArr];
    const n = a.length;
    const steps = [];
    const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };
    let mergeCount = 0;

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "KHỞI TẠO",
        heading: `Khởi tạo mảng gồm ${n} phần tử`,
        desc: `Mảng ban đầu: [${a.join(", ")}]. Chia đôi đoạn hiện tại tại m = (l + r) / 2 rồi trộn hai nửa đã xếp vào mảng chính.`,
        vars: [`n = ${n}`, `l = 0`, `r = ${n - 1}`],
        sorted: [],
        cppLine: 17,
        pyLine: 23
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
          heading: `Trộn nửa trái [${left}..${mid}] (${leftPart.join(",")}) và nửa phải [${mid + 1}..${right}] (${rightPart.join(",")})`,
          desc: `Ghi hợp nhất lần lượt phần tử nhỏ hơn vào mảng chính a[k] từ [${left}] đến [${right}].`,
          pointerIndex: k,
          indexMarkers: { [left]: "i", [mid + 1]: "j" },
          comparing: [left, mid + 1],
          destBadges: { [k]: `ghi [${k}]` },
          vars: [`merge = ${mergeCount}`, `l = ${left}`, `m = ${mid}`, `r = ${right}`, `k = ${k}`],
          cppLine: 4,
          pyLine: 4
        })
      );

      while (i < leftPart.length && j < rightPart.length) {
        stats.compare += 1;
        const takeLeft = leftPart[i] <= rightPart[j];
        const valL = leftPart[i];
        const valR = rightPart[j];
        const chosen = takeLeft ? valL : valR;

        steps.push(
          createStepSnapshot(a, stats, {
            badge: "SO SÁNH",
            heading: `So sánh L[${i}] = ${valL} và R[${j}] = ${valR} → chọn ${chosen} ghi vào [${k}]`,
            desc: takeLeft
              ? `Vì ${valL} ≤ ${valR}, chọn ${valL} từ nửa trái để ghi vào [${k}].`
              : `Vì ${valL} > ${valR}, chọn ${valR} từ nửa phải để ghi vào [${k}].`,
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
          })
        );

        a[k] = chosen;
        stats.write += 1;
        const writtenIdx = k;
        if (takeLeft) i += 1;
        else j += 1;
        k += 1;

        steps.push(
          createStepSnapshot(a, stats, {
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
          })
        );
      }

      while (i < leftPart.length) {
        const chosen = leftPart[i++];
        const writtenIdx = k++;
        a[writtenIdx] = chosen;
        stats.write += 1;
        steps.push(
          createStepSnapshot(a, stats, {
            badge: "GHI DƯ L",
            heading: `Ghi nốt ${chosen} (từ nửa trái) vào mảng chính [${writtenIdx}] (+1 ghi)`,
            desc: `Ghi phần còn lại của nửa trái vào [${writtenIdx}] (tổng ghi = ${stats.write}).`,
            pointerIndex: Math.min(n - 1, k),
            indexMarkers: { ...(i < leftPart.length ? { [left + i]: "i" } : {}) },
            swapping: [writtenIdx],
            destBadges: { [writtenIdx]: `← ${chosen}` },
            vars: [`i = ${i}`, `k = ${k}`, `write = ${stats.write}`],
            cppLine: 13,
            pyLine: 15
          })
        );
      }

      while (j < rightPart.length) {
        const chosen = rightPart[j++];
        const writtenIdx = k++;
        a[writtenIdx] = chosen;
        stats.write += 1;
        steps.push(
          createStepSnapshot(a, stats, {
            badge: "GHI DƯ R",
            heading: `Ghi nốt ${chosen} (từ nửa phải) vào mảng chính [${writtenIdx}] (+1 ghi)`,
            desc: `Ghi phần còn lại của nửa phải vào [${writtenIdx}] (tổng ghi = ${stats.write}).`,
            pointerIndex: Math.min(n - 1, k),
            indexMarkers: { ...(j < rightPart.length ? { [mid + 1 + j]: "j" } : {}) },
            swapping: [writtenIdx],
            destBadges: { [writtenIdx]: `← ${chosen}` },
            vars: [`j = ${j}`, `k = ${k}`, `write = ${stats.write}`],
            cppLine: 14,
            pyLine: 19
          })
        );
      }

      const rangeSorted = left === 0 && right === n - 1 ? Array.from({ length: n }, (_, idx) => idx) : [];
      steps.push(
        createStepSnapshot(a, stats, {
          badge: "XONG TRỘN",
          heading: `Xong trộn đoạn [${left}..${right}]`,
          desc: `Đoạn [${left}..${right}] trên mảng chính hiện có thứ tự: [${a.slice(left, right + 1).join(", ")}].`,
          sorted: rangeSorted,
          vars: [`merge = ${mergeCount}`, `range = [${left}..${right}]`, `write = ${stats.write}`],
          cppLine: 22,
          pyLine: 28
        })
      );
    }

    function mergeSortRec(left, right) {
      if (left < right) {
        const mid = left + Math.floor((right - left) / 2);
        steps.push(
          createStepSnapshot(a, stats, {
            badge: "CHIA ĐÔI",
            heading: `Chia đoạn [${left}..${right}] tại m = ${mid}`,
            desc: `Tách thành [${left}..${mid}] và [${mid + 1}..${right}] rồi đệ quy sắp xếp từng nửa.`,
            pointerIndex: mid,
            indexMarkers: { [left]: "l", [mid]: "m", [right]: "r" },
            comparing: [left, right],
            vars: [`l = ${left}`, `m = ${mid}`, `r = ${right}`],
            cppLine: 19,
            pyLine: 25
          })
        );
        mergeSortRec(left, mid);
        mergeSortRec(mid + 1, right);
        mergeRange(left, mid, right);
      }
    }

    mergeSortRec(0, n - 1);

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "HOÀN TẤT",
        heading: "Hoàn tất Merge Sort",
        desc: `Kết quả: [${a.join(", ")}] — ${mergeCount} lần trộn, ${stats.compare} lần so sánh, ${stats.write} lần ghi.`,
        sorted: Array.from({ length: n }, (_, idx) => idx),
        vars: [`n = ${n}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
        cppLine: 24,
        pyLine: 28
      })
    );

    return steps;
  }
};