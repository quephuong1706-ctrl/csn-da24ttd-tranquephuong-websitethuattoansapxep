window.PSORTVIS_ALGOS = window.PSORTVIS_ALGOS || {};

window.PSORTVIS_ALGOS.bubble = {
  meta: {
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
  code: {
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
  flowchart: {
    start: "Bắt đầu (mảng a, n)",
    step1: "Lượt i = 0..n-2; swapped = false; duyệt j = 0..n-2-i",
    cond: "a[j] > a[j+1]?",
    yesBranch: "swap(a[j], a[j+1]) (+2 ghi); swapped = true",
    noBranch: "Giữ nguyên vị trí",
    afterLoop: "Hết vòng j: nếu !swapped thì dừng sớm; sang lượt i tiếp",
    end: "Kết thúc"
  },
  generateSteps(inputArr) {
    const a = [...inputArr];
    const n = a.length;
    const stats = { compare: 0, swap: 0, write: 0, passLabel: "0" };

    // Trường hợp đặc biệt của Bubble Sort: mảng rỗng (n = 0) hoặc 1 phần tử (n = 1)
    if (n === 0) {
      return [
        createStepSnapshot(a, stats, {
          badge: "MẢNG RỖNG",
          heading: "Bubble Sort: mảng đầu vào rỗng (n = 0)",
          desc: "Không có cặp phần tử kề nhau nào (j, j+1) để so sánh hay đổi chỗ.",
          vars: ["n = 0", "compare = 0", "swap = 0", "write = 0"],
          sorted: [],
          cppLine: 1,
          pyLine: 1
        })
      ];
    }

    if (n === 1) {
      return [
        createStepSnapshot(a, stats, {
          badge: "HOÀN TẤT",
          heading: `Bubble Sort: mảng 1 phần tử (${a[0]} tại [0])`,
          desc: "Với n = 1, vòng lặp ngoài i < n - 1 (0 < 0) không chạy nên không có cặp kề nào để xét.",
          vars: ["n = 1", `a[0] = ${a[0]}`, "compare = 0", "swap = 0", "write = 0"],
          sorted: [0],
          cppLine: 1,
          pyLine: 1
        })
      ];
    }

    const steps = [];
    const sorted = new Set();

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "KHỞI TẠO",
        heading: `Khởi tạo mảng gồm ${n} phần tử`,
        desc: `Mảng ban đầu: [${a.join(", ")}]. Bubble Sort đối chiếu từng cặp kề nhau (j, j+1) và đổi chỗ ngay khi a[j] > a[j+1].`,
        vars: [`n = ${n}`, `bound = ${n - 1}`],
        sorted: [],
        cppLine: 1,
        pyLine: 1
      })
    );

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

          steps.push(
            createStepSnapshot(a, stats, {
              badge: "ĐỔI CHỖ CẶP KỀ",
              heading: `a[${j}] (${valLeft}) > a[${j + 1}] (${valRight}) → đổi chỗ cặp kề (+1 đổi chỗ, +2 ghi)`,
              desc: `Đưa ${valLeft} tiến sang [${j + 1}] và kéo ${valRight} về [${j}].`,
              pointerIndex: j,
              indexMarkers: { [j]: "j", [j + 1]: "j+1" },
              comparing: [j, j + 1],
              swapping: [j, j + 1],
              cmpBadges: {
                [j]: `${valLeft} > ${valRight}`
              },
              destBadges: {
                [j]: `← ${valRight}`,
                [j + 1]: `← ${valLeft}`
              },
              moveNote: `Đổi chỗ cặp kề: ${valLeft} ↔ ${valRight} tại [${j}] và [${j + 1}]`,
              sorted: [...sorted],
              vars: [`i = ${i}`, `j = ${j}`, `swapped = true`, `write = ${stats.write}`],
              cppLine: 6,
              pyLine: 7
            })
          );
        } else {
          steps.push(
            createStepSnapshot(a, stats, {
              badge: "ĐÚNG THỨ TỰ CẶP",
              heading: `Xét cặp kề a[${j}] (${valLeft}) và a[${j + 1}] (${valRight}) → giữ nguyên`,
              desc: `Vì ${valLeft} ≤ ${valRight}, cặp kề đã đúng chiều nên tiếp tục sang j + 1.`,
              pointerIndex: j,
              indexMarkers: { [j]: "j", [j + 1]: "j+1" },
              comparing: [j, j + 1],
              cmpBadges: {
                [j]: `${valLeft} ≤ ${valRight}`
              },
              sorted: [...sorted],
              vars: [`i = ${i}`, `j = ${j}`, `swapped = ${swapped}`],
              cppLine: 5,
              pyLine: 6
            })
          );
        }
      }

      sorted.add(bound);
      steps.push(
        createStepSnapshot(a, stats, {
          badge: "NỔI ĐẾN CUỐI",
          heading: `Cố định vị trí cuối lượt [${bound}] (giá trị ${a[bound]})`,
          desc: `Kết thúc lượt ${i + 1}, phần tử lớn nhất đoạn chưa xếp đã nổi về [${bound}].`,
          indexMarkers: { [bound]: "end" },
          sorted: [...sorted],
          vars: [`i = ${i}`, `bound = ${bound}`, `swapped = ${swapped}`],
          cppLine: 10,
          pyLine: 9
        })
      );

      if (!swapped) {
        steps.push(
          createStepSnapshot(a, stats, {
            badge: "DỪNG SỚM",
            heading: `Dừng sớm sau lượt ${i + 1} (swapped = false)`,
            desc: `Không có cặp kề nào đổi chỗ nên toàn bộ mảng đã có thứ tự.`,
            sorted: Array.from({ length: n }, (_, idx) => idx),
            vars: [`i = ${i}`, `swapped = false`],
            cppLine: 11,
            pyLine: 10
          })
        );
        break;
      }
    }

    steps.push(
      createStepSnapshot(a, stats, {
        badge: "HOÀN TẤT",
        heading: "Hoàn tất Bubble Sort",
        desc: `Kết quả: [${a.join(", ")}] — ${stats.compare} so sánh, ${stats.swap} đổi chỗ, ${stats.write} ghi.`,
        sorted: Array.from({ length: n }, (_, idx) => idx),
        vars: [`n = ${n}`, `compare = ${stats.compare}`, `swap = ${stats.swap}`, `write = ${stats.write}`],
        cppLine: 14,
        pyLine: 10
      })
    );

    return steps;
  }
};