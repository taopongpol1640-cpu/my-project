// ของที่ใช้จริง / ของแนะนำ — เพิ่มสินค้าใหม่โดยเพิ่ม object ใน gear ด้านล่าง
// image: วางไฟล์รูปไว้ใน public/gear/ แล้วใส่ path เช่น "/gear/ชื่อไฟล์.jpg"
// buyHref: ลิงก์ affiliate ใส่ตามที่ได้มาทั้งหมด ห้ามตัดส่วนท้าย (มีรหัสค่าคอมมิชชัน)
// reviewHref: ลิงก์คลิปรีวิว (เว้นว่าง "" ถ้าไม่มี)

export type GearItem = {
  name: string;
  category: string;
  note: string;
  image: string;
  buyLabel: string;
  buyHref: string;
  reviewHref: string;
};

export const gear: GearItem[] = [
  {
    name: "VICTORY V-FIT Marathon",
    category: "กางเกงวิ่ง",
    note: "กางเกงรัดกล้ามเนื้อขาสั้น มีกระเป๋าข้างใส่มือถือ เชือกผูกเอว ไซซ์ S–3XL มี 4 สี",
    image: "/gear/victory-v-fit-marathon.jpg",
    buyLabel: "ดูราคาที่ Shopee",
    buyHref: "https://s.shopee.co.th/1LiV9d5Re6",
    reviewHref: "https://www.tiktok.com/@tawanstore/video/7674158200047832341",
  },
  {
    name: "Black Shark RUN",
    category: "นาฬิกาวิ่ง",
    note: "เบา ใส่วิ่งยาวไม่รำคาญ แบตอึด",
    image: "/gear/black-shark-run.jpg",
    buyLabel: "ดูราคาที่ Shopee",
    buyHref: "https://s.shopee.co.th/8poUjjCoC1",
    reviewHref: "https://www.tiktok.com/@tawanstore/video/7682802391221013781",
  },
];
