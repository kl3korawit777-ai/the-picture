# archive

ของที่เอาออกจากเว็บเมื่อ 30 พ.ย. 2569 (เว็บเหลือแค่บทความ) เก็บไว้เผื่อใช้อีก ไม่ถูก build และไม่ขึ้นเว็บ

- `src/projects.html`, `src/portfolio.html`, `src/about.html`, `src/projects/` หน้าเดิม
- `src/assets/js/certificates.js`, `src/assets/css/certificates.css` แถบเกียรติบัตร
- `content/data/` ข้อมูลโปรเจกต์ เกียรติบัตร กิจกรรม รางวัล แกลเลอรี และ `site-about.json` (อีเมล รูปโปรไฟล์ ข้อความหน้าเกี่ยวกับฉัน ที่ย้ายออกจาก site.json)
- `media/` รูปโปรไฟล์ เกียรติบัตร กิจกรรม แกลเลอรี โปรเจกต์
- `scripts/hub-sync.mjs`, `scripts/hub.config.json` การดึงข้อมูลโปรเจกต์จาก Project Hub

ส่วนที่ยังอยู่ในเว็บแต่ไม่ได้ใช้แล้ว: CSS ของการ์ดโปรเจกต์ รางวัล และหน้าเกี่ยวกับฉันใน `src/assets/css/style.css` ถ้าจะเอากลับมา ให้ย้ายไฟล์กลับที่เดิม แล้วดูประวัติ git ของ commit "Articles only" ว่าแก้อะไรไปบ้าง

ถ้าเคยรัน `sql/003_public_portfolio.sql` ใน Project Hub ไว้แล้ว และไม่ใช้แล้ว ปิดได้ด้วย `drop function if exists public.hub_public_projects();`
