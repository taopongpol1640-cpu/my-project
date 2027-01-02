// ข้อมูลช่อง แก้ไฟล์นี้ที่เดียวเพื่อเปลี่ยนเนื้อหาหน้าแรก
// ใส่ลิงก์จริงของแต่ละช่องทางแทน "" — ช่องทางที่เว้นว่างจะไม่แสดงบนหน้าเว็บ

export const channel = {
  name: "เต๋านักวิ่งจิตดี",
  siteUrl: "https://my-project-dusky-nine-81.vercel.app",
  // รหัสยืนยันเว็บจาก Google Search Console (ค่า content ของแท็ก meta) เว้นว่างถ้ายังไม่มี
  googleSiteVerification: "",
  tagline: "วิ่งสบาย ใจดี มีความสุขทุกก้าว",
  intro:
    "ช่องเล่าเรื่องการวิ่งแบบเป็นกันเอง ทั้งเทคนิค ประสบการณ์ซ้อม และกำลังใจสำหรับนักวิ่งทุกระดับ ตั้งแต่ก้าวแรกจนถึงเส้นชัย",
  // followers: ยอดผู้ติดตาม แสดงในหน้าติดต่องาน เช่น "12.5K" (เว้นว่าง "" ถ้าไม่อยากโชว์)
  socials: [
    { label: "TikTok", href: "https://www.tiktok.com/@tawanstore", followers: "2.3 พัน" },
    { label: "Facebook", href: "https://www.facebook.com/share/1HX3YcYAVE/", followers: "9.3 พัน" },
    { label: "YouTube", href: "https://www.youtube.com/@taorungoodmind", followers: "378" },
    { label: "Instagram", href: "https://www.instagram.com/taofakerunner/", followers: "1.2 พัน" },
  ],
  // ช่องทางติดต่องาน
  line: {
    id: "taopongpong",
    href: "https://line.me/ti/p/wsmZYV8eHE",
    qr: "/contact/line-qr.png",
  },
};

export const topics = [
  {
    emoji: "🏃",
    title: "เริ่มต้นวิ่ง",
    body: "วิ่งยังไงไม่เจ็บ ไม่เหนื่อยจนท้อ สำหรับคนที่อยากเริ่มแต่ไม่รู้จะเริ่มตรงไหน",
  },
  {
    emoji: "⏱️",
    title: "เทคนิคการซ้อม",
    body: "ซ้อมเพซ ซ้อมอินเทอร์วัล วิ่งยาว และการพักฟื้น อธิบายง่าย ๆ เอาไปใช้ได้จริง",
  },
  {
    emoji: "👟",
    title: "อุปกรณ์วิ่ง",
    body: "รองเท้า นาฬิกา และของใช้ที่ใช้จริงในการซ้อม พร้อมเหตุผลว่าเหมาะกับใคร",
  },
  {
    emoji: "💛",
    title: "วิ่งแบบจิตดี",
    body: "แรงบันดาลใจ เรื่องเล่าระหว่างทาง และการวิ่งเพื่อสุขภาพใจไปพร้อมกับร่างกาย",
  },
];

// คลิปยอดนิยม — เพิ่ม/ลบได้ตามต้องการ (แนะนำ 2–6 คลิป)
// platform: "TikTok" | "Facebook" | "YouTube" | "Instagram"
// title: ชื่อคลิปที่จะโชว์บนการ์ด, views: ยอดวิว (เว้นว่าง "" ถ้าไม่อยากโชว์)
export const clips = [
  {
    platform: "Facebook",
    title: "Cadence รอบขาที่ใช่ วิ่งสบายขึ้น",
    views: "",
    href: "https://www.facebook.com/share/v/1VRsbk49Gm/",
  },
  {
    platform: "Facebook",
    title: "แผนซ้อมไปวิ่ง 21K",
    views: "",
    href: "https://www.facebook.com/share/r/1DfcqhVj75/",
  },
];

// คลิปล่าสุด — เล่นได้ในหน้าเว็บเลย
// YouTube: id คือรหัสคลิป เช่น youtube.com/shorts/iLMSIaLs2YE → "iLMSIaLs2YE"
// TikTok:  id คือตัวเลขท้ายลิงก์เต็ม เช่น tiktok.com/@ชื่อ/video/7720657478211652865
export const latestVideos: {
  platform: "YouTube" | "TikTok";
  id: string;
  title: string;
}[] = [
  {
    platform: "TikTok",
    id: "7720657478211652865",
    title: "คำนวณเพซ 5K ด้วยสูตร Riegel",
  },
  {
    platform: "YouTube",
    id: "iLMSIaLs2YE",
    title: "ท่าบอดี้เวทกล้ามเนื้อส่วนล่าง",
  },
];

// ใช้ตั้งค่าตัวอย่างลิงก์ตอนแชร์ (Open Graph) ของแต่ละหน้า
export function pageOpenGraph(title: string, description: string, url: string) {
  return {
    title,
    description,
    url,
    siteName: channel.name,
    locale: "th_TH",
    type: "website" as const,
    images: [shareImage],
  };
}

// รูปตัวอย่างลิงก์ตอนแชร์ (ไฟล์ public/share.png ขนาด 1200x630)
export const shareImage = {
  url: "/share.png",
  width: 1200,
  height: 630,
  alt: `${channel.name} — ${channel.tagline}`,
};
