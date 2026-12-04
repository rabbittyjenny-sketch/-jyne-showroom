iDEAS365 – Navigation Clarity Update V3 (รวมการแก้ไขล่าสุด)
====================================================

แตก ZIP แล้วนำโฟลเดอร์ public/ และ src/ ไปวางทับที่ Root ของ Repository เดิม
โดยคงโครงสร้างโฟลเดอร์ใน ZIP ไว้

ไฟล์ที่ต้องแทนที่หรือเพิ่ม
--------------------------
public/index.html                  แทนที่ – ปรับชื่อเกาะให้อ่านชัด และ Contact Pier เป็นเกาะสุดท้ายบนมือถือ
public/island_about.html           แทนที่ – ชื่อเมนูอังกฤษค้างใต้ภาพ + Tooltip ไทยพื้นขาว
public/island_works.html           แทนที่ – ชื่อเมนูอังกฤษค้างใต้ภาพ + Tooltip ไทยพื้นขาว
public/island_learning.html        แทนที่ – ชื่อเมนูอังกฤษค้างใต้ภาพ + Tooltip ไทยพื้นขาว
public/about_profile.html          แทนที่ – คงลิงก์ PHOTO WORKS และ CERTIFICATES
public/certificates.html           เพิ่ม/แทนที่ – หน้าแสดงใบประกาศ
public/i365-nav.css                เพิ่ม/แทนที่ – ขยายเฉพาะปุ่ม Back มุมขวาล่าง (Desktop 80px / Mobile 70px)
public/about_experience.html       แทนที่ – ใช้ Back แบบเดียวกัน
public/about_live.html              แทนที่ – ใช้ Back แบบเดียวกัน
public/academy.html                 แทนที่ – ใช้ Back แบบเดียวกัน
public/contact_port.html            แทนที่ – ใช้ Back แบบเดียวกัน
public/learning_design.html         แทนที่ – ใช้ Back แบบเดียวกัน
public/learning_docs.html           แทนที่ – ใช้ Back แบบเดียวกัน
public/learning_tools.html          แทนที่ – ใช้ Back แบบเดียวกัน
public/service.html                 แทนที่ – ใช้ Back แบบเดียวกัน
public/works_clips.html             แทนที่ – ใช้ Back แบบเดียวกัน
public/works_photos.html            แทนที่ – ใช้ Back แบบเดียวกัน
src/community/Chrome.tsx            แทนที่ – แก้ Back ใน Community ให้ย้อนจากบทความกลับหน้ารายการก่อน ไม่ข้ามไป Home
src/community/community.css         แทนที่ – ขยายเฉพาะปุ่ม Back ใน Community (Desktop 80px / Mobile 70px)

รายละเอียดเพิ่มเติม
-------------------
- Contact Pier ถูกจัดเป็นเกาะลำดับสุดท้ายใน DOM และยึด bottom: 0 ของ map-wrapper บนมือถือ
- เกาะอื่นคงตำแหน่ง zigzag, ขนาดภาพ และ animation เดิม
- ปุ่ม Back มุมขวาล่างขยายขนาดเท่านั้น ไม่เปลี่ยนปลายทางและไม่เปลี่ยนโลโก้ Home มุมซ้ายบน
- Back ในหน้า HTML จะย้อนหน้าก่อนหน้าจริงเมื่อมี referrer ภายในเว็บไซต์ และใช้เมนูแม่เป็น fallback เมื่อเปิดลิงก์โดยตรง
- Back ใน Community ตรวจ index ของ React Router: จากบทความจะกลับไปหน้ารายการบทความ และเมื่อเปิดบทความโดยตรงจะกลับไป Community list; จากหน้า list จะกลับไปเกาะ Community บนแผนที่
- Navbar ซ้าย i365-secnav เป็นสารบัญกระโดดไปหัวข้อภายในหน้า ไม่ใช่เมนูเปลี่ยนหน้า รอบนี้ยังไม่เปลี่ยนดีไซน์ ข้อเสนอคือคงฟังก์ชันไว้แต่ปรับเป็นแถบสารบัญเรียบ ๆ และแสดงเฉพาะ Desktop ที่มีหลายหมวด
- หน้าเกาะย่อย Desktop แสดงชื่ออังกฤษใต้ภาพ และ Tooltip ภาษาไทยพื้นขาวเมื่อ hover/focus
- บนมือถือซ่อน Tooltip ที่ลอยจาก hover และแสดงชื่อเมนูตามรูปแบบหน้าเกาะย่อยเดิม

ภาพใบประกาศ
------------
ไม่ต้องอัปโหลดภาพซ้ำ หากไฟล์เดิมยังอยู่ใน Repository:
public/public/MSC.png
public/public/eyelash.png
public/public/korea.png

หมายเหตุ
-------
ZIP นี้รวมไฟล์ที่ส่งในรอบปรับปรุงก่อนหน้าและการแก้ไขล่าสุดไว้แล้ว รวมการแก้ปัญหา Back ของ Community จาก V3
หากยังไม่ได้อัปโหลดชุดก่อนหน้า ให้ใช้ ZIP นี้ชุดเดียวได้เลย
