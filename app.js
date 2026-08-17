const $ = id => document.getElementById(id);

let chart = null;
let currentRange = "1D";
let currentData = null;


/* ========================================
   ข้อมูลราคาทอง
======================================== */

const demo = {

  // ทองคำแท่ง 96.5%
  barBuy: 68700,
  barSell: 68900,

  // ทองรูปพรรณ 96.5%
  jewelryBuy: 67325.56,
  jewelrySell: 69700,

  // Gold Spot USD / Troy Ounce
  spot: 4401.60,

  // USD / THB
  fx: 33.14

};


/* ========================================
   FORMAT
======================================== */

function money(n, digits = 2) {

  if (
    n == null ||
    Number.isNaN(Number(n))
  ) {
    return "—";
  }

  return Number(n).toLocaleString(
    "th-TH",
    {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    }
  );

}


/* ========================================
   USD
======================================== */

function usd(n) {

  if (
    n == null ||
    Number.isNaN(Number(n))
  ) {
    return "—";
  }

  return "$" + money(n, 2);

}


/* ========================================
   THB
======================================== */

function thb(n) {

  if (
    n == null ||
    Number.isNaN(Number(n))
  ) {
    return "—";
  }

  return "฿" + money(n, 2);

}


/* ========================================
   สร้างข้อมูลกราฟ
======================================== */

/*
 * กราฟนี้ใช้ "ราคาทองแท่งขายออก"
 *
 * ราคาปัจจุบัน:
 * 68,900 บาท
 *
 * จุดสุดท้ายของกราฟจะเป็น 68,900
 */

function createDemoChartData(
  range,
  currentPrice
) {

  let count;

  switch (range) {

    case "1D":
      count = 48;
      break;

    case "1W":
      count = 56;
      break;

    case "1M":
      count = 60;
      break;

    case "1Y":
      count = 52;
      break;

    default:
      count = 48;

  }


  const result = [];

  /*
   * สร้างรูปแบบการเคลื่อนไหว
   * โดยให้ราคาอยู่ใกล้ 68,900
   */

  const base =
    Number(currentPrice);


  for (
    let i = 0;
    i < count;
    i++
  ) {

    /*
     * การแกว่งของราคา
     *
     * ไม่มี Math.random()
     * เพื่อให้กราฟไม่เปลี่ยนทุกครั้งที่เปิดเว็บ
     */

    const movement =
      Math.sin(i / 4) * 55 +
      Math.cos(i / 7) * 35 +
      Math.sin(i / 2.7) * 18;


    let value =
      base -
      150 +
      movement;


    /*
     * ทำให้กราฟค่อย ๆ ขึ้น
     * มาหาจุดราคาปัจจุบัน
     */

    const progress =
      i / (count - 1);


    value +=
      progress * 150;


    /*
     * จุดสุดท้ายต้องเป็น
     * 68,900 บาท
     */

    if (
      i === count - 1
    ) {

      value =
        base;

    }


    /*
     * ปัดราคา
     */

    value =
      Math.round(
        value / 10
      ) * 10;


    /* =========================
       Label
    ========================= */

    let label;


    if (
      range === "1D"
    ) {

      const totalMinutes =
        Math.round(
          (i / (count - 1)) *
          (23 * 60)
        );


      const hour =
        Math.floor(
          totalMinutes / 60
        );


      const minute =
        totalMinutes % 60;


      label =
        String(hour).padStart(
          2,
          "0"
        ) +
        ":" +
        String(minute).padStart(
          2,
          "0"
        );

    }

    else if (
      range === "1W"
    ) {

      label =
        "วันที่ " +
        (i + 1);

    }

    else if (
      range === "1M"
    ) {

      label =
        (i + 1) +
        " วัน";

    }

    else {

      label =
        "สัปดาห์ " +
        (i + 1);

    }


    result.push({

      label:
        label,

      value:
        value

    });

  }


  /*
   * ยืนยันว่าจุดสุดท้าย
   * เป็นราคาปัจจุบันจริง ๆ
   */

  result[result.length - 1].value =
    base;


  return result;

}


/* ========================================
   แสดงราคา
======================================== */

function setPrices(d) {

  currentData =
    d;


  /* =========================
     ทองแท่ง
  ========================= */

  const barBuy =
    $("barBuy");

  const barSell =
    $("barSell");

  const barSell2 =
    $("barSell2");


  if (barBuy) {

    barBuy.textContent =
      thb(d.barBuy);

  }


  if (barSell) {

    barSell.textContent =
      thb(d.barSell);

  }


  if (barSell2) {

    barSell2.textContent =
      thb(d.barSell);

  }


  /* =========================
     ทองรูปพรรณ
  ========================= */

  const jewelryBuy =
    $("jewelryBuy");

  const jewelrySell =
    $("jewelrySell");

  const jewelrySell2 =
    $("jewelrySell2");


  if (jewelryBuy) {

    jewelryBuy.textContent =
      thb(d.jewelryBuy);

  }


  if (jewelrySell) {

    jewelrySell.textContent =
      thb(d.jewelrySell);

  }


  if (jewelrySell2) {

    jewelrySell2.textContent =
      thb(d.jewelrySell);

  }


  /* =========================
     GOLD SPOT
  ========================= */

  const spot =
    $("spot");


  if (spot) {

    spot.textContent =
      usd(d.spot);

  }


  /* =========================
     USD / THB
  ========================= */

  const fx =
    $("fx");


  if (fx) {

    fx.textContent =
      money(
        d.fx,
        2
      );

  }


  /* =========================
     CHANGE
  ========================= */

  setChange(
    "spotChange",
    0
  );

  setChange(
    "barChange",
    0
  );

  setChange(
    "jewelryChange",
    0
  );

  setChange(
    "fxChange",
    0
  );


  /* =========================
     เวลา
  ========================= */

  const updatedAt =
    $("updatedAt");


  if (updatedAt) {

    updatedAt.textContent =
      new Date().toLocaleTimeString(
        "th-TH"
      );

  }

}


/* ========================================
   CHANGE %
======================================== */

function setChange(
  id,
  value
) {

  const element =
    $(id);


  if (!element) {
    return;
  }


  const n =
    Number(value);


  const arrow =
    n >= 0
      ? "▲"
      : "▼";


  element.textContent =
    `${arrow} ${Math.abs(n).toFixed(2)}%`;


  element.className =
    n >= 0
      ? "change up"
      : "change down";

}


/* ========================================
   DRAW CHART
======================================== */

function drawChart() {

  const canvas =
    $("goldChart");


  if (!canvas) {
    return;
  }


  /*
   * ถ้ายังไม่มีข้อมูล
   */

  if (
    !currentData
  ) {

    return;

  }


  /*
   * สำคัญมาก
   *
   * กราฟใช้ราคาทองแท่งขายออก
   * ไม่ใช้ Gold Spot
   *
   * ราคาปัจจุบัน = 68,900
   */

  const currentPrice =
    Number(
      currentData.barSell
    );


  /*
   * สร้างข้อมูลกราฟ
   */

  const series =
    createDemoChartData(
      currentRange,
      currentPrice
    );


  const labels =
    series.map(
      item =>
        item.label
    );


  const values =
    series.map(
      item =>
        item.value
    );


  /*
   * หาค่าสูงสุด / ต่ำสุด
   */

  const minValue =
    Math.min(
      ...values
    );


  const maxValue =
    Math.max(
      ...values
    );


  /*
   * ระยะห่างของแกน Y
   */

  const padding =
    Math.max(
      100,
      (maxValue - minValue) * 0.25
    );


  const ctx =
    canvas.getContext(
      "2d"
    );


  /*
   * ลบกราฟเก่า
   */

  if (chart) {

    chart.destroy();

  }


  /*
   * Gradient
   */

  const gradient =
    ctx.createLinearGradient(
      0,
      0,
      0,
      400
    );


  gradient.addColorStop(
    0,
    "rgba(38, 164, 255, 0.35)"
  );


  gradient.addColorStop(
    1,
    "rgba(38, 164, 255, 0.02)"
  );


  /* ========================================
     สร้าง Chart
  ======================================== */

  chart =
    new Chart(

      ctx,

      {

        type: "line",


        data: {

          labels,

          datasets: [

            {

              label:
                "ราคาทองแท่งขายออก",

              data:
                values,

              borderWidth:
                2,

              borderColor:
                "#38bdf8",

              backgroundColor:
                gradient,

              tension:
                0.3,

              pointRadius:
                0,

              pointHoverRadius:
                5,

              fill:
                true

            }

          ]

        },


        options: {

          responsive:
            true,

          maintainAspectRatio:
            false,


          interaction: {

            mode:
              "index",

            intersect:
              false

          },


          plugins: {

            legend: {

              display:
                false

            },


            tooltip: {

              callbacks: {

                title:
                  function(context) {

                    return context[0].label;

                  },


                label:
                  function(context) {

                    return (
                      " ราคาทอง: " +
                      thb(
                        context.raw
                      )
                    );

                  }

              }

            }

          },


          scales: {

            x: {

              grid: {

                display:
                  false

              },


              ticks: {

                maxTicksLimit:
                  8

              }

            },


            y: {

              beginAtZero:
                false,

              min:
                minValue - padding,

              max:
                maxValue + padding,


              grid: {

                color:
                  "rgba(148,163,184,.12)"

              },


              ticks: {

                callback:
                  function(value) {

                    return thb(
                      value
                    );

                  }

              }

            }

          }

        }

      }

    );


  /*
   * สถานะกราฟ
   */

  const chartStatus =
    $("chartStatus");


  if (chartStatus) {

    chartStatus.textContent =
      `● DEMO • ${currentRange} • ราคาทองแท่งวันนี้ ฿${money(currentPrice, 2)}`;

  }

}


/* ========================================
   LOAD
======================================== */

async function load() {

  /*
   * ใช้ข้อมูล Demo โดยตรง
   *
   * ไม่ต้องใช้ GoldAPI
   * ไม่ต้องใช้ API Key
   */

  const d = {
    ...demo
  };


  /*
   * บอกชัดเจนว่า
   * กราฟใช้ราคาทองแท่ง
   */

  d.goldLive =
    false;


  d.fxLive =
    false;


  /*
   * แสดงราคา
   */

  setPrices(d);


  /*
   * วาดกราฟ
   */

  drawChart();


  /*
   * ข่าว
   */

  loadPreviewNews();

}


/* ========================================
   NEWS
======================================== */

function loadPreviewNews() {

  const box =
    $("newsPreview");


  if (!box) {
    return;
  }


  const data = [

    [
      "ทองเปิดตลาดเพิ่ม 150 บาท ทองแท่งขายออก 68,900 บาท",
      "17 ส.ค. 2569"
    ],

    [
      "ทองรูปพรรณขายออกแตะ 69,700 บาท",
      "17 ส.ค. 2569"
    ],

    [
      "ค่าเงินบาทกับทิศทางราคาทองในประเทศ",
      "ล่าสุด"
    ]

  ];


  box.innerHTML =

    data
      .map(
        item =>

          `<a
            class="mini-news"
            href="news.html">

            <span>
              ${item[1]}
            </span>

            <strong>
              ${item[0]}
            </strong>

          </a>`

      )
      .join("");

}


/* ========================================
   RANGE BUTTON
======================================== */

function setupRangeButtons() {

  document
    .querySelectorAll(".range")
    .forEach(
      button => {

        button.onclick =
          function() {

            /*
             * เอา active ออกจากปุ่มอื่น
             */

            document
              .querySelectorAll(
                ".range"
              )
              .forEach(
                x =>
                  x.classList.remove(
                    "active"
                  )
              );


            /*
             * เปิด active
             */

            button.classList.add(
              "active"
            );


            /*
             * เปลี่ยนช่วงเวลา
             */

            currentRange =
              button.dataset.range;


            /*
             * วาดกราฟใหม่
             */

            drawChart();

          };

      }
    );

}


/* ========================================
   CHART.JS
======================================== */

function loadChartJS() {

  return new Promise(
    (resolve, reject) => {

      /*
       * ถ้ามี Chart.js อยู่แล้ว
       */

      if (
        typeof Chart !==
        "undefined"
      ) {

        resolve();

        return;

      }


      /*
       * โหลด Chart.js
       */

      const script =
        document.createElement(
          "script"
        );


      script.src =
        "https://cdn.jsdelivr.net/npm/chart.js@4.4.4/dist/chart.umd.min.js";


      script.onload =
        resolve;


      script.onerror =
        reject;


      document.head.appendChild(
        script
      );

    }
  );

}


/* ========================================
   START
======================================== */

document.addEventListener(
  "DOMContentLoaded",
  async function() {

    /*
     * ตั้งค่าปุ่ม 1D / 1W / 1M / 1Y
     */

    setupRangeButtons();


    try {

      /*
       * โหลด Chart.js
       */

      await loadChartJS();


      /*
       * โหลดข้อมูล
       */

      await load();

    }

    catch (error) {

      console.error(
        "Gold Watch Error:",
        error
      );

    }


    /*
     * อัปเดตหน้าทุก 60 วินาที
     *
     * แต่ราคาจะยังเป็นข้อมูล
     * ที่กำหนดใน demo
     */

    setInterval(
      async function() {

        await load();

      },
      60000
    );

  }
);