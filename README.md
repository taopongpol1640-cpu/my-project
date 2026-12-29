# เต๋านักวิ่งจิตดี — เว็บไซต์ช่อง

🌐 **เว็บไซต์:** https://my-project-dusky-nine-81.vercel.app

หน้าแรกของช่องวิ่ง "เต๋านักวิ่งจิตดี" สร้างด้วย Next.js และ Tailwind CSS
deploy อัตโนมัติบน Vercel ทุกครั้งที่ push ขึ้น `main`

## แก้เนื้อหา

ข้อความและลิงก์โซเชียลทั้งหมดอยู่ในไฟล์เดียว: [`src/app/channel.ts`](src/app/channel.ts)

- `channel` — ชื่อช่อง สโลแกน คำแนะนำ และลิงก์โซเชียล (ลิงก์ที่เว้นว่าง `""` จะไม่แสดง)
- `topics` — การ์ดหัวข้อเนื้อหาในช่อง

## รันบนเครื่อง

```bash
npm ci
npm run dev   # เปิด http://localhost:3000
```

ตรวจก่อน push:

```bash
npm run lint
npm run build
```
