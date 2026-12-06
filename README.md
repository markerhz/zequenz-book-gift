# ZEQUENZ — Interactive Notebook Gift Wrap

👉 **[Live Demo (GitHub Pages)](https://markerhz.github.io/zequenz-book-gift/)**  
📦 **Repository**: `https://github.com/markerhz/zequenz-book-gift`  
🎨 **UX / Visual Inspiration**: `https://www.bubbbly.com/book-gift`  
📓 **Official Brand & Product Catalog**: [ZEQUENZ (`https://www.zequenz.com/`)](https://www.zequenz.com/)

---

## 1. Project Overview (ภาพรวมโปรเจกต์)

แอปพลิเคชันเว็บแบบ Single-Screen Interactive สำหรับ **ห่อสมุดโน้ต ZEQUENZ (360° Roll-Up Journal) เป็นของขวัญออนไลน์** และส่งลิงก์ให้ผู้รับใช้เมาส์/นิ้ว **ดึงแก้โบว์และลากฉีกกระดาษห่อแบบเรียลไทม์ 360 องศา** เพื่อเปิดเจอสมุดโน้ตและการ์ดข้อความด้านใน

- **Zero-Build / Pure Static Frontend**: เขียนด้วย Vanilla HTML5 + CSS3 + HTML5 2D Canvas + Web Audio API ล้วน ไม่พึ่งพา Bundler หรือ External Runtime Dependencies สามารถเปิดรันผ่าน Static Server หรือ GitHub Pages ได้ทันที
- **Dual Experience Modes**:
  1. **Builder Mode (`data-mode="builder"`)**: หน้าจอ 2 คอลัมน์ (ซ้าย Stage แสดงสมุดห่อของขวัญอินเทอร์แอคทีฟ, ขวาแผงปรับแต่ง 5 ขั้นตอน กว้าง `400px` หรือพับเป็น Bottom Sheet บนจอมือถือ `<= 860px`)
  2. **Recipient Mode (`data-mode="recipient"` หรือเข้าผ่าน `#gift=...`)**: หน้าจอเต็มจอสำหรับผู้รับ ดึงริบบิ้น ฉีกกระดาษห่อ เปิดอ่านโน้ตลายมือ คลิกดูหน้าสินค้าจริงบน `zequenz.com` และจัดเก็บสมุดที่แกะแล้วตั้งโชว์สันเรียงบนชั้นด้านหลัง (**Shelf Mechanic**) เมื่อส่งมาหลายเล่ม
- **Bilingual UI**: รองรับการสลับภาษา **English / ภาษาไทย** ทั้งส่วน UI และข้อความลายมือบอกใบ้ใต้แคนวาส

---

## 2. File Structure (โครงสร้างไฟล์)

```text
.
├── index.html            # โครงสร้าง DOM หลัก (Stage, Reveal Card, Sidebar 5 Steps, Mobile Drawer)
├── styles.css            # Design Tokens, Layout Grid (Desktop 2-col / Mobile Bottom Sheet), Typography
├── notebooks-config.js   # ตั้งค่าแบรนด์ ZEQUENZ, ข้อมูลสมุด 8 รุ่น, ลายกระดาษ, ริบบิ้น, รายชื่อสติกเกอร์
├── audio.js              # GiftAudioEngine — สังเคราะห์เสียงดึงโบว์/ฉีกกระดาษตามความเร็วเมาส์ด้วย Web Audio API
├── app.js                # State Machine, Canvas Renderer, 3D Stack, ฟิสิกส์ฉีกกระดาษ Polygon, แชร์ลิงก์ #gift=
└── images/               # โลโก้เวกเตอร์ ZEQUENZ และรูปปกสมุดหน้าตรงที่ครอปตัดเงาสตูดิโอออกพอดีสัดส่วนจริง
    ├── zequenz-logo-black.svg
    ├── zq-signature-red.jpg    # Signature Classic — Red (A5, aspect 0.698)
    ├── zq-color-twilight.jpg   # The Color Classic — Twilight (A5, aspect 0.694)
    ├── zq-color-beam.jpg       # The Color Lite — Beam (B5, aspect 0.750)
    ├── zq-cork-natural.jpg     # Cork Classic — Natural (A5, aspect 0.703)
    ├── zq-air-blue.jpg         # Air — Blue (A5, aspect 0.696)
    ├── zq-pop-purple.jpg       # Pop — Purple Rain (B6, aspect 0.710)
    ├── zq-duo-arctic.jpg       # Duo+ — Arctic Sky (A5, aspect 0.707)
    └── zq-galaxy-blue.jpg      # Galaxy New Era — Space Blue (A5 Slim, aspect 0.609)
```

---

## 3. Architecture & Technical Guide for Codex / Developers

ส่วนนี้สรุปสถาปัตยกรรมและสมการเรขาคณิตในโค้ด เพื่อให้ AI Coding Agent (เช่น Codex) หรือนักพัฒนาต่อยอดฟีเจอร์ได้ทันทีโดยไม่ต้องแกะโค้ดใหม่ทั้งหมด:

### 3.1 Global Config Schema (`notebooks-config.js` -> `window.BOOK_GIFT_CONFIG`)
- **`brand`**: `{ name, subtitle, url, logoUrl }`
- **`notebookPresets[]`**: รายการสมุด ZEQUENZ แต่ละรุ่นประกอบด้วย:
  ```js
  {
    id: "zq-signature-red",
    shortLabel: "Signature · Red",
    title: "ZEQUENZ Signature Classic — Red",
    author: "A5 · 400 Pages · Ruled · 360° Roll-Up Journal",
    price: "750฿",
    aspect: 0.698,          // อัตราส่วน กว้าง / สูง ของตัวสมุดจริง (สำคัญมากต่อทรงกล่องห่อ)
    spineColor: "#9c141f",  // สีสันสมุดเมื่อนำไปตั้งเรียงบนชั้นวาง (Shelf Mechanic)
    spineTextColor: "#ffffff",
    clothColor: "#a81622",  // สีปกผ้าปั๊มทองกรณีผู้ใช้กดสลับ "Use plain cloth cover"
    foilColor: "#f7e4c6",
    coverUrl: "./images/zq-signature-red.jpg",
    productUrl: "https://www.zequenz.com/product/...",
    sampleStyle: "linen-gold"
  }
  ```
  > **ข้อควรระวังเวลานำรูปสมุดจากเว็บ ZEQUENZ มาเพิ่ม**: รูปสินค้าต้นฉบับบน `zequenz.com` มักถ่ายบนเฟรมแนวนอน (`2000x1600`) และมีเงาทอดเฉียงไปทางซ้ายล่าง ควรครอปให้เหลือเฉพาะตัวสมุดเพียวๆ (ตัดพื้นหลังขาวและเงาซ้ายล่างออก) เพื่อให้ `aspect` ตรงกับขนาดสมุดจริงและไม่มีขอบขาวติดมาเวลาฉีกกระดาษเปิด

### 3.2 Core State Model (`app.js`)
- **`gifts[]`**: อาร์เรย์ของสมุดแต่ละเล่มในกองของขวัญ (รองรับทั้งส่งเล่มเดียวและส่งหลายเล่มเป็น Stack)
  - แต่ละไอเทมเก็บ `{ uid, presetId, title, author, aspect, spineColor, clothColor, foilColor, productUrl, plainCloth, customCoverImg, paperId, customPaperImg, tie, ribbonId, stickers: [{ type, x, y, rot }], to, from, note }`
  - พิกัดสติกเกอร์ `x, y` เก็บเป็น Normalized Coordinates `[0..1, 0..1]` เทียบกับขนาดสมุด
- **`unwrapState`**: สถานะการแกะห่อของสมุดเล่มปัจจุบัน
  - `stage`: `"wrapped"` -> `"untied"` -> `"tearing"` -> `"revealed"`
  - `ribbonPull`: `{ active, dx, dy, progress }` — คำนวณการหดตัวของห่วงโบว์ (`loopScale`) และการยืดหางริบบิ้นตามตำแหน่งเมาส์จริง ต้องดึงเกินระยะ (`>= 115px` หรือปล่อยเมาส์ที่ `progress >= 0.58`) โบว์ถึงจะหลุดออก (`completeRibbonUntie()`)
  - `paperPolys`: อาร์เรย์ของ Convex Polygons ในพิกัด Normalized `[0..1, 0..1]` ที่ยังติดอยู่บนตัวสมุด เริ่มต้นจากสี่เหลี่ยมเต็มแผ่น `makeFullSheetPoly()`
  - `activeTear`: ข้อมูลแผ่นกระดาษที่กำลังถูกเมาส์ลากพับหรือกระชากสดๆ ในเฟรมปัจจุบัน
  - `scraps`: เศษกระดาษที่ขาดหลุดออกจากตัวสมุดและวางกระจายอยู่รอบโต๊ะ (พร้อมสติกเกอร์ที่ติดไปกับชิ้นนั้น)
  - `takenStickerIndices`: รายการ index ของสติกเกอร์ที่หลุดติดไปกับเศษกระดาษแล้ว เพื่อไม่ให้วาดซ้ำบนตัวสมุด

### 3.3 Real-Time 360° Polygon Peeling & Tearing Physics (`app.js`)
ระบบฉีกกระดาษไม่ได้ใช้ภาพสไปรต์สำเร็จรูป แต่คำนวณเรขาคณิต 2D สดทุกเฟรม (`updateLiveTearGeometry` + `clipPolygonHalfPlane`):

1. **Isotropic Pixel-Space Geometry**:
   - ก่อนคำนวณมุมพับหรือตัด Polygon โค้ดจะแปลงพิกัดจาก `[0..1, 0..1]` เป็นพิกัดพิกเซลจริง `[0..gw, 0..gh]` (`toPixelPoly`) เพื่อให้มุมสะท้อนตั้งฉากแม่นยำไม่เพี้ยนตามสัดส่วน กว้าง×ยาว ของสมุด แล้วจึงแปลงกลับเป็น `[0..1]` (`toNormPoly`) ตอนบันทึกสถานะ
2. **Sutherland–Hodgman Half-Plane Clipping with Edge Metadata**:
   - จุดยอดแต่ละจุดเก็บ `{ x, y, torn: boolean, seed: number }` ซึ่งระบุว่าเส้นขอบที่ลากออกจากจุดนี้ไปยังจุดถัดไปเป็น **ขอบพับเรียบเดิม (`torn: false`)** หรือ **ขอบรอยฉีก (`torn: true`)**
   - ฟังก์ชัน `clipPolygonHalfPlane(polyPx, mx, my, nx, ny, cutSeed)` ตัดแบ่ง Polygon ด้วยระนาบครึ่งซีก พร้อมรักษาค่า `torn` ของขอบเดิมและกำหนด `torn: true` เฉพาะเส้นตัดใหม่โดยอัตโนมัติ
3. **2 โหมดการฉีกตามท่าทางเมาส์ (`tear.style`)**:
   - **`"peel"` (พับม้วนเข้าด้านใน — Origami Fold-Back Reflection)**: เมื่อจับมุม/ขอบแล้วลากเข้าหาตัวสมุด เส้นพับจะเลื่อนตามเมาส์ ส่วนที่ถูกเปิดออก (`tornPx`) จะถูกสะท้อนข้ามเส้นพับด้วย `reflectPointAcrossLine` (คูณระยะ `1.86` แทน `2.0` เพื่อจำลองความโค้งนูนของม้วนกระดาษ) วาดพื้นหลังสีครีมด้านใน (`#f3ede0`), ลายกระดาษซึมจางๆ `8%` และไล่เฉดแสงเงาทรงกระบอก (`drawReflectedPeelFlap`)
   - **`"yank"` (จิกแล้วกระชากออกด้านนอก)**: เมื่อคลิกบริเวณครึ่งนอกของแผ่นกระดาษแล้วดึงกระชากออกนอกตัวสมุด รอยฉีกจะปริเปิดด้านหลังจุดที่จับ และชิ้นกระดาษ `tornPx` จะเลื่อนและบิดหมุนตามแรงบิดของเมาส์โดยตรง (`drawYankedPaperChunk`)
4. **Deckle & White Pulp Paper Fibers (`traceJaggedPolyPath`)**:
   - เส้นขอบที่มี `torn: true` จะถูกซอยย่อยทุกๆ `~4.5px` แล้วดัดด้วยคลื่นความถี่ซ้อน 3 ชั้น (Multi-frequency deterministic sine/cosine ผูกกับพิกัดและ `seed`)
   - วาดซ้อน 2 เลเยอร์: เลเยอร์ล่างสีขาวครีม `#f7f3ea` ยื่นออก `+4.4px` เป็นขุยเยื่อกระดาษขาว และเลเยอร์บนเป็นลายพิมพ์กระดาษห่อ
5. **Auto-Reveal Threshold**:
   - คำนวณพื้นที่รวมที่เหลือด้วย Shoelace Formula (`computePolyArea`) ทันทีที่พื้นที่กระดาษห่อบนสมุดเหลือน้อยกว่า `9.5%` ชิ้นส่วนเล็กๆ ที่เหลือจะดีดออกเป็นเศษกระดาษข้างโต๊ะและเปลี่ยนเข้าสู่สถานะ `stage = "revealed"` อัตโนมัติ

### 3.4 Procedural Web Audio (`audio.js` -> `window.giftAudio`)
- ใช้ Web Audio API สร้าง Noise Buffer + Biquad Bandpass/Highpass Filter สดในเบราว์เซอร์ (ไม่ต้องโหลดไฟล์เสียงภายนอก)
- **`playTearGrain(intensity)`**: ถูกเรียกต่อเนื่องใน `pointermove` เฉพาะตอนที่รอยฉีกคืบหน้าจริง ความถี่และระดับเสียงแปรผันตามความเร็วเมาส์ (`velocity = px/ms`) และมี Cooldown (`24–38ms`) เพื่อให้เกิดเสียงเยื่อกระดาษปริต่อเนื่องสมจริง
- **`playRibbonGrain(intensity)`**: เสียงเสียดสีของผ้าซาติน/เชือกขณะลากดึงปลายริบบิ้น

### 3.5 URL State Serialization (`#gift=<base64>`)
- ฟังก์ชัน `encodeGiftUrl()` และ `tryLoadFromHash()` เข้ารหัสข้อมูลกองของขวัญทั้งหมดเป็น JSON แบบย่อคีย์ (`p, t, a, asp, sc, cc, fc, ss, pc, pa, ti, ri, st, to, fr, no`) แล้วแปลงเป็น UTF-8 Base64 ไว้ใน `location.hash`
- **ข้อจำกัดปัจจุบัน**: รูปปกหรือกระดาษห่อที่ผู้ใช้อัปโหลดเองจากเครื่อง (`customCoverImg`, `customPaperImg` แบบ `FileReader` Data URL) จะไม่ถูกยัดลงใน URL Hash เพื่อไม่ให้ลิงก์ยาวเกินขีดจำกัดเบราว์เซอร์ (จะ Fallback เป็นลายเริ่มต้นแทน) หากต้องการรองรับรูปอัปโหลดข้ามเครื่อง แนะนำให้ต่อยอด Backend Storage ตามหัวข้อถัดไป

---

## 4. Local Development (วิธีรันทดสอบบนเครื่อง)

สามารถดับเบิลคลิกเปิด `index.html` บนเบราว์เซอร์ได้โดยตรง หรือรันผ่าน Local HTTP Server:

```bash
# ตัวอย่างการใช้ Python
python -m http.server 8080

# หรือใช้ Node.js
npx serve .
```
จากนั้นเปิด `http://localhost:8080` (และทดสอบมุมมองผู้รับได้ที่ปุ่ม **Preview Recipient View** มุมขวาบน หรือสร้างลิงก์จากปุ่ม **Make a link to share**)

---

## 5. Suggested Next Steps / Roadmap (แนวทางให้ Codex พัฒนาต่อ)

1. **Backend Short-Link & Custom Upload Storage**:
   - สร้าง API (เช่น Cloudflare Workers + KV/R2, Supabase หรือ Next.js API `/api/book-gift`) เพื่อบันทึกรูปอัปโหลด (`Yours` paper / Custom cover) และสร้างลิงก์สั้นแบบ `/g/[shortId]` พร้อม Dynamic OpenGraph (`og:image`) เวลาแชร์ลง LINE / Facebook / X
2. **ZEQUENZ Full Variant Selector**:
   - เพิ่มตัวเลือก Size (`A7`, `A6`, `B6`, `A5`, `B5`) และเนื้อกระดาษด้านใน (`Ruled`, `Dotted`, `Squared`, `Blank`) ในขั้นตอนที่ 1 ให้ตรงกับ SKU จริงบน WooCommerce ของ `zequenz.com`
   - เพิ่มโหมดพรีวิวเปิดดูเนื้อกระดาษด้านในและสาธิตการม้วนสมุด `360°` หลังจากผู้รับฉีกกระดาษห่อเสร็จ
3. **Cover Personalization / Embossing**:
   - บนหน้า `zequenz.com` มีฟีเจอร์สลักชื่อ (Personalize) บนปกสมุด สามารถเพิ่มช่องให้ผู้ส่งพิมพ์ชื่อย่อปั๊มจม/ปั๊มฟอยล์ลงบนตำแหน่งขวาของปกสมุด ZEQUENZ ได้
4. **E-Commerce Integration ("Send Real Notebook")**:
   - เชื่อมปุ่มสั่งซื้อของขวัญจริงเข้าตะกร้าสินค้าของ `zequenz.com` พร้อมแนบข้อมูลรุ่น สี ขนาด และข้อความการ์ดอวยพรที่ผู้ส่งเลือกไว้
