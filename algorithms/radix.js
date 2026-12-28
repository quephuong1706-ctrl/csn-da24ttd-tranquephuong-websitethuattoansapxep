window.PSORTVIS_ALGOS = window.PSORTVIS_ALGOS || {};

window.PSORTVIS_ALGOS.radix = {
  meta: {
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
  },
  code: {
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
  },
  flowchart: {
    start: "Bắt đầu radixSort(a); tìm mx; exp = 1",
    step1: "Lặp khi mx / exp > 0; đếm tần suất chữ số",
    cond: "Còn hàng chữ số (mx / exp > 0)?",
    yesBranch: "Cộng dồn & xếp ngược ổn định vào out",
    noBranch: "Đã hết các hàng chữ số",
    afterLoop: "Ghi lại vào mảng chính a (+1 ghi/phần tử); exp *= 10",
    end: "Kết thúc"
  },
  generateSteps(inputArr) {
    if (typeof buildEmptyOrSingleSteps === "function" && inputArr.length <= 1) {
      return buildEmptyOrSingleSteps(inputArr, "radix");
    }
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
          badge: "TÁCH DẤU",
          heading: `Tách ${negs.length} số âm và ${poss.length} số không âm`,
          desc: `Mảng ban đầu: [${a.join(", ")}]. Xếp theo từng chữ số trên hai nhóm rồi ghép nhóm âm (đảo ngược trị tuyệt đối) trước nhóm không âm.`,
          vars: [`n = ${n}`, `neg = ${negs.length}`, `pos = ${poss.length}`],
          sorted: [],
          cppLine: 14,
          pyLine: 15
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
          badge: "GHI MẢNG",
          heading: `Ghép nhóm âm và nhóm không âm vào mảng chính (+${n} ghi)`,
          desc: `Cập nhật đầy đủ ${n} phần tử đã xếp theo chữ số vào mảng chính.`,
          swapping: Array.from({ length: n }, (_, idx) => idx),
          sorted: Array.from({ length: n }, (_, idx) => idx),
          vars: [`n = ${n}`, `write = ${stats.write}`],
          cppLine: 11,
          pyLine: 13
        })
      );

      steps.push(
        createStepSnapshot(a, stats, {
          badge: "HOÀN TẤT",
          heading: "Hoàn tất Radix Sort",
          desc: `Kết quả: [${a.join(", ")}] — ${stats.write} lần ghi vào mảng chính.`,
          sorted: Array.from({ length: n }, (_, idx) => idx),
          vars: [`n = ${n}`, `compare = —`, `swap = 0`, `write = ${stats.write}`],
          cppLine: 19,
          pyLine: 20
        })
      );

      return steps;
    }

    const maxVal = Math.max(...a);

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "KHỞI TẠO",
        heading: `Khởi tạo mảng ${n} số không âm (mx = ${maxVal})`,
        desc: `Mảng ban đầu: [${a.join(", ")}]. Phân loại ổn định theo từng hàng chữ số từ hàng đơn vị (exp = 1) lên cao.`,
        vars: [`n = ${n}`, `mx = ${maxVal}`, `exp = 1`],
        sorted: [],
        cppLine: 15,
        pyLine: 16
      })
    );

    for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
      stats.passLabel = String(exp);

      steps.push(
        createStepSnapshot(a, stats, {
          badge: `BẬC ${exp}`,
          heading: `Lượt theo hàng chữ số exp = ${exp}`,
          desc: `Tính chữ số ở hàng ${exp} theo công thức (x / ${exp}) % 10.`,
          vars: [`exp = ${exp}`, `mx = ${maxVal}`],
          sorted: [],
          cppLine: 16,
          pyLine: 18
        })
      );

      const cnt = new Array(10).fill(0);
      for (let i = 0; i < n; i++) {
        const dig = Math.floor(a[i] / exp) % 10;
        cnt[dig] += 1;
        steps.push(
          createStepSnapshot(a, stats, {
            badge: "ĐỌC CHỮ SỐ",
            heading: `a[${i}] = ${a[i]} → chữ số bậc ${exp} là ${dig}`,
            desc: `Tăng tần suất chữ số ${dig} lên ${cnt[dig]}.`,
            pointerIndex: i,
            indexMarkers: { [i]: "i" },
            comparing: [i],
            cmpBadges: {
              [i]: `bậc ${exp}: ${dig}`
            },
            sorted: [],
            vars: [`exp = ${exp}`, `i = ${i}`, `val = ${a[i]}`, `dig = ${dig}`],
            cppLine: 5,
            pyLine: 6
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
          desc: `Mảng sau lượt exp = ${exp}: [${a.join(", ")}] (tổng ghi = ${stats.write}).`,
          swapping: Array.from({ length: n }, (_, idx) => idx),
          sorted: isLastPass ? Array.from({ length: n }, (_, idx) => idx) : [],
          vars: [`exp = ${exp}`, `write = ${stats.write}`, `nextExp = ${exp * 10}`],
          cppLine: 11,
          pyLine: 13
        })
      );
    }

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "HOÀN TẤT",
        heading: "Hoàn tất Radix Sort",
        desc: `Kết quả: [${a.join(", ")}] — ${stats.write} lần ghi vào mảng chính.`,
        sorted: Array.from({ length: n }, (_, idx) => idx),
        vars: [`n = ${n}`, `compare = —`, `swap = 0`, `write = ${stats.write}`],
        cppLine: 19,
        pyLine: 20
      })
    );

    return steps;
  }
};