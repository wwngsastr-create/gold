const demoNews = [
  {
    topic: "gold",
    title: "ทองเปิดตลาดเพิ่ม 150 บาท ทองแท่งขายออก 68,900 บาท",
    source: "สมาคมค้าทองคำ / ข่าวตลาด",
    date: "17 ส.ค. 2569",
    url: "https://www.goldtraders.or.th/"
  },

  {
    topic: "gold",
    title: "ทองรูปพรรณขายออกแตะ 69,700 บาท จับตาแนวต้าน Gold Spot",
    source: "Money & Banking",
    date: "17 ส.ค. 2569",
    url: "#"
  },

  {
    topic: "economy",
    title: "เงินบาทเปิด 33.13 บาทต่อดอลลาร์ แข็งค่าจากวันศุกร์",
    source: "มิติหุ้น",
    date: "17 ส.ค. 2569",
    url: "#"
  },

  {
    topic: "market",
    title: "มุมมองทองคำสัปดาห์นี้ ลุ้นทดสอบแนวต้านสำคัญ",
    source: "Gold Around",
    date: "17 ส.ค. 2569",
    url: "#"
  },

  {
    topic: "gold",
    title: "สรุปข่าวทองคำประจำสัปดาห์และปัจจัยที่ต้องติดตาม",
    source: "InterGOLD",
    date: "15 ส.ค. 2569",
    url: "#"
  },

  {
    topic: "market",
    title: "Gold Spot เคลื่อนไหวตามความคาดหวังเรื่องดอกเบี้ย Fed",
    source: "Market Update",
    date: "ล่าสุด",
    url: "#"
  }
];


function render(topic = "all") {

  const grid =
    document.getElementById("newsGrid");

  if (!grid) return;


  const data =
    topic === "all"
      ? demoNews
      : demoNews.filter(
          news => news.topic === topic
        );


  grid.innerHTML =
    data.map(news => `

      <article class="news-card">

        <div class="news-meta">

          <span>
            ${news.topic.toUpperCase()}
          </span>

          <time>
            ${news.date}
          </time>

        </div>


        <h2>
          ${news.title}
        </h2>


        <p>
          ${news.source}
        </p>


        <a
          href="${news.url}"
          target="_blank"
          rel="noopener">

          อ่านต่อ →

        </a>

      </article>

    `).join("");
}


document.addEventListener(
  "DOMContentLoaded",
  () => {


    /*
     * ปุ่มหมวดข่าว
     */

    document
      .querySelectorAll(".filter")
      .forEach(button => {

        button.onclick = () => {


          /*
           * เอา active ออกจากทุกปุ่ม
           */

          document
            .querySelectorAll(".filter")
            .forEach(
              item =>
                item.classList.remove(
                  "active"
                )
            );


          /*
           * ใส่ active ให้ปุ่มที่กด
           */

          button.classList.add(
            "active"
          );


          /*
           * แสดงข่าวตามหมวด
           */

          render(
            button.dataset.topic
          );

        };

      });


    /*
     * เปิดหน้าเว็บครั้งแรก
     * ให้แสดง "ทั้งหมด"
     */

    render("all");


    /*
     * เปลี่ยนปุ่มเริ่มต้น
     * ให้ "ทั้งหมด" เป็น active
     */

    document
      .querySelectorAll(".filter")
      .forEach(button => {

        button.classList.toggle(
          "active",
          button.dataset.topic === "all"
        );

      });

  }
);