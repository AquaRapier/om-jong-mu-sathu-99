# โอมจงมู...สาธุ 99 — AR Card Collection

เว็บไซต์มือถือสำหรับดูคลังการ์ด 10 ใบและสแกน Tag Card ด้วย MindAR Image Tracking

## ที่มีในโปรเจกต์

- หน้าแรก, คลังการ์ด, รายละเอียดการ์ด และหน้าสแกน AR
- แยกภาพด้านหน้า `Tag Card` ออกจากภาพ `In-card` ที่แสดงหลังตรวจพบ
- ข้อมูลการ์ดรวมอยู่ใน `data/cards.json`; ช่องชื่อ/ประเภท/สกิลเว้นว่างไว้จนกว่าจะมีข้อมูลจริง
- สแกนครั้งละหนึ่งเป้าหมาย และใช้ mapping ระหว่าง `targetIndex` กับหมายเลขการ์ดอย่างชัดเจน
- เครื่องมือคอมไพล์ภาพ Tag ในเบราว์เซอร์ที่ `tools/compile-targets.html`
- เว็บเซิร์ฟเวอร์ Node.js แบบไม่มี dependency สำหรับเปิดหน้าเว็บบน localhost
- สคริปต์ตรวจคู่ภาพและ mapping ที่ `scripts/verify-project.mjs`

## เตรียมไฟล์ภาพและ MindAR target

ไฟล์ต้นฉบับถูกจับคู่ด้วยหมายเลขหลังผู้ใช้ยืนยัน:

- `assets/cards/tag_01.jpg` ถึง `tag_10.jpg` — ภาพ Tag Card
- `assets/cards/in_01.jpg` ถึง `in_10.jpg` — ภาพ In-card สำเนา JPEG ที่ลดขนาดภาพเพื่อให้โหลดบนมือถือเร็วขึ้น

สำเนา canonical อยู่ในโฟลเดอร์ `assets/cards/`; In-card ถูกย่อสำเนาลงเหลือกว้าง 1600px และบันทึก JPEG คุณภาพสูงเพื่อลดขนาดดาวน์โหลด ไฟล์ต้นฉบับในโฟลเดอร์ผู้ใช้ไม่ถูกแก้ไข

ไฟล์เป้าหมาย MindAR ที่คอมไพล์จาก Tag Card ทั้ง 10 ใบแล้วอยู่ที่ `assets/targets.mind` (11.3 MB) หากเปลี่ยนภาพ Tag ให้เปิดเซิร์ฟเวอร์ด้วย `node server.mjs` แล้วไปที่ `http://127.0.0.1:4173/tools/compile-targets.html` เครื่องมือจะอ่านภาพตามลำดับใน `data/cards.json` และบันทึกไฟล์เป้าหมายเวอร์ชันใหม่ไว้ที่เดิม

การคอมไพล์และการเปิดกล้องต้องใช้ไลบรารี MindAR/A-Frame รุ่นที่ระบุในหน้าเว็บจาก CDN ส่วนไฟล์ภาพที่เลือกจะถูกประมวลผลในเครื่องโดย compiler ในเบราว์เซอร์ เครื่องมือไม่ส่งไฟล์ภาพไปยังเซิร์ฟเวอร์ของแอป

## เปิดและเผยแพร่

สำหรับเปิดบน Windows ให้ดับเบิลคลิก `start-app.cmd` ซึ่งจะเริ่มเว็บเซิร์ฟเวอร์และเปิดเบราว์เซอร์ให้ หรือใช้ Node.js 20 ขึ้นไป เปิดเทอร์มินัลในโฟลเดอร์โปรเจกต์แล้วรัน `node server.mjs` จากนั้นเข้า `http://127.0.0.1:4173` อย่าเปิด `index.html` โดยตรง เพราะเบราว์เซอร์จะบล็อก JavaScript module และไฟล์ JSON การเปิดกล้องบนโทรศัพท์ที่ไม่ใช่ localhost ต้องให้บริการผ่าน HTTPS

ตรวจ manifest และไฟล์ภาพด้วย `node scripts/verify-project.mjs`

เว็บสาธารณะเผยแพร่ผ่าน GitHub Pages แล้ว: [เปิดโอมจงมู...สาธุ 99](https://aquarapier.github.io/om-jong-mu-sathu-99/) โดยใช้ branch `main` และโฟลเดอร์รากของ repository

## หมายเหตุการทำงาน

- ไฟล์ Vuforia `.dat` และ `.xml` ใช้ยืนยันชื่อ Target 01–10 เท่านั้น ไม่สามารถใช้แทน `targets.mind` ได้โดยตรง
- ลำดับใน `data/cards.json` ระบุ `targetIndex` 0–9 และ `targetIndexToCardId` ไว้ชัดเจน ให้ compile ภาพตาม `tag_01` ถึง `tag_10` ทุกครั้ง
- หน้า AR เปิดกล้องหลังตามค่าเริ่มต้นของ MindAR Image Tracking; กล้องเริ่มทำงานเมื่อผู้เล่นกดปุ่มเท่านั้น และหยุดเมื่อออกจากหน้าสแกน
- ยังไม่ได้ทดสอบการตรวจจับด้วยกล้องบน Android/iPhone จริง ต้องเปิดเว็บผ่าน HTTPS แล้วลองสแกนการ์ด

## อ้างอิงเทคนิค

- [MindAR Image Target Compiler](https://hiukim.github.io/mind-ar-js-doc/quick-start/compile/)
- [MindAR Image Tracking page setup and targetIndex order](https://hiukim.github.io/mind-ar-js-doc/quick-start/webpage/)
- [MindAR events and scanner lifecycle](https://hiukim.github.io/mind-ar-js-doc/examples/events-handling/)
- [Vuforia Image Targets](https://developer.vuforia.com/library/vuforia-engine/images-and-objects/image-targets/image-targets/)
