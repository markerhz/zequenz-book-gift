/**
 * ============================================================================
 * ZEQUENZ INTERACTIVE NOTEBOOK GIFT ENGINE (app.js)
 * ============================================================================
 * Real-Time 360° Tactile Mouse Peel & Polygon Tear Physics:
 * - Grab & pull ribbon bow: loops tighten & tails stretch toward cursor
 * - Drag from any corner/edge inward: live origami fold-back peel with cream
 *   inner backing, 3D cylindrical curl shadow, and jagged white paper fibers
 * - Pinch & yank outward: rips jagged chunk directly in cursor hand
 * - Continuous Sutherland–Hodgman polygon splitting + velocity-reactive audio
 */

(function () {
  "use strict";

  const CFG = window.BOOK_GIFT_CONFIG;
  const audio = window.giftAudio;

  // ==========================================================================
  // I18N DICTIONARY (English + Localized Thai)
  // ==========================================================================
  const I18N = {
    en: {
      headTitle: "Wrap a ZEQUENZ",
      headDesc: "Pick a ZEQUENZ 360° journal, wrap it up, and send it. Your friend unties the bow and tears the paper off to find it.",
      yourStack: "Your ZEQUENZ stack",
      inTheStack: (n) => `${n} in the stack`,
      seeStack: "see the stack",
      backToGift: (n) => `back to gift ${n}`,
      sec1Title: "The notebook",
      useCloth: "Use plain cloth cover",
      usePresetCover: "Use ZEQUENZ cover",
      presetHint: "Pick an official ZEQUENZ collection:",
      changeCover: "Upload cover",
      addAnother: "Add another notebook",
      sec1Helper: "Each notebook is wrapped as its own gift, and they’re sent together as a stack.",
      sec2Title: "The paper",
      sec2Helper: "Or wrap it in a picture of your own: a photo, a pattern, a drawing.",
      yours: "Yours",
      sec3Title: "The ribbon",
      tieCross: "Cross",
      tieBand: "Band",
      tieNone: "No ribbon",
      noRibbonMsg: "No ribbon, no tag: the tag hangs from the ribbon. Pick a ribbon to write one.",
      sec4Title: "Stickers",
      stickersOn: (n) => `${n} on`,
      takeThemOff: "Take them off",
      sec4Helper: "Tap one to stick it on. On the gift: drag it to move it, tap it to turn it, drag it off to remove it.",
      sec5Title: "The tag and a note",
      labelTo: "To",
      labelFrom: "From",
      labelNoteSingle: "A note, found with the notebook",
      labelNoteMulti: (n) => `A note, found with notebook ${n}`,
      makeLink: "Make a link to share",
      copyBtn: "Copy",
      copiedBtn: "Copied",
      openRecipient: "Open recipient view →",
      updateLink: "Update link",
      modeToRecipient: "Preview Recipient View",
      modeToBuilder: "← Back to Gift Builder",

      hintBuilderReady: "this is how it’ll arrive",
      hintStackBuilder: "this is how they’ll arrive. tap one to change it",
      hintUntie: "grab & pull the ribbon to untie it",
      hintTearStart: "drag across the paper to peel & tear it off",
      hintTearMore: "keep dragging to tear the rest off",
      hintRevealedBuilder: "and there’s the notebook",
      actTryOpen: "try opening it",
      actUntieForMe: "untie it for me",
      actTearForMe: "tear a strip for me",
      actWrapBack: "wrap it back up",
      actOpenAll: "open it all",
      actPutBack: "put it back",

      recStackArrive: (n, from) => `${n} gifts${from ? ` from ${from}` : ""}. pick one to open`,
      recRemaining: (n) => `${n} left to open. pick one`,
      recSingleArrive: (from) => `${from ? `${from} wrapped a notebook for you` : "someone wrapped a notebook for you"}`,
      actTakeTop: "take the top one",
      actTakeNext: "take the next one",
      ctaOpenAnother: "Open another",
      ctaShelveIt: "Shelve it",
      actWrapAgain: "wrap it up again",
      actWrapForSomeone: "wrap one for someone",
      recAllShelved: "all unwrapped and on your shelf"
    },
    th: {
      headTitle: "ห่อสมุด ZEQUENZ เป็นของขวัญ",
      headDesc: "เลือกรุ่นสมุด ZEQUENZ ห่อกระดาษ ผูกริบบิ้น แล้วส่งลิงก์ให้คนรับดึงโบว์และใช้เมาส์ลากฉีกกระดาษห่อเปิดดูสมุดข้างในด้วยตัวเอง",
      yourStack: "สมุด ZEQUENZ ในกองของขวัญ",
      inTheStack: (n) => `${n} เล่มในกอง`,
      seeStack: "ดูภาพรวมกองของขวัญ",
      backToGift: (n) => `กลับไปแก้เล่มที่ ${n}`,
      sec1Title: "เลือกรุ่นสมุด",
      useCloth: "ใช้ปกผ้าปั๊มทอง",
      usePresetCover: "ใช้ปกจริง ZEQUENZ",
      presetHint: "คอลเลกชันจริงจาก ZEQUENZ (คลิกเลือกเล่มได้เลย):",
      changeCover: "อัปโหลดปก",
      addAnother: "เพิ่มสมุดอีกเล่มในกอง",
      sec1Helper: "สมุดแต่ละเล่มจะถูกห่อแยกชิ้น และส่งรวมกันไปเป็นกองของขวัญ",
      sec2Title: "กระดาษห่อ",
      sec2Helper: "หรือกด รูปของคุณ เพื่ออัปโหลดรูปภาพ ลายแพทเทิร์น หรือภาพวาดของคุณเอง",
      yours: "รูปของคุณ",
      sec3Title: "ริบบิ้นและโบว์",
      tieCross: "ผูกไขว้",
      tieBand: "คาดแนวตั้ง",
      tieNone: "ไม่ผูกริบบิ้น",
      noRibbonMsg: "เมื่อไม่ผูกริบบิ้นจะไม่มีป้ายชื่อห้อย เลือกผูกริบบิ้นเพื่อเขียนป้ายชื่อ",
      sec4Title: "สติกเกอร์ตกแต่ง",
      stickersOn: (n) => `ติดอยู่ ${n} ดวง`,
      takeThemOff: "แกะออกทั้งหมด",
      sec4Helper: "แตะเพื่อแปะลงบนห่อ บนสมุด: ลากเพื่อย้ายตำแหน่ง แตะเพื่อหมุน หรือลากออกนอกห่อเพื่อแกะทิ้ง",
      sec5Title: "ป้ายชื่อและการ์ดข้อความ",
      labelTo: "ถึง (To)",
      labelFrom: "จาก (From)",
      labelNoteSingle: "โน้ตข้อความแนบไปกับสมุด",
      labelNoteMulti: (n) => `โน้ตข้อความแนบกับสมุดเล่มที่ ${n}`,
      makeLink: "สร้างลิงก์ส่งของขวัญ",
      copyBtn: "คัดลอก",
      copiedBtn: "คัดลอกแล้ว",
      openRecipient: "ลองเปิดมุมมองผู้รับ →",
      updateLink: "อัปเดตลิงก์",
      modeToRecipient: "ลองดูหน้าผู้รับของขวัญ",
      modeToBuilder: "← กลับหน้าจัดห่อสมุด",

      hintBuilderReady: "ของขวัญจะไปถึงมือผู้รับหน้าตาแบบนี้",
      hintStackBuilder: "ของขวัญจะส่งไปเป็นกองแบบนี้ แตะเล่มที่ต้องการแก้ไขได้",
      hintUntie: "ใช้เมาส์จับดึงริบบิ้นเพื่อแก้โบว์ออก",
      hintTearStart: "ใช้เมาส์จิกมุมหรือลากผ่านกระดาษเพื่อฉีกออกได้เลย!",
      hintTearMore: "ลากเมาส์ฉีกกระดาษส่วนที่เหลือต่อได้เลย",
      hintRevealedBuilder: "เจอสมุด ZEQUENZ ข้างในแล้ว!",
      actTryOpen: "ลองแกะห่อดู",
      actUntieForMe: "แก้โบว์ให้หน่อย",
      actTearForMe: "ช่วยฉีกให้แผ่นนึง",
      actWrapBack: "ห่อกลับเหมือนเดิม",
      actOpenAll: "แกะทั้งหมดรวดเดียว",
      actPutBack: "วางกลับไปที่กอง",

      recStackArrive: (n, from) => `มีของขวัญ ${n} ชิ้น${from ? ` จาก ${from}` : ""} เลือกหยิบเปิดได้เลย`,
      recRemaining: (n) => `เหลืออีก ${n} ชิ้นให้แกะ เลือกหยิบได้เลย`,
      recSingleArrive: (from) => `${from ? `${from} ห่อสมุดส่งมาให้คุณ` : "มีคนห่อสมุดเป็นของขวัญส่งมาให้คุณ"}`,
      actTakeTop: "หยิบชิ้นบนสุดมาแกะ",
      actTakeNext: "หยิบชิ้นถัดไป",
      ctaOpenAnother: "แกะชิ้นถัดไป",
      ctaShelveIt: "เก็บขึ้นชั้นวาง",
      actWrapAgain: "ห่อกลับไปแกะใหม่",
      actWrapForSomeone: "ลองห่อส่งให้เพื่อนบ้าง",
      recAllShelved: "แกะครบทุกเล่มและจัดวางบนชั้นเรียบร้อย"
    }
  };

  // ==========================================================================
  // APPLICATION STATE
  // ==========================================================================
  let lang = "en";
  let appMode = "builder"; // "builder" | "recipient"
  let stackView = false;
  let builderTryOpenMode = false; // true once user clicks "try opening it" in builder

  function createGiftFromPreset(presetIdx, variantIdx = 0) {
    const p = CFG.notebookPresets[presetIdx % CFG.notebookPresets.length];
    const paperIds = ["cherries", "gingham-green", "gold-stars", "gingham-red"];
    const ribbonIds = ["sage-satin", "cream-satin", "bakers-twine", "cherry-satin"];
    const defaultStickers = variantIdx === 0
      ? [
          { type: "gold-star", x: 0.79, y: 0.17, rot: -12 },
          { type: "stamp", x: 0.76, y: 0.68, rot: 5 }
        ]
      : [
          { type: "strawberry", x: 0.24, y: 0.20, rot: -15 },
          { type: "heart", x: 0.78, y: 0.28, rot: 14 }
        ];

    return {
      uid: "g_" + Math.random().toString(36).slice(2, 8),
      presetId: p.id,
      title: p.title,
      author: p.author,
      aspect: p.aspect || 0.70,
      spineColor: p.spineColor,
      spineTextColor: p.spineTextColor,
      clothColor: p.clothColor,
      foilColor: p.foilColor,
      productUrl: p.productUrl || CFG.brand.url,
      sampleStyle: p.sampleStyle,
      plainCloth: false,
      customCoverImg: null,
      paperId: paperIds[variantIdx % paperIds.length],
      customPaperImg: null,
      tie: "cross",
      ribbonId: ribbonIds[variantIdx % ribbonIds.length],
      stickers: defaultStickers,
      to: "",
      from: "",
      note: ""
    };
  }

  let gifts = [createGiftFromPreset(0, 0)];
  let activeIndex = 0;

  function makeFullSheetPoly() {
    return [
      { x: 0, y: 0, torn: false, seed: 0 },
      { x: 1, y: 0, torn: false, seed: 0 },
      { x: 1, y: 1, torn: false, seed: 0 },
      { x: 0, y: 1, torn: false, seed: 0 }
    ];
  }

  // Real-time Polygon Peel & Tear Unwrap State
  let unwrapState = {
    stage: "wrapped",          // "wrapped" | "untied" | "tearing" | "revealed"
    ribbonPull: { active: false, dx: 0, dy: 0, progress: 0 },
    untieSlideAnim: 0,         // 0..1 slide-off animation once bow pops undone
    paperPolys: [makeFullSheetPoly()], // remaining normalized [0..1] convex polygons on gift
    takenStickerIndices: [],   // indices of gift.stickers already torn away onto scraps
    activeTear: null,          // live mouse peel/yank descriptor while dragging
    scraps: []                 // detached torn polygons resting on desk
  };

  let recipientState = {
    openedIndices: [],
    currentPick: null
  };

  const loadedPresetImages = {};
  CFG.notebookPresets.forEach((p) => {
    if (p.coverUrl) {
      const img = new Image();
      img.onload = () => {
        loadedPresetImages[p.id] = img;
        requestRender();
        renderMiniCoverPreview();
      };
      img.src = p.coverUrl;
    }
  });

  // ==========================================================================
  // 2D POLYGON CLIPPING, AREA & JAGGED PAPER FIBER GEOMETRY
  // ==========================================================================
  function toPixelPoly(normPoly, gw, gh) {
    return normPoly.map((v) => ({
      x: v.x * gw,
      y: v.y * gh,
      torn: Boolean(v.torn),
      seed: v.seed || 0
    }));
  }

  function toNormPoly(pxPoly, gw, gh) {
    return pxPoly.map((v) => ({
      x: v.x / gw,
      y: v.y / gh,
      torn: Boolean(v.torn),
      seed: v.seed || 0
    }));
  }

  function dedupePoly(pts) {
    if (pts.length < 3) return [];
    const cleaned = [];
    for (let i = 0; i < pts.length; i++) {
      const curr = pts[i];
      const next = pts[(i + 1) % pts.length];
      // If edge curr->next is near-zero length, skip curr so next's outgoing metadata is kept
      if (Math.hypot(next.x - curr.x, next.y - curr.y) < 0.6) continue;
      cleaned.push(curr);
    }
    return cleaned.length >= 3 ? cleaned : [];
  }

  /**
   * Sutherland–Hodgman half-plane clipper preserving per-edge {torn, seed}
   * Keeps points where (p.x - mx)*nx + (p.y - my)*ny >= 0
   */
  function clipPolygonHalfPlane(polyPx, mx, my, nx, ny, cutSeed) {
    const out = [];
    const n = polyPx.length;
    if (n < 3) return out;

    for (let i = 0; i < n; i++) {
      const A = polyPx[i];
      const B = polyPx[(i + 1) % n];
      const dA = (A.x - mx) * nx + (A.y - my) * ny;
      const dB = (B.x - mx) * nx + (B.y - my) * ny;
      const inA = dA >= -1e-4;
      const inB = dB >= -1e-4;

      if (inA && inB) {
        out.push({ x: A.x, y: A.y, torn: A.torn, seed: A.seed });
      } else if (inA && !inB) {
        out.push({ x: A.x, y: A.y, torn: A.torn, seed: A.seed });
        const t = dA / (dA - dB);
        out.push({
          x: A.x + (B.x - A.x) * t,
          y: A.y + (B.y - A.y) * t,
          torn: true,
          seed: cutSeed
        });
      } else if (!inA && inB) {
        const t = dA / (dA - dB);
        out.push({
          x: A.x + (B.x - A.x) * t,
          y: A.y + (B.y - A.y) * t,
          torn: A.torn,
          seed: A.seed
        });
      }
    }
    return dedupePoly(out);
  }

  function computePolyArea(poly) {
    if (!poly || poly.length < 3) return 0;
    let sum = 0;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % poly.length];
      sum += a.x * b.y - b.x * a.y;
    }
    return Math.abs(sum) * 0.5;
  }

  function computePolyCentroid(poly) {
    let cx = 0;
    let cy = 0;
    for (let i = 0; i < poly.length; i++) {
      cx += poly[i].x;
      cy += poly[i].y;
    }
    return { x: cx / poly.length, y: cy / poly.length };
  }

  function pointInPoly(px, py, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i].x, yi = poly[i].y;
      const xj = poly[j].x, yj = poly[j].y;
      const intersect = ((yi > py) !== (yj > py)) &&
        (px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function distToSegment(px, py, ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const lenSq = dx * dx + dy * dy;
    if (lenSq < 1e-6) return Math.hypot(px - ax, py - ay);
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
  }

  function distToPoly(px, py, poly) {
    if (pointInPoly(px, py, poly)) return 0;
    let minD = Infinity;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % poly.length];
      const d = distToSegment(px, py, a.x, a.y, b.x, b.y);
      if (d < minD) minD = d;
    }
    return minD;
  }

  /**
   * Traces a clockwise polygon in local pixel coords [0..gw, 0..gh], adding
   * deterministic multi-frequency fibrous paper teeth along any `torn: true` edge.
   */
  function traceJaggedPolyPath(ctx, polyPx, fiberOutset = 0, extraPhase = 0) {
    if (!polyPx || polyPx.length < 3) return;
    ctx.beginPath();
    ctx.moveTo(polyPx[0].x, polyPx[0].y);

    // Check winding sign so outward normal is always truly outward (even if reflected!)
    let signedArea = 0;
    for (let i = 0; i < polyPx.length; i++) {
      const a = polyPx[i];
      const b = polyPx[(i + 1) % polyPx.length];
      signedArea += a.x * b.y - b.x * a.y;
    }
    const windSign = signedArea >= 0 ? 1 : -1;

    for (let i = 0; i < polyPx.length; i++) {
      const A = polyPx[i];
      const B = polyPx[(i + 1) % polyPx.length];
      const dx = B.x - A.x;
      const dy = B.y - A.y;
      const len = Math.hypot(dx, dy);

      if (!A.torn || len < 4) {
        ctx.lineTo(B.x, B.y);
        continue;
      }

      // Outward unit normal for edge A -> B
      const nx = (dy / len) * windSign;
      const ny = (-dx / len) * windSign;
      const steps = Math.max(3, Math.round(len / 4.5));
      const seed = A.seed || 1.7;

      for (let k = 1; k < steps; k++) {
        const s = k / steps;
        const bx = A.x + dx * s;
        const by = A.y + dy * s;
        const taper = Math.min(1, Math.min(s, 1 - s) * 5.5);

        // Multi-scale paper deckle & fiber noise
        const n1 = Math.sin(bx * 0.11 + by * 0.13 + seed) * 3.8;
        const n2 = Math.cos(bx * 0.29 - by * 0.27 + seed * 2.1) * 2.3;
        const n3 = Math.sin(bx * 0.78 + by * 0.71 + seed * 3.7 + extraPhase) * 1.4;
        const offset = (n1 + n2 + n3 + fiberOutset) * taper;

        ctx.lineTo(bx + nx * offset, by + ny * offset);
      }
      ctx.lineTo(B.x, B.y);
    }
    ctx.closePath();
  }

  function reflectPointAcrossLine(px, py, mx, my, nx, ny) {
    const d = (px - mx) * nx + (py - my) * ny;
    // Slight curl foreshortening (1.82 instead of 2.0) gives natural 3D paper roll!
    return {
      x: px - 1.86 * d * nx,
      y: py - 1.86 * d * ny
    };
  }

  // ==========================================================================
  // PROCEDURAL TEXTURE & STICKER CACHES
  // ==========================================================================
  const paperTileCache = {};
  const stickerCanvasCache = {};

  function getPaperTile(paperId, customImg) {
    if (paperId === "yours" && customImg) {
      const c = document.createElement("canvas");
      c.width = 240;
      c.height = 240;
      const cx = c.getContext("2d");
      const scale = Math.max(240 / customImg.width, 240 / customImg.height);
      const dw = customImg.width * scale;
      const dh = customImg.height * scale;
      cx.drawImage(customImg, (240 - dw) / 2, (240 - dh) / 2, dw, dh);
      return c;
    }
    if (paperTileCache[paperId]) return paperTileCache[paperId];

    const c = document.createElement("canvas");
    c.width = 220;
    c.height = 220;
    const cx = c.getContext("2d");

    if (paperId === "cherries") {
      cx.fillStyle = "#faf0e0";
      cx.fillRect(0, 0, 220, 220);
      cx.fillStyle = "rgba(180, 150, 110, 0.08)";
      for (let i = 0; i < 160; i++) {
        cx.fillRect((i * 73) % 220, (i * 137) % 220, 1.5, 1.5);
      }
      const clusters = [
        { x: 52, y: 68, r: 22, sx: 88, sy: 22 },
        { x: 158, y: 54, r: 21, sx: 118, sy: 16 },
        { x: 112, y: 158, r: 23, sx: 68, sy: 108 },
        { x: 196, y: 176, r: 20, sx: 162, sy: 124 },
        { x: -24, y: 176, r: 20, sx: -58, sy: 124 }
      ];
      clusters.forEach((ch) => {
        cx.strokeStyle = "#3b7a38";
        cx.lineWidth = 3.2;
        cx.lineCap = "round";
        cx.beginPath();
        cx.moveTo(ch.sx, ch.sy);
        cx.quadraticCurveTo((ch.sx + ch.x) / 2 + 12, (ch.sy + ch.y) / 2 - 14, ch.x, ch.y - ch.r * 0.6);
        cx.stroke();

        cx.fillStyle = "#4b8b44";
        cx.beginPath();
        cx.ellipse(ch.sx + 6, ch.sy + 4, 8, 4, 0.5, 0, Math.PI * 2);
        cx.fill();

        const g = cx.createRadialGradient(ch.x - 6, ch.y - 6, 3, ch.x, ch.y, ch.r);
        g.addColorStop(0, "#ec4636");
        g.addColorStop(0.7, "#d6291c");
        g.addColorStop(1, "#b51f14");
        cx.fillStyle = g;
        cx.beginPath();
        cx.arc(ch.x, ch.y, ch.r, 0, Math.PI * 2);
        cx.fill();

        cx.fillStyle = "rgba(255, 240, 230, 0.35)";
        cx.beginPath();
        cx.ellipse(ch.x - ch.r * 0.35, ch.y - ch.r * 0.32, ch.r * 0.24, ch.r * 0.14, -0.6, 0, Math.PI * 2);
        cx.fill();
      });
    } else if (paperId === "gingham-green" || paperId === "gingham-red") {
      const isGreen = paperId === "gingham-green";
      cx.fillStyle = isGreen ? "#fbfcf5" : "#fff7f4";
      cx.fillRect(0, 0, 220, 220);
      const stripe = isGreen ? "rgba(154, 194, 84, 0.48)" : "rgba(232, 114, 86, 0.46)";
      const step = 27.5;
      cx.fillStyle = stripe;
      for (let x = 0; x < 220; x += step * 2) cx.fillRect(x, 0, step, 220);
      for (let y = 0; y < 220; y += step * 2) cx.fillRect(0, y, 220, step);
    } else if (paperId === "candy-stripes") {
      cx.fillStyle = "#fcf4f0";
      cx.fillRect(0, 0, 220, 220);
      cx.fillStyle = "#f48888";
      for (let x = 0; x < 220; x += 44) cx.fillRect(x, 0, 22, 220);
    } else if (paperId === "gold-stars") {
      cx.fillStyle = "#1d7436";
      cx.fillRect(0, 0, 220, 220);
      cx.fillStyle = "rgba(15, 75, 32, 0.25)";
      for (let i = 0; i < 45; i++) {
        cx.beginPath();
        cx.arc((i * 53) % 220, (i * 97) % 220, 18, 0, Math.PI * 2);
        cx.fill();
      }
      const stars = [
        [36, 36, 13, 0.1], [116, 28, 11, -0.2], [186, 52, 14, 0.3],
        [68, 106, 14, -0.15], [152, 114, 12, 0.25], [26, 168, 12, 0.2],
        [104, 184, 14, -0.1], [188, 174, 12, 0.15]
      ];
      stars.forEach(([sx, sy, sr, rot]) => {
        drawFiveStar(cx, sx, sy, sr, sr * 0.44, rot, "#f4ca3b", "#dda820");
      });
    }

    paperTileCache[paperId] = c;
    return c;
  }

  function drawFiveStar(ctx, x, y, outerR, innerR, rot, fill, stroke) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  }

  function getStickerCanvas(type) {
    if (stickerCanvasCache[type]) return stickerCanvasCache[type];
    const c = document.createElement("canvas");
    c.width = 120;
    c.height = 120;
    const cx = c.getContext("2d");
    cx.lineJoin = "round";
    cx.lineCap = "round";

    if (type === "gold-star") {
      drawFiveStar(cx, 60, 60, 44, 21, -0.08, "#ffffff", "#ffffff");
      drawFiveStar(cx, 60, 60, 38, 18, -0.08, "#f3c542", "#d8a124");
    } else if (type === "heart") {
      const heartPath = (scale) => {
        cx.save();
        cx.translate(60, 64);
        cx.scale(scale, scale);
        cx.beginPath();
        cx.moveTo(0, 28);
        cx.bezierCurveTo(-42, 2, -40, -34, -18, -34);
        cx.bezierCurveTo(-4, -34, 0, -20, 0, -18);
        cx.bezierCurveTo(0, -20, 4, -34, 18, -34);
        cx.bezierCurveTo(40, -34, 42, 2, 0, 28);
        cx.closePath();
        cx.restore();
      };
      heartPath(1.12);
      cx.fillStyle = "#ffffff";
      cx.fill();
      heartPath(0.96);
      const g = cx.createLinearGradient(30, 30, 90, 90);
      g.addColorStop(0, "#f45c67");
      g.addColorStop(1, "#d82e3f");
      cx.fillStyle = g;
      cx.fill();
    } else if (type === "toast") {
      cx.fillStyle = "#ffffff";
      roundRectPath(cx, 20, 22, 80, 78, 18);
      cx.fill();
      cx.fillStyle = "#c98b4b";
      roundRectPath(cx, 26, 28, 68, 66, 14);
      cx.fill();
      cx.fillStyle = "#f4dfb9";
      roundRectPath(cx, 32, 34, 56, 54, 10);
      cx.fill();
      cx.fillStyle = "#9c6234";
      cx.beginPath();
      cx.arc(60, 64, 16, 0, Math.PI * 2);
      cx.arc(47, 50, 7, 0, Math.PI * 2);
      cx.arc(73, 50, 7, 0, Math.PI * 2);
      cx.fill();
      cx.fillStyle = "#fff";
      cx.beginPath();
      cx.ellipse(60, 67, 6, 4.5, 0, 0, Math.PI * 2);
      cx.fill();
      cx.fillStyle = "#2b1b10";
      cx.beginPath();
      cx.arc(54, 60, 2, 0, Math.PI * 2);
      cx.arc(66, 60, 2, 0, Math.PI * 2);
      cx.arc(60, 66, 2, 0, Math.PI * 2);
      cx.fill();
    } else if (type === "pancakes") {
      cx.fillStyle = "#ffffff";
      cx.beginPath();
      cx.ellipse(60, 64, 45, 34, 0, 0, Math.PI * 2);
      cx.fill();
      [74, 64, 54].forEach((yy) => {
        cx.fillStyle = "#e7b971";
        cx.beginPath();
        cx.ellipse(60, yy, 37, 13, 0, 0, Math.PI * 2);
        cx.fill();
        cx.fillStyle = "#c88639";
        cx.beginPath();
        cx.ellipse(60, yy - 2, 35, 10, 0, 0, Math.PI * 2);
        cx.fill();
      });
      cx.fillStyle = "#ffe985";
      roundRectPath(cx, 51, 44, 18, 10, 3);
      cx.fill();
    } else if (type === "strawberry") {
      cx.fillStyle = "#ffffff";
      cx.beginPath();
      cx.ellipse(60, 62, 36, 43, 0, 0, Math.PI * 2);
      cx.fill();
      cx.fillStyle = "#dc2e2e";
      cx.beginPath();
      cx.moveTo(60, 96);
      cx.bezierCurveTo(24, 82, 26, 38, 60, 36);
      cx.bezierCurveTo(94, 38, 96, 82, 60, 96);
      cx.fill();
      cx.fillStyle = "#f9de87";
      [[-12, 54], [0, 52], [12, 54], [-15, 68], [-4, 67], [8, 68], [-6, 80], [6, 80]].forEach(([dx, sy]) => {
        cx.beginPath();
        cx.ellipse(60 + dx, sy, 1.8, 3, 0, 0, Math.PI * 2);
        cx.fill();
      });
      cx.fillStyle = "#3f8d3e";
      for (let a = -2; a <= 2; a++) {
        cx.save();
        cx.translate(60, 36);
        cx.rotate(a * 0.45);
        cx.beginPath();
        cx.ellipse(0, -6, 6, 12, 0, 0, Math.PI * 2);
        cx.fill();
        cx.restore();
      }
    } else if (type === "cherries") {
      cx.fillStyle = "#ffffff";
      cx.beginPath();
      cx.arc(44, 76, 22, 0, Math.PI * 2);
      cx.arc(76, 78, 22, 0, Math.PI * 2);
      cx.arc(62, 42, 24, 0, Math.PI * 2);
      cx.fill();
      cx.strokeStyle = "#41833c";
      cx.lineWidth = 4;
      cx.beginPath();
      cx.moveTo(44, 72);
      cx.quadraticCurveTo(52, 38, 64, 26);
      cx.moveTo(76, 74);
      cx.quadraticCurveTo(72, 44, 64, 26);
      cx.stroke();
      cx.fillStyle = "#d52828";
      cx.beginPath();
      cx.arc(44, 76, 16, 0, Math.PI * 2);
      cx.arc(76, 78, 16, 0, Math.PI * 2);
      cx.fill();
    } else if (type === "flower-seal") {
      cx.fillStyle = "#ffffff";
      cx.beginPath();
      cx.arc(60, 60, 43, 0, Math.PI * 2);
      cx.fill();
      cx.fillStyle = "#faf3eb";
      cx.strokeStyle = "#e6d8c8";
      cx.lineWidth = 2;
      cx.beginPath();
      cx.arc(60, 60, 37, 0, Math.PI * 2);
      cx.fill();
      cx.stroke();
      cx.fillStyle = "#689864";
      cx.beginPath();
      cx.ellipse(46, 63, 10, 5, -0.4, 0, Math.PI * 2);
      cx.ellipse(74, 63, 10, 5, 0.4, 0, Math.PI * 2);
      cx.fill();
      cx.fillStyle = "#e68598";
      cx.beginPath();
      cx.arc(54, 57, 9, 0, Math.PI * 2);
      cx.arc(67, 59, 8, 0, Math.PI * 2);
      cx.arc(60, 67, 7, 0, Math.PI * 2);
      cx.fill();
    } else if (type === "stamp") {
      cx.fillStyle = "#ffffff";
      roundRectPath(cx, 22, 14, 76, 92, 4);
      cx.fill();
      cx.globalCompositeOperation = "destination-out";
      for (let x = 26; x <= 94; x += 11) {
        cx.beginPath();
        cx.arc(x, 14, 3.2, 0, Math.PI * 2);
        cx.arc(x, 106, 3.2, 0, Math.PI * 2);
        cx.fill();
      }
      for (let y = 20; y <= 100; y += 11) {
        cx.beginPath();
        cx.arc(22, y, 3.2, 0, Math.PI * 2);
        cx.arc(98, y, 3.2, 0, Math.PI * 2);
        cx.fill();
      }
      cx.globalCompositeOperation = "source-over";
      cx.fillStyle = "#edf3fb";
      cx.strokeStyle = "#486fa8";
      cx.lineWidth = 2;
      cx.fillRect(30, 22, 60, 76);
      cx.strokeRect(30, 22, 60, 76);
      cx.fillStyle = "#df5363";
      cx.beginPath();
      cx.arc(58, 39, 3.5, 0, Math.PI * 2);
      cx.arc(62, 39, 3.5, 0, Math.PI * 2);
      cx.moveTo(55, 40);
      cx.lineTo(60, 46);
      cx.lineTo(65, 40);
      cx.fill();
      cx.strokeStyle = "#365c96";
      cx.lineWidth = 2.2;
      cx.fillStyle = "#ffffff";
      cx.beginPath();
      cx.rect(40, 52, 20, 22);
      cx.rect(60, 52, 20, 22);
      cx.fill();
      cx.stroke();
      cx.fillStyle = "#365c96";
      cx.font = "bold 8px sans-serif";
      cx.textAlign = "center";
      cx.fillText("BOOK POST", 60, 90);
    } else if (type === "read-me") {
      cx.fillStyle = "#ffffff";
      roundRectPath(cx, 10, 38, 100, 44, 9);
      cx.fill();
      cx.strokeStyle = "#c83e3b";
      cx.lineWidth = 2.4;
      roundRectPath(cx, 16, 44, 88, 32, 5);
      cx.stroke();
      cx.fillStyle = "#c83e3b";
      cx.font = "bold 13px sans-serif";
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillText("• READ ME •", 60, 60.5);
    } else {
      const palettes = {
        "forget-me-not": { petal: "#6898f0", inner: "#9bc0ff", center: "#f7d44c", count: 5 },
        "plumeria": { petal: "#fcfbf7", inner: "#ffe27a", center: "#f5b82e", count: 5 },
        "hibiscus": { petal: "#ec5378", inner: "#ff9e5e", center: "#a81d40", count: 5 },
        "lily": { petal: "#d93b78", inner: "#f794b8", center: "#ffe47a", count: 6 }
      };
      const pal = palettes[type] || palettes["forget-me-not"];
      cx.fillStyle = "#ffffff";
      for (let i = 0; i < pal.count; i++) {
        cx.save();
        cx.translate(60, 60);
        cx.rotate((i * Math.PI * 2) / pal.count);
        cx.beginPath();
        cx.ellipse(0, -21, 18, 25, 0, 0, Math.PI * 2);
        cx.fill();
        cx.restore();
      }
      for (let i = 0; i < pal.count; i++) {
        cx.save();
        cx.translate(60, 60);
        cx.rotate((i * Math.PI * 2) / pal.count);
        const g = cx.createRadialGradient(0, -8, 2, 0, -22, 24);
        g.addColorStop(0, pal.inner);
        g.addColorStop(1, pal.petal);
        cx.fillStyle = g;
        cx.beginPath();
        cx.ellipse(0, -20, 14, 21, 0, 0, Math.PI * 2);
        cx.fill();
        cx.restore();
      }
      cx.fillStyle = pal.center;
      cx.beginPath();
      cx.arc(60, 60, 8, 0, Math.PI * 2);
      cx.fill();
    }

    stickerCanvasCache[type] = c;
    return c;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function roundBookPath(ctx, x, y, w, h, rLeft, rRight) {
    ctx.beginPath();
    ctx.moveTo(x + rLeft, y);
    ctx.lineTo(x + w - rRight, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rRight);
    ctx.lineTo(x + w, y + h - rRight);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rRight, y + h);
    ctx.lineTo(x + rLeft, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rLeft);
    ctx.lineTo(x, y + rLeft);
    ctx.quadraticCurveTo(x, y, x + rLeft, y);
    ctx.closePath();
  }

  // ==========================================================================
  // ZEQUENZ NOTEBOOK COVER RENDERER
  // ==========================================================================
  function drawNotebookCover(ctx, gift, x, y, w, h) {
    ctx.save();
    const rRight = Math.max(5, Math.min(13, w * 0.042));
    roundBookPath(ctx, x, y, w, h, 3, rRight);
    ctx.clip();

    const customImg = gift.customCoverImg || (!gift.plainCloth && loadedPresetImages[gift.presetId]);
    if (customImg && !gift.plainCloth) {
      ctx.fillStyle = gift.clothColor || "#ffffff";
      ctx.fillRect(x, y, w, h);
      ctx.drawImage(customImg, x, y, w, h);
      const sheen = ctx.createLinearGradient(x, y, x + w, y + h);
      sheen.addColorStop(0, "rgba(255,255,255,0.06)");
      sheen.addColorStop(0.5, "rgba(255,255,255,0)");
      sheen.addColorStop(1, "rgba(0,0,0,0.05)");
      ctx.fillStyle = sheen;
      ctx.fillRect(x, y, w, h);
      ctx.restore();
      return;
    }

    const bg = gift.clothColor || "#a81622";
    const foil = gift.foilColor || "#f7e4c6";
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);

    ctx.strokeStyle = "rgba(255,255,255,0.035)";
    ctx.lineWidth = 1;
    for (let ly = y; ly < y + h; ly += 4) {
      ctx.beginPath();
      ctx.moveTo(x, ly);
      ctx.lineTo(x + w, ly);
      ctx.stroke();
    }

    const pad = Math.max(14, w * 0.085);
    ctx.strokeStyle = foil;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + pad, y + pad, w - pad * 2, h - pad * 2);
    ctx.lineWidth = 0.8;
    ctx.strokeRect(x + pad + 4, y + pad + 4, w - (pad + 4) * 2, h - (pad + 4) * 2);

    ctx.fillStyle = foil;
    ctx.textAlign = "center";
    const titleFontSize = Math.max(12, Math.round(w * 0.076));
    ctx.font = `500 ${titleFontSize}px "Newsreader", Georgia, "Noto Serif Thai", serif`;
    const lines = wrapLines(ctx, (gift.title || "ZEQUENZ").toUpperCase(), w * 0.62);
    lines.slice(0, 3).forEach((ln, idx) => {
      ctx.fillText(ln, x + w * 0.51, y + h * 0.36 + idx * (titleFontSize * 1.24));
    });

    if (gift.author) {
      ctx.font = `italic ${Math.max(9, Math.round(w * 0.042))}px "Newsreader", Georgia, serif`;
      ctx.globalAlpha = 0.82;
      ctx.fillText(gift.author.slice(0, 34), x + w * 0.51, y + h * 0.83);
      ctx.globalAlpha = 1;
    }

    const spineW = Math.max(8, w * 0.048);
    const sg = ctx.createLinearGradient(x, y, x + spineW * 1.7, y);
    sg.addColorStop(0, "rgba(255,255,255,0.22)");
    sg.addColorStop(0.45, "rgba(0,0,0,0.22)");
    sg.addColorStop(0.65, "rgba(255,255,255,0.12)");
    sg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = sg;
    ctx.fillRect(x, y, spineW * 1.7, h);

    ctx.restore();
  }

  function wrapLines(ctx, text, maxW) {
    const words = text.split(/\s+/);
    const lines = [];
    let cur = "";
    words.forEach((w) => {
      const test = cur ? cur + " " + w : w;
      if (ctx.measureText(test).width > maxW && cur) {
        lines.push(cur);
        cur = w;
      } else {
        cur = test;
      }
    });
    if (cur) lines.push(cur);
    return lines;
  }

  // ==========================================================================
  // RIBBON & INTERACTIVE BOW RENDERING
  // ==========================================================================
  function getRibbonSpec(ribbonId) {
    return CFG.ribbons.find((r) => r.id === ribbonId) || CFG.ribbons[0];
  }

  function drawRibbonStrip(ctx, spec, x, y, len, thickness, horizontal) {
    ctx.save();
    if (!horizontal) {
      ctx.translate(x, y);
      ctx.rotate(Math.PI / 2);
      x = 0;
      y = -thickness / 2;
    } else {
      y = y - thickness / 2;
    }

    ctx.fillStyle = "rgba(17, 17, 20, 0.16)";
    ctx.fillRect(x, y + 2.5, len, thickness);

    if (spec.type === "twine-stripe" || spec.type === "twine-jute") {
      const cordH = Math.max(5, thickness * 0.36);
      const cy = y + (thickness - cordH) / 2;
      ctx.fillStyle = spec.light;
      ctx.fillRect(x, cy, len, cordH);
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, cy, len, cordH);
      ctx.clip();
      ctx.fillStyle = spec.color;
      for (let sx = x - 20; sx < x + len + 20; sx += 12) {
        ctx.beginPath();
        ctx.moveTo(sx, cy);
        ctx.lineTo(sx + 6, cy);
        ctx.lineTo(sx + 12, cy + cordH);
        ctx.lineTo(sx + 6, cy + cordH);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    } else if (spec.type === "gingham") {
      ctx.fillStyle = spec.light;
      ctx.fillRect(x, y, len, thickness);
      ctx.fillStyle = spec.color;
      ctx.globalAlpha = 0.55;
      for (let gx = x; gx < x + len; gx += 12) {
        const sx = Math.max(gx, x);
        const ex = Math.min(gx + 6, x + len);
        if (ex > sx) ctx.fillRect(sx, y, ex - sx, thickness);
      }
      ctx.fillRect(x, y + thickness * 0.28, len, thickness * 0.44);
      ctx.globalAlpha = 1;
    } else {
      const g = ctx.createLinearGradient(0, y, 0, y + thickness);
      g.addColorStop(0, spec.dark);
      g.addColorStop(0.18, spec.edge);
      g.addColorStop(0.5, spec.color);
      g.addColorStop(0.82, spec.edge);
      g.addColorStop(1, spec.dark);
      ctx.fillStyle = g;
      ctx.fillRect(x, y, len, thickness);
    }

    ctx.restore();
  }

  function drawBowAndTag(ctx, gift, spec, cx, cy, scale = 1, pullInfo = null) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const isTwine = spec.type.startsWith("twine");
    const strokeW = isTwine ? 5.5 : 15;
    const pullP = pullInfo && pullInfo.active ? pullInfo.progress : 0;
    const pullDx = pullInfo && pullInfo.active ? pullInfo.dx / scale : 0;
    const pullDy = pullInfo && pullInfo.active ? pullInfo.dy / scale : 0;

    // Hanging Kraft Gift Tag (swings slightly when ribbon is pulled!)
    ctx.save();
    const tagSwing = pullP * 0.22;
    ctx.rotate(tagSwing);
    ctx.strokeStyle = "#cbb38c";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(2, 2);
    ctx.quadraticCurveTo(28, 22, 46, 36);
    ctx.stroke();

    ctx.translate(46, 36);
    ctx.rotate(-0.12);
    ctx.shadowColor = "rgba(20, 16, 10, 0.22)";
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 3;

    ctx.fillStyle = "#f4ebd9";
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(68, -18);
    ctx.lineTo(72, 18);
    ctx.lineTo(4, 22);
    ctx.lineTo(-8, 4);
    ctx.closePath();
    ctx.fill();

    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(130, 105, 75, 0.28)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "#b5956b";
    ctx.beginPath();
    ctx.arc(0, 3, 3.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0, 3, 1.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#2b2623";
    ctx.textAlign = "left";
    const toStr = (gift.to || "").trim();
    const fromStr = (gift.from || "").trim();
    if (!toStr && !fromStr) {
      ctx.font = `500 18px "Caveat", "Mali", cursive`;
      ctx.fillText("for you", 10, 7);
    } else {
      ctx.font = `500 15px "Caveat", "Mali", cursive`;
      ctx.fillText(`for ${toStr || "you"}`, 9, 0);
      if (fromStr) {
        ctx.font = `500 13px "Caveat", "Mali", cursive`;
        ctx.fillStyle = "rgba(43, 38, 35, 0.72)";
        ctx.fillText(`from ${fromStr}`, 9, 13);
      }
    }
    ctx.restore();

    // Ribbon Tails — right tail stretches directly toward live mouse cursor as you pull!
    ctx.save();
    ctx.shadowColor = "rgba(17, 17, 20, 0.22)";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 3;

    const tails = [
      { cpx: -26 - pullP * 10, cpy: 36 + pullP * 18, ex: -44 - pullP * 16, ey: 78 + pullP * 28 },
      {
        cpx: 18 + pullDx * 0.42,
        cpy: 38 + pullDy * 0.42,
        ex: 26 + pullDx * 0.88,
        ey: 82 + pullDy * 0.88
      }
    ];

    tails.forEach((tail) => {
      ctx.strokeStyle = spec.color;
      ctx.lineWidth = strokeW * 0.85;
      ctx.lineCap = isTwine ? "round" : "butt";
      ctx.beginPath();
      ctx.moveTo(0, 2);
      ctx.quadraticCurveTo(tail.cpx, tail.cpy, tail.ex, tail.ey);
      ctx.stroke();
      if (spec.type === "twine-stripe") {
        ctx.strokeStyle = spec.light;
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    });

    // Bow Loops shrink physically as ribbon tails are pulled!
    const loopScale = Math.max(0.14, 1 - pullP * 0.85);
    [
      { dir: -1, rot: -0.22 },
      { dir: 1, rot: 0.18 }
    ].forEach(({ dir, rot }) => {
      ctx.save();
      ctx.rotate(rot);
      ctx.scale(loopScale, loopScale);
      ctx.strokeStyle = spec.color;
      ctx.lineWidth = (strokeW * 0.9) / Math.max(0.45, loopScale);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(dir * 48, -36, dir * 64, 24, 0, 4);
      ctx.stroke();

      if (!isTwine) {
        ctx.strokeStyle = spec.edge || "rgba(255,255,255,0.35)";
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (spec.type === "twine-stripe") {
        ctx.strokeStyle = spec.light;
        ctx.lineWidth = (strokeW * 0.85) / Math.max(0.45, loopScale);
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    });

    ctx.fillStyle = spec.dark || spec.color;
    const knotScale = 1 - pullP * 0.3;
    roundRectPath(
      ctx,
      -strokeW * 0.52 * knotScale,
      -strokeW * 0.48 * knotScale,
      strokeW * 1.04 * knotScale,
      strokeW * 0.96 * knotScale,
      4
    );
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  // ==========================================================================
  // MAIN STAGE CANVAS RENDERING ENGINE
  // ==========================================================================
  const canvas = document.getElementById("giftCanvas");
  const ctx = canvas.getContext("2d");
  let rafPending = false;
  let lastGiftRect = { x: 150, y: 80, w: 320, h: 440 };
  let stackHitBoxes = [];

  function requestRender() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      renderStage();
    });
  }

  function resizeCanvas() {
    const scene = document.getElementById("stageScene");
    const rect = scene.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.max(300, Math.min(760, rect.width));
    const ch = Math.max(280, Math.min(640, rect.height));
    canvas.style.width = cw + "px";
    canvas.style.height = ch + "px";
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderStage();
  }

  function getActiveGift() {
    if (appMode === "recipient") {
      const idx = recipientState.currentPick !== null ? recipientState.currentPick : 0;
      return gifts[idx] || gifts[0];
    }
    return gifts[activeIndex] || gifts[0];
  }

  function renderStage() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = canvas.width / dpr;
    const H = canvas.height / dpr;
    ctx.clearRect(0, 0, W, H);

    if (appMode === "recipient" && recipientState.openedIndices.length > 0) {
      const inStackView = recipientState.currentPick === null;
      drawShelvedSpines(ctx, W, H, inStackView);
    }

    const showStack =
      (appMode === "builder" && stackView && gifts.length > 1) ||
      (appMode === "recipient" && recipientState.currentPick === null && getUnopenedRecipientIndices().length > 0 && gifts.length > 1);

    if (showStack) {
      const indices = appMode === "recipient"
        ? getUnopenedRecipientIndices()
        : gifts.map((_, i) => i);
      drawIsometricStack(ctx, W, H, indices);
      return;
    }

    if (appMode === "recipient" && recipientState.currentPick === null && getUnopenedRecipientIndices().length === 0) {
      return;
    }

    const gift = getActiveGift();
    const aspect = Math.max(0.58, Math.min(0.9, gift.aspect || 0.70));
    const maxH = H * 0.76;
    const maxW = W * 0.64;
    let gh = Math.min(maxH, 415);
    let gw = gh * aspect;
    if (gw > maxW) {
      gw = maxW;
      gh = gw / aspect;
    }

    const gx = (W - gw) / 2;
    const gy = (H - gh) / 2 + (appMode === "recipient" && recipientState.openedIndices.length > 0 ? 22 : 0);
    lastGiftRect = { x: gx, y: gy, w: gw, h: gh };

    // 1. Detached Torn Paper Scraps on Desk (underneath/around the notebook)
    if (unwrapState.scraps.length > 0) {
      drawDeskScraps(ctx, gift, gx, gy, gw, gh);
    }

    // 2. Book / Package Drop Shadow
    ctx.save();
    ctx.shadowColor = "rgba(17, 17, 20, 0.24)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = "#ffffff";
    const rRight = Math.max(5, Math.min(13, gw * 0.042));
    roundBookPath(ctx, gx, gy, gw, gh, 3, rRight);
    ctx.fill();
    ctx.restore();

    // 3. Always render ZEQUENZ Notebook Cover underneath once untied/tearing/revealed!
    if (unwrapState.stage !== "wrapped" || gift.tie === "none") {
      drawNotebookCover(ctx, gift, gx, gy, gw, gh);
    }

    // 4. Wrapping Paper Polygons + Live Peel/Yank Flap
    if (unwrapState.stage !== "revealed") {
      drawInteractiveWrappingPaper(ctx, gift, gx, gy, gw, gh);
    }

    // 5. Ribbon & Tag (wrapped, live pulling, sliding off, or resting untied on desk)
    if (gift.tie !== "none") {
      const spec = getRibbonSpec(gift.ribbonId);
      if (unwrapState.stage === "wrapped") {
        drawWrappedRibbon(ctx, gift, spec, gx, gy, gw, gh);
      } else {
        drawDiscardedRibbonOnDesk(ctx, gift, spec, gx + gw + 28, gy + gh * 0.62);
      }
    }
  }

  /**
   * Renders all remaining paper polygons on the gift PLUS the live folded/yanked piece
   * following the user's cursor in real time!
   */
  function drawInteractiveWrappingPaper(ctx, gift, gx, gy, gw, gh) {
    const tile = getPaperTile(gift.paperId, gift.customPaperImg);
    const pattern = ctx.createPattern(tile, "repeat");
    const active = unwrapState.activeTear;

    // 1. Draw stationary remaining polygons clipped to notebook silhouette
    ctx.save();
    const rRight = Math.max(5, Math.min(13, gw * 0.042));
    roundBookPath(ctx, gx, gy, gw, gh, 3, rRight);
    ctx.clip();

    unwrapState.paperPolys.forEach((normPoly, idx) => {
      if (active && active.polyIdx === idx) {
        if (active.keptPx && active.keptPx.length >= 3) {
          drawAttachedPaperPoly(ctx, pattern, gift, active.keptPx, gx, gy, gw, gh, active.tornStickerSet);
        }
      } else {
        const pxPoly = toPixelPoly(normPoly, gw, gh);
        drawAttachedPaperPoly(ctx, pattern, gift, pxPoly, gx, gy, gw, gh, null);
      }
    });
    ctx.restore();

    // 2. Draw Live Peeled or Yanked Flap ABOVE book clip so it can extend outside book bounds!
    if (active && active.tornPx && active.tornPx.length >= 3) {
      if (active.style === "peel") {
        drawReflectedPeelFlap(ctx, pattern, active, gx, gy, gw, gh);
      } else {
        drawYankedPaperChunk(ctx, pattern, gift, active, gx, gy, gw, gh);
      }
    }
  }

  function drawAttachedPaperPoly(ctx, pattern, gift, polyPx, gx, gy, gw, gh, excludeStickerSet) {
    const hasTorn = polyPx.some((v) => v.torn);

    ctx.save();
    ctx.translate(gx, gy);

    // Subtle lift shadow cast by torn wrapping paper onto the exposed ZEQUENZ cover
    if (hasTorn) {
      ctx.save();
      ctx.shadowColor = "rgba(18, 14, 10, 0.24)";
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 2;
      ctx.fillStyle = "#f7f3ea";
      traceJaggedPolyPath(ctx, polyPx, 4.4, 0);
      ctx.fill();
      ctx.restore();
    }

    // Clip to printed top paper layer
    traceJaggedPolyPath(ctx, polyPx, 0, 1.8);
    ctx.clip();

    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, gw, gh);

    // Faint ribbon crease indentation after untying
    if (unwrapState.stage !== "wrapped" && gift.tie !== "none") {
      ctx.fillStyle = "rgba(0, 0, 0, 0.045)";
      ctx.fillRect(gw * 0.36 - 7, 0, 14, gh);
      if (gift.tie === "cross") {
        ctx.fillRect(0, gh * 0.43 - 7, gw, 14);
      }
    }

    // Corner wrapping creases
    ctx.strokeStyle = "rgba(255, 255, 255, 0.30)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(26, 26);
    ctx.moveTo(gw, 0); ctx.lineTo(gw - 26, 26);
    ctx.moveTo(0, gh); ctx.lineTo(26, gh - 26);
    ctx.moveTo(gw, gh); ctx.lineTo(gw - 26, gh - 26);
    ctx.stroke();

    const shade = ctx.createLinearGradient(0, 0, gw, gh);
    shade.addColorStop(0, "rgba(255, 255, 255, 0.15)");
    shade.addColorStop(0.5, "rgba(255, 255, 255, 0)");
    shade.addColorStop(1, "rgba(15, 12, 8, 0.12)");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, gw, gh);

    ctx.strokeStyle = "rgba(20, 16, 12, 0.11)";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, gw - 2, gh - 2);

    // Stickers still attached to this polygon
    gift.stickers.forEach((st, sIdx) => {
      if (unwrapState.takenStickerIndices.includes(sIdx)) return;
      if (excludeStickerSet && excludeStickerSet.has(sIdx)) return;
      const sx = st.x * gw;
      const sy = st.y * gh;
      if (!pointInPoly(sx, sy, polyPx) && distToPoly(sx, sy, polyPx) > 10) return;

      const sc = getStickerCanvas(st.type);
      const size = Math.max(46, gw * 0.19);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate((st.rot * Math.PI) / 180);
      ctx.shadowColor = "rgba(30, 20, 10, 0.24)";
      ctx.shadowBlur = 3;
      ctx.shadowOffsetY = 1.5;
      ctx.drawImage(sc, -size / 2, -size / 2, size, size);
      ctx.restore();
    });

    ctx.restore();
  }

  /**
   * Draws the live origami reflected flap (cream backside + cylindrical curl shadow + torn fibers)
   */
  function drawReflectedPeelFlap(ctx, pattern, active, gx, gy, gw, gh) {
    const { tornPx, mx, my, ux, uy } = active;
    const reflected = tornPx.map((v) => {
      const rp = reflectPointAcrossLine(v.x, v.y, mx, my, ux, uy);
      return { x: rp.x, y: rp.y, torn: v.torn, seed: v.seed };
    });

    ctx.save();
    ctx.translate(gx, gy);

    // Realistic elevated curl shadow cast onto remaining wrapping paper & book
    ctx.save();
    ctx.shadowColor = "rgba(15, 12, 8, 0.30)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = ux * 6;
    ctx.shadowOffsetY = uy * 6 + 5;
    ctx.fillStyle = "#f7f3ea";
    traceJaggedPolyPath(ctx, reflected, 3.8, 0.7);
    ctx.fill();
    ctx.restore();

    // Inner Cream Paper Backing + 3D Cylindrical Curl Lighting
    ctx.save();
    traceJaggedPolyPath(ctx, reflected, 0, 2.2);
    ctx.clip();

    ctx.fillStyle = "#f3ede0";
    ctx.fillRect(-gw, -gh, gw * 3, gh * 3);

    // Subtle 8% print bleed-through on inner side of gift paper
    ctx.globalAlpha = 0.08;
    ctx.fillStyle = pattern;
    ctx.fillRect(-gw, -gh, gw * 3, gh * 3);
    ctx.globalAlpha = 1;

    // Cylindrical paper roll highlight & crease shading perpendicular to fold line
    const gradSpan = 130;
    const cg = ctx.createLinearGradient(
      mx,
      my,
      mx + ux * gradSpan,
      my + uy * gradSpan
    );
    cg.addColorStop(0, "rgba(65, 52, 36, 0.22)");
    cg.addColorStop(0.16, "rgba(255, 253, 248, 0.65)");
    cg.addColorStop(0.48, "rgba(245, 238, 224, 0.05)");
    cg.addColorStop(1, "rgba(50, 40, 28, 0.14)");
    ctx.fillStyle = cg;
    ctx.fillRect(-gw, -gh, gw * 3, gh * 3);

    ctx.restore();
    ctx.restore();
  }

  /**
   * Draws a pinched & yanked paper chunk translating & tilting directly with the mouse cursor
   */
  function drawYankedPaperChunk(ctx, pattern, gift, active, gx, gy, gw, gh) {
    const { tornPx, dx, dy, rot, pivotX, pivotY, tornStickerSet } = active;

    ctx.save();
    ctx.translate(gx + pivotX + dx, gy + pivotY + dy);
    ctx.rotate(rot);
    ctx.translate(-pivotX, -pivotY);

    // Lifted hand shadow
    ctx.save();
    ctx.shadowColor = "rgba(17, 15, 12, 0.28)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 9;
    ctx.fillStyle = "#f7f3ea";
    traceJaggedPolyPath(ctx, tornPx, 4.4, 0.4);
    ctx.fill();
    ctx.restore();

    ctx.save();
    traceJaggedPolyPath(ctx, tornPx, 0, 1.9);
    ctx.clip();
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, gw, gh);

    // Stickers riding along on the yanked scrap!
    if (tornStickerSet) {
      tornStickerSet.forEach((sIdx) => {
        const st = gift.stickers[sIdx];
        if (!st) return;
        const sc = getStickerCanvas(st.type);
        const size = Math.max(46, gw * 0.19);
        ctx.save();
        ctx.translate(st.x * gw, st.y * gh);
        ctx.rotate((st.rot * Math.PI) / 180);
        ctx.drawImage(sc, -size / 2, -size / 2, size, size);
        ctx.restore();
      });
    }

    ctx.restore();
    ctx.restore();
  }

  function drawWrappedRibbon(ctx, gift, spec, gx, gy, gw, gh) {
    ctx.save();
    const slide = unwrapState.untieSlideAnim;
    if (slide > 0) {
      ctx.translate(slide * 155, slide * 95);
      ctx.rotate(slide * 0.32);
      ctx.globalAlpha = Math.max(0, 1 - slide * 0.88);
    }

    const vx = gx + gw * 0.36;
    const hy = gy + gh * 0.43;
    const thick = spec.type.startsWith("twine") ? 12 : 16;

    drawRibbonStrip(ctx, spec, vx, gy, gh, thick, false);
    if (gift.tie === "cross") {
      drawRibbonStrip(ctx, spec, gx, hy, gw, thick, true);
      drawBowAndTag(ctx, gift, spec, vx, hy, Math.min(1.05, gw / 285), unwrapState.ribbonPull);
    } else if (gift.tie === "band") {
      drawBowAndTag(ctx, gift, spec, vx, hy, Math.min(0.95, gw / 305), unwrapState.ribbonPull);
    }

    ctx.restore();
  }

  function drawDiscardedRibbonOnDesk(ctx, gift, spec, rx, ry) {
    ctx.save();
    ctx.translate(rx, ry);
    ctx.rotate(0.58);
    const isTwine = spec.type.startsWith("twine");
    ctx.strokeStyle = spec.color;
    ctx.lineWidth = isTwine ? 4.5 : 10;
    ctx.lineCap = "round";
    ctx.shadowColor = "rgba(17, 17, 20, 0.18)";
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 2;
    ctx.beginPath();
    ctx.moveTo(-24, -68);
    ctx.bezierCurveTo(-4, -18, 8, 32, 22, 92);
    ctx.stroke();
    if (spec.type === "twine-stripe") {
      ctx.strokeStyle = spec.light;
      ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.translate(-4, -12);
    ctx.rotate(-0.68);
    ctx.fillStyle = "#f4ebd9";
    roundRectPath(ctx, 0, -11, 52, 24, 3);
    ctx.fill();
    ctx.fillStyle = "#2b2623";
    ctx.font = `500 12px "Caveat", "Mali", cursive`;
    ctx.fillText(`for ${(gift.to || "you").slice(0, 10)}`, 7, 4);
    ctx.restore();
  }

  function drawDeskScraps(ctx, gift, gx, gy, gw, gh) {
    const tile = getPaperTile(gift.paperId, gift.customPaperImg);
    const pattern = ctx.createPattern(tile, "repeat");

    unwrapState.scraps.forEach((sc) => {
      const polyPx = toPixelPoly(sc.normPoly, gw * sc.scale, gh * sc.scale);
      if (polyPx.length < 3) return;
      const cent = computePolyCentroid(polyPx);

      ctx.save();
      ctx.translate(gx + sc.deskX * gw, gy + sc.deskY * gh);
      ctx.rotate(sc.rot);
      ctx.translate(-cent.x, -cent.y);

      ctx.save();
      ctx.shadowColor = "rgba(17, 17, 20, 0.15)";
      ctx.shadowBlur = 11;
      ctx.shadowOffsetY = 4;
      ctx.fillStyle = "#f6f2e8";
      traceJaggedPolyPath(ctx, polyPx, 3.6, 0.3);
      ctx.fill();
      ctx.restore();

      ctx.save();
      traceJaggedPolyPath(ctx, polyPx, 0, 1.5);
      ctx.clip();
      if (sc.backside) {
        ctx.fillStyle = "#f1ebe0";
        ctx.fillRect(0, 0, gw, gh);
        ctx.globalAlpha = 0.08;
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, gw, gh);
        ctx.globalAlpha = 1;
      } else {
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, gw, gh);
        if (sc.stickers && sc.stickers.length > 0) {
          sc.stickers.forEach((st) => {
            const sCanvas = getStickerCanvas(st.type);
            const size = Math.max(38, gw * 0.16);
            ctx.save();
            ctx.translate(st.x * gw * sc.scale, st.y * gh * sc.scale);
            ctx.rotate((st.rot * Math.PI) / 180);
            ctx.drawImage(sCanvas, -size / 2, -size / 2, size, size);
            ctx.restore();
          });
        }
      }
      ctx.restore();
      ctx.restore();
    });
  }

  // ==========================================================================
  // 3D ISOMETRIC STACK & BACKGROUND SHELVED SPINES
  // ==========================================================================
  function drawIsometricStack(ctx, W, H, indices) {
    stackHitBoxes = [];
    const count = indices.length;
    const baseY = H * 0.62 + Math.min(40, count * 12);
    const centerX = W * 0.5;
    const boxThickness = 36;

    ctx.save();
    const sg = ctx.createRadialGradient(centerX, baseY + 14, 20, centerX, baseY + 14, 210);
    sg.addColorStop(0, "rgba(17, 17, 20, 0.22)");
    sg.addColorStop(1, "rgba(17, 17, 20, 0)");
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.ellipse(centerX, baseY + 14, 210, 48, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    for (let s = count - 1; s >= 0; s--) {
      const giftIdx = indices[s];
      const g = gifts[giftIdx];
      const stackLevel = count - 1 - s;
      const yOff = baseY - stackLevel * (boxThickness + 3);
      const yawShift = (s % 2 === 0 ? -1 : 1) * (s === 0 ? 6 : 12);
      const scale = Math.max(0.78, 1 - s * 0.05);

      const hw = 136 * scale;
      const hd = 64 * scale;
      const cx = centerX + yawShift;

      const pTop = { x: cx - 18 * scale, y: yOff - hd };
      const pRight = { x: cx + hw, y: yOff - 10 * scale };
      const pBottom = { x: cx + 18 * scale, y: yOff + hd };
      const pLeft = { x: cx - hw, y: yOff + 10 * scale };

      const tile = getPaperTile(g.paperId, g.customPaperImg);
      const pat = ctx.createPattern(tile, "repeat");

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pLeft.x, pLeft.y);
      ctx.lineTo(pBottom.x, pBottom.y);
      ctx.lineTo(pBottom.x, pBottom.y + boxThickness);
      ctx.lineTo(pLeft.x, pLeft.y + boxThickness);
      ctx.closePath();
      ctx.fillStyle = pat;
      ctx.fill();
      ctx.fillStyle = "rgba(15, 14, 12, 0.14)";
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pBottom.x, pBottom.y);
      ctx.lineTo(pRight.x, pRight.y);
      ctx.lineTo(pRight.x, pRight.y + boxThickness);
      ctx.lineTo(pBottom.x, pBottom.y + boxThickness);
      ctx.closePath();
      ctx.fillStyle = pat;
      ctx.fill();
      ctx.fillStyle = "rgba(15, 14, 12, 0.30)";
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pTop.x, pTop.y);
      ctx.lineTo(pRight.x, pRight.y);
      ctx.lineTo(pBottom.x, pBottom.y);
      ctx.lineTo(pLeft.x, pLeft.y);
      ctx.closePath();
      ctx.fillStyle = pat;
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.35)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      if (g.tie !== "none") {
        const spec = getRibbonSpec(g.ribbonId);
        const midL = lerpPt(pTop, pLeft, 0.52);
        const midR = lerpPt(pRight, pBottom, 0.52);
        const midT = lerpPt(pTop, pRight, 0.44);
        const midB = lerpPt(pLeft, pBottom, 0.44);

        ctx.strokeStyle = spec.color;
        ctx.lineWidth = spec.type.startsWith("twine") ? 4 : 9;
        ctx.beginPath();
        ctx.moveTo(midT.x, midT.y);
        ctx.lineTo(midB.x, midB.y);
        ctx.lineTo(midB.x, midB.y + boxThickness);
        if (g.tie === "cross") {
          ctx.moveTo(midL.x, midL.y);
          ctx.lineTo(midR.x, midR.y);
          ctx.lineTo(midR.x, midR.y + boxThickness);
        }
        ctx.stroke();

        const knot = lerpPt(midT, midB, 0.52);
        drawBowAndTag(ctx, g, spec, knot.x, knot.y, 0.52 * scale);
      }
      ctx.restore();

      stackHitBoxes.push({
        giftIdx,
        minX: pLeft.x,
        maxX: pRight.x,
        minY: pTop.y,
        maxY: pBottom.y + boxThickness
      });
    }
  }

  function drawShelvedSpines(ctx, W, H, inStackView) {
    const count = recipientState.openedIndices.length;
    const spineW = 30;
    const spineH = 148;
    const gap = 5;
    const totalW = count * spineW + (count - 1) * gap;
    const allDone = getUnopenedRecipientIndices().length === 0 && recipientState.currentPick === null;
    const startX = allDone ? (W - totalW) / 2 : (inStackView ? (W - totalW) / 2 : W * 0.22 - totalW / 2);
    const topY = allDone ? (H - spineH) / 2 : 34;

    ctx.save();
    const sg = ctx.createRadialGradient(startX + totalW / 2, topY + spineH + 3, 6, startX + totalW / 2, topY + spineH + 3, totalW * 0.9 + 28);
    sg.addColorStop(0, "rgba(17, 17, 20, 0.34)");
    sg.addColorStop(1, "rgba(17, 17, 20, 0)");
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.ellipse(startX + totalW / 2, topY + spineH + 3, totalW * 0.8 + 26, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    recipientState.openedIndices.forEach((idx, i) => {
      const g = gifts[idx];
      if (!g) return;
      const sx = startX + i * (spineW + gap);
      ctx.save();
      roundRectPath(ctx, sx, topY, spineW, spineH, 3);
      ctx.fillStyle = g.spineColor || g.clothColor || "#a81622";
      ctx.fill();

      const lg = ctx.createLinearGradient(sx, topY, sx + spineW, topY);
      lg.addColorStop(0, "rgba(0,0,0,0.22)");
      lg.addColorStop(0.3, "rgba(255,255,255,0.18)");
      lg.addColorStop(0.75, "rgba(0,0,0,0.05)");
      lg.addColorStop(1, "rgba(0,0,0,0.28)");
      ctx.fillStyle = lg;
      ctx.fill();

      ctx.fillStyle = "#f9f4e8";
      roundRectPath(ctx, sx + 4, topY + 20, spineW - 8, spineH * 0.56, 2);
      ctx.fill();

      ctx.translate(sx + spineW / 2, topY + 20 + (spineH * 0.56) / 2);
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = "#22252e";
      ctx.font = `600 9.5px "Caveat", "Mali", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText((g.title || "ZEQUENZ").replace(/^ZEQUENZ\s+/i, "").slice(0, 18), 0, 0);
      ctx.restore();
    });
  }

  function lerpPt(a, b, t) {
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
  }

  // ==========================================================================
  // UNWRAPPING PHYSICS TRANSITIONS & POLYGON TEAR COMMIT
  // ==========================================================================
  function resetUnwrapState() {
    builderTryOpenMode = false;
    unwrapState = {
      stage: "wrapped",
      ribbonPull: { active: false, dx: 0, dy: 0, progress: 0 },
      untieSlideAnim: 0,
      paperPolys: [makeFullSheetPoly()],
      takenStickerIndices: [],
      activeTear: null,
      scraps: []
    };
  }

  function completeRibbonUntie() {
    const gift = getActiveGift();
    unwrapState.ribbonPull = { active: false, dx: 0, dy: 0, progress: 0 };
    if (gift.tie === "none") {
      unwrapState.stage = "untied";
      syncUnderStageUI();
      requestRender();
      return;
    }
    if (unwrapState.stage !== "wrapped") return;
    audio.playRibbonSlide();

    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / 300);
      unwrapState.untieSlideAnim = 1 - Math.pow(1 - t, 3);
      renderStage();
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        unwrapState.stage = "untied";
        unwrapState.untieSlideAnim = 0;
        syncUnderStageUI();
        renderStage();
      }
    }
    requestAnimationFrame(step);
  }

  /**
   * Computes live kept & torn polygons for current cursor drag (p0 -> p1 in local [0..gw, 0..gh])
   */
  function updateLiveTearGeometry(tear, lx1, ly1) {
    const { gw, gh } = { gw: lastGiftRect.w, gh: lastGiftRect.h };
    const dx = lx1 - tear.lx0;
    const dy = ly1 - tear.ly0;
    const dist = Math.hypot(dx, dy);
    if (dist < 5) return false;

    const ux = dx / dist;
    const uy = dy / dist;
    const basePx = tear.basePx;

    // Lock peel vs yank style once drag exceeds 8px
    if (!tear.styleLocked && dist >= 8) {
      const cent = computePolyCentroid(basePx);
      const radialDot = (tear.lx0 - cent.x) * ux + (tear.ly0 - cent.y) * uy;
      tear.style = radialDot > Math.max(gw, gh) * 0.14 ? "yank" : "peel";
      tear.styleLocked = true;
    }

    let minProj = Infinity;
    let maxProj = -Infinity;
    basePx.forEach((v) => {
      const p = v.x * ux + v.y * uy;
      if (p < minProj) minProj = p;
      if (p > maxProj) maxProj = p;
    });

    let keptPx, tornPx, cutS;

    if (tear.style === "peel") {
      // Origami Fold-Back Peel: crease advances from trailing edge minProj toward cursor
      const p1Proj = lx1 * ux + ly1 * uy;
      const rawAdvance = (p1Proj - minProj) * 0.76;
      const targetS = Math.min(maxProj + 6, Math.max(minProj + 6, minProj + rawAdvance));
      // Ratchet tear forward slightly so already-torn fibers don't magically heal backward
      tear.maxAdvance = Math.max(tear.maxAdvance || 0, targetS - minProj);
      cutS = minProj + Math.max(targetS - minProj, tear.maxAdvance * 0.85);

      const mx = ux * cutS;
      const my = uy * cutS;
      keptPx = clipPolygonHalfPlane(basePx, mx, my, ux, uy, tear.seed);
      tornPx = clipPolygonHalfPlane(basePx, mx, my, -ux, -uy, tear.seed);

      tear.mx = mx;
      tear.my = my;
      tear.ux = ux;
      tear.uy = uy;
    } else {
      // Pinch & Yank Outward: jagged tear opens behind pinch point & chunk moves with cursor
      const p0Proj = tear.lx0 * ux + tear.ly0 * uy;
      cutS = Math.max(minProj - 6, Math.min(maxProj - 14, p0Proj - 18 - Math.min(60, dist * 0.28)));
      const mx = ux * cutS;
      const my = uy * cutS;
      keptPx = clipPolygonHalfPlane(basePx, mx, my, -ux, -uy, tear.seed);
      tornPx = clipPolygonHalfPlane(basePx, mx, my, ux, uy, tear.seed);

      const cent = computePolyCentroid(basePx);
      const cross = (tear.lx0 - cent.x) * uy - (tear.ly0 - cent.y) * ux;
      tear.dx = dx;
      tear.dy = dy;
      tear.pivotX = tear.lx0;
      tear.pivotY = tear.ly0;
      tear.rot = Math.max(-0.38, Math.min(0.38, cross * 0.000018 * dist));
    }

    tear.keptPx = keptPx;
    tear.tornPx = tornPx;
    tear.pullDist = dist;
    tear.releaseSideX = ux;
    tear.releaseSideY = uy;

    // Identify stickers carried on the torn portion
    const gift = getActiveGift();
    const carried = new Set();
    if (tornPx.length >= 3) {
      gift.stickers.forEach((st, sIdx) => {
        if (unwrapState.takenStickerIndices.includes(sIdx)) return;
        if (pointInPoly(st.x * gw, st.y * gh, tornPx)) {
          carried.add(sIdx);
        }
      });
    }
    tear.tornStickerSet = carried;
    return true;
  }

  /**
   * Commits the live tear when mouse is released (or pulled completely across the gift)
   */
  function commitActiveTear() {
    const tear = unwrapState.activeTear;
    unwrapState.activeTear = null;
    if (!tear || !tear.tornPx || tear.tornPx.length < 3) return;

    const { w: gw, h: gh } = lastGiftRect;
    const tornNorm = toNormPoly(tear.tornPx, gw, gh);
    const tornArea = computePolyArea(tornNorm);

    // Ignore accidental tiny clicks (< 1.8% of book area)
    if (tornArea < 0.018 && tear.pullDist < 22) {
      return;
    }

    audio.playPaperTear();
    const gift = getActiveGift();

    // Collect stickers attached to this torn piece
    const scrapStickers = [];
    if (tear.tornStickerSet) {
      tear.tornStickerSet.forEach((sIdx) => {
        if (!unwrapState.takenStickerIndices.includes(sIdx)) {
          unwrapState.takenStickerIndices.push(sIdx);
          scrapStickers.push(gift.stickers[sIdx]);
        }
      });
    }

    // Place detached scrap organically on the desk around the notebook perimeter
    const scrapIdx = unwrapState.scraps.length;
    const sideAngle = Math.atan2(tear.releaseSideY || 0.3, tear.releaseSideX || -0.8);
    const sideX = Math.cos(sideAngle) >= 0 ? 1.24 + (scrapIdx % 2) * 0.08 : -0.26 - (scrapIdx % 2) * 0.08;
    const sideY = Math.max(-0.08, Math.min(0.92, 0.25 + Math.sin(sideAngle) * 0.35 + ((scrapIdx * 0.23) % 0.4) - 0.15));

    if (unwrapState.scraps.length < 6) {
      unwrapState.scraps.push({
        normPoly: tornNorm,
        deskX: sideX,
        deskY: sideY,
        rot: ((scrapIdx % 2 === 0 ? -1 : 1) * 0.18) + (Math.random() - 0.5) * 0.22,
        scale: 0.78,
        backside: tear.style === "peel" && scrapIdx % 3 === 1,
        stickers: scrapStickers
      });
    }

    // Update remaining paper polygons on the gift
    const keptNorm = tear.keptPx && tear.keptPx.length >= 3 ? toNormPoly(tear.keptPx, gw, gh) : [];
    const keptArea = computePolyArea(keptNorm);
    if (keptArea >= 0.025) {
      unwrapState.paperPolys.splice(tear.polyIdx, 1, keptNorm);
    } else {
      unwrapState.paperPolys.splice(tear.polyIdx, 1);
    }

    // Check total remaining wrapped area
    const totalLeft = unwrapState.paperPolys.reduce((acc, p) => acc + computePolyArea(p), 0);
    if (totalLeft < 0.095 || unwrapState.paperPolys.length === 0) {
      // Pop any last tiny corner sliver off onto the desk and reveal the ZEQUENZ notebook!
      unwrapState.paperPolys.forEach((rem) => {
        if (unwrapState.scraps.length < 6) {
          unwrapState.scraps.push({
            normPoly: rem,
            deskX: -0.24,
            deskY: 0.14,
            rot: -0.28,
            scale: 0.76,
            backside: true,
            stickers: []
          });
        }
      });
      unwrapState.paperPolys = [];
      unwrapState.stage = "revealed";
      audio.playSoftThud();
    } else {
      unwrapState.stage = "tearing";
    }

    syncUnderStageUI();
  }

  /**
   * Smoothly animates a physical peel across the largest remaining polygon when
   * the user clicks the helper button ("tear a strip for me" / "open it all")
   */
  function animateAssistedPeel(fullClear = false) {
    if (unwrapState.stage === "wrapped") {
      const gift = getActiveGift();
      if (gift.tie === "none") unwrapState.stage = "untied";
      else return;
    }
    if (unwrapState.stage === "revealed" || unwrapState.paperPolys.length === 0) return;

    // Pick largest remaining polygon
    let bestIdx = 0;
    let bestArea = -1;
    unwrapState.paperPolys.forEach((p, idx) => {
      const a = computePolyArea(p);
      if (a > bestArea) {
        bestArea = a;
        bestIdx = idx;
      }
    });

    const { w: gw, h: gh } = lastGiftRect;
    const basePx = toPixelPoly(unwrapState.paperPolys[bestIdx], gw, gh);
    const vStart = basePx[0];
    const cent = computePolyCentroid(basePx);
    const dirX = cent.x - vStart.x;
    const dirY = cent.y - vStart.y;
    const dLen = Math.max(1, Math.hypot(dirX, dirY));
    const ux = dirX / dLen;
    const uy = dirY / dLen;

    const travel = fullClear ? Math.hypot(gw, gh) * 1.35 : Math.hypot(gw, gh) * 0.68;
    const tear = {
      polyIdx: bestIdx,
      basePx,
      lx0: vStart.x,
      ly0: vStart.y,
      style: "peel",
      styleLocked: true,
      seed: Math.random() * 100 + 1,
      maxAdvance: 0
    };
    unwrapState.activeTear = tear;

    const start = performance.now();
    const dur = 310;
    function frame(now) {
      const t = Math.min(1, (now - start) / dur);
      const ease = 1 - Math.pow(1 - t, 2.4);
      updateLiveTearGeometry(tear, vStart.x + ux * travel * ease, vStart.y + uy * travel * ease);
      audio.playTearGrain(0.55);
      renderStage();
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        commitActiveTear();
        renderStage();
      }
    }
    requestAnimationFrame(frame);
  }

  // ==========================================================================
  // POINTER INTERACTIONS ON CANVAS (Stickers, Stack, Live Ribbon & Live Tear)
  // ==========================================================================
  let dragMode = null; // null | "sticker" | "untie" | "tear"
  let dragStickerIdx = -1;
  let dragStart = { x: 0, y: 0 };
  let lastPointerPos = { x: 0, y: 0, time: 0 };
  let dragMoved = false;

  function getCanvasCoords(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function findStickerAt(gift, px, py) {
    const { x, y, w, h } = lastGiftRect;
    const hitR = Math.max(24, w * 0.095);
    for (let i = gift.stickers.length - 1; i >= 0; i--) {
      const st = gift.stickers[i];
      const sx = x + st.x * w;
      const sy = y + st.y * h;
      if (Math.hypot(px - sx, py - sy) <= hitR) return i;
    }
    return -1;
  }

  function findPaperPolyNear(lx, ly, tolerancePx = 28) {
    const { w: gw, h: gh } = lastGiftRect;
    // Direct inside hit first
    for (let i = unwrapState.paperPolys.length - 1; i >= 0; i--) {
      const pxPoly = toPixelPoly(unwrapState.paperPolys[i], gw, gh);
      if (pointInPoly(lx, ly, pxPoly)) return { idx: i, pxPoly };
    }
    // Near-boundary grab (makes grabbing corners/torn edges effortless!)
    let best = null;
    let bestD = tolerancePx;
    for (let i = unwrapState.paperPolys.length - 1; i >= 0; i--) {
      const pxPoly = toPixelPoly(unwrapState.paperPolys[i], gw, gh);
      const d = distToPoly(lx, ly, pxPoly);
      if (d <= bestD) {
        bestD = d;
        best = { idx: i, pxPoly };
      }
    }
    return best;
  }

  canvas.addEventListener("pointermove", (e) => {
    const pt = getCanvasCoords(e);
    const now = performance.now();
    const dt = Math.max(4, now - lastPointerPos.time);
    const stepDist = Math.hypot(pt.x - lastPointerPos.x, pt.y - lastPointerPos.y);
    const velocity = stepDist / dt; // px / ms

    if (!dragMode) {
      const showStack =
        (appMode === "builder" && stackView && gifts.length > 1) ||
        (appMode === "recipient" && recipientState.currentPick === null && gifts.length > 1);

      if (showStack) {
        const hit = stackHitBoxes.some((b) => pt.x >= b.minX && pt.x <= b.maxX && pt.y >= b.minY && pt.y <= b.maxY);
        canvas.dataset.over = hit ? "true" : "false";
        return;
      }

      const gift = getActiveGift();
      const lx = pt.x - lastGiftRect.x;
      const ly = pt.y - lastGiftRect.y;

      if (appMode === "builder" && unwrapState.stage === "wrapped" && !builderTryOpenMode && findStickerAt(gift, pt.x, pt.y) >= 0) {
        canvas.dataset.over = "true";
      } else if (unwrapState.stage === "wrapped" && gift.tie !== "none") {
        const inside = lx >= -15 && lx <= lastGiftRect.w + 25 && ly >= -15 && ly <= lastGiftRect.h + 25;
        canvas.dataset.over = inside ? "true" : "false";
      } else if (unwrapState.stage !== "revealed" && findPaperPolyNear(lx, ly, 24)) {
        canvas.dataset.over = "true";
      } else {
        canvas.dataset.over = "false";
      }
      lastPointerPos = { x: pt.x, y: pt.y, time: now };
      return;
    }

    const totalDist = Math.hypot(pt.x - dragStart.x, pt.y - dragStart.y);
    if (totalDist > 5) dragMoved = true;

    if (dragMode === "sticker") {
      const gift = getActiveGift();
      const st = gift.stickers[dragStickerIdx];
      if (st) {
        st.x = (pt.x - lastGiftRect.x) / lastGiftRect.w;
        st.y = (pt.y - lastGiftRect.y) / lastGiftRect.h;
        requestRender();
      }
    } else if (dragMode === "untie") {
      const dx = pt.x - dragStart.x;
      const dy = pt.y - dragStart.y;
      const pullP = Math.min(1, totalDist / 115);
      unwrapState.ribbonPull = { active: true, dx, dy, progress: pullP };
      if (stepDist > 2.5) {
        audio.playRibbonGrain(Math.min(1, velocity * 0.65));
      }
      requestRender();

      if (totalDist >= 115) {
        dragMode = null;
        canvas.dataset.pulling = "false";
        completeRibbonUntie();
      }
    } else if (dragMode === "tear") {
      const lx = pt.x - lastGiftRect.x;
      const ly = pt.y - lastGiftRect.y;

      // If user started slightly outside paper and slashed into a polygon, latch onto it!
      if (!unwrapState.activeTear) {
        const hit = findPaperPolyNear(lx, ly, 16);
        if (hit) {
          unwrapState.activeTear = {
            polyIdx: hit.idx,
            basePx: hit.pxPoly,
            lx0: lx,
            ly0: ly,
            style: "peel",
            styleLocked: false,
            seed: Math.random() * 100 + 1,
            maxAdvance: 0
          };
        }
      }

      if (unwrapState.activeTear) {
        const prevAdv = unwrapState.activeTear.maxAdvance || 0;
        const prevPull = unwrapState.activeTear.pullDist || 0;
        const changed = updateLiveTearGeometry(unwrapState.activeTear, lx, ly);

        if (changed && stepDist > 2.2) {
          const grew = (unwrapState.activeTear.maxAdvance || 0) > prevAdv + 1.5 ||
            (unwrapState.activeTear.style === "yank" && unwrapState.activeTear.pullDist > prevPull + 1.5);
          if (grew) {
            audio.playTearGrain(Math.min(1, 0.22 + velocity * 0.55));
          }
        }

        // If the entire polygon has been peeled completely off, detach it cleanly mid-drag!
        if (unwrapState.activeTear.keptPx && unwrapState.activeTear.keptPx.length < 3 && unwrapState.activeTear.pullDist > 55) {
          commitActiveTear();
          dragStart = pt;
          if (unwrapState.stage === "revealed") {
            dragMode = null;
            canvas.dataset.pulling = "false";
          }
        }

        requestRender();
      }
    }

    lastPointerPos = { x: pt.x, y: pt.y, time: now };
  });

  canvas.addEventListener("pointerdown", (e) => {
    const pt = getCanvasCoords(e);
    dragStart = pt;
    lastPointerPos = { x: pt.x, y: pt.y, time: performance.now() };
    dragMoved = false;

    const showStack =
      (appMode === "builder" && stackView && gifts.length > 1) ||
      (appMode === "recipient" && recipientState.currentPick === null && gifts.length > 1);

    if (showStack) {
      for (let i = stackHitBoxes.length - 1; i >= 0; i--) {
        const b = stackHitBoxes[i];
        if (pt.x >= b.minX && pt.x <= b.maxX && pt.y >= b.minY && pt.y <= b.maxY) {
          audio.playTap(580, 0.04);
          if (appMode === "builder") {
            activeIndex = b.giftIdx;
            stackView = false;
            resetUnwrapState();
            syncBuilderSidebar();
            syncUnderStageUI();
            requestRender();
          } else {
            recipientState.currentPick = b.giftIdx;
            resetUnwrapState();
            syncUnderStageUI();
            requestRender();
          }
          return;
        }
      }
      return;
    }

    const gift = getActiveGift();

    // Builder Sticker Move/Rotate (only before clicking "try opening it")
    if (appMode === "builder" && unwrapState.stage === "wrapped" && !builderTryOpenMode) {
      const sIdx = findStickerAt(gift, pt.x, pt.y);
      if (sIdx >= 0) {
        dragMode = "sticker";
        dragStickerIdx = sIdx;
        canvas.dataset.pulling = "true";
        canvas.setPointerCapture(e.pointerId);
        return;
      }
    }

    if (unwrapState.stage === "revealed") return;

    const lx = pt.x - lastGiftRect.x;
    const ly = pt.y - lastGiftRect.y;

    // 1. Untie Ribbon with Mouse Drag
    if (unwrapState.stage === "wrapped" && gift.tie !== "none") {
      const nearGift = lx >= -25 && lx <= lastGiftRect.w + 45 && ly >= -25 && ly <= lastGiftRect.h + 45;
      if (nearGift) {
        builderTryOpenMode = true;
        dragMode = "untie";
        unwrapState.ribbonPull = { active: true, dx: 0, dy: 0, progress: 0 };
        canvas.dataset.pulling = "true";
        canvas.setPointerCapture(e.pointerId);
        syncUnderStageUI();
      }
      return;
    }

    // 2. Real-Time Paper Peel & Tear with Mouse Drag!
    if (unwrapState.stage === "wrapped" && gift.tie === "none") {
      unwrapState.stage = "untied";
      builderTryOpenMode = true;
      syncUnderStageUI();
    }

    const hit = findPaperPolyNear(lx, ly, 32);
    const nearStage = lx >= -50 && lx <= lastGiftRect.w + 50 && ly >= -50 && ly <= lastGiftRect.h + 50;
    if (hit || nearStage) {
      dragMode = "tear";
      if (hit) {
        // Clamp start point inside/on boundary so edge grabs anchor cleanly
        const clampedX = Math.max(0, Math.min(lastGiftRect.w, lx));
        const clampedY = Math.max(0, Math.min(lastGiftRect.h, ly));
        unwrapState.activeTear = {
          polyIdx: hit.idx,
          basePx: hit.pxPoly,
          lx0: clampedX,
          ly0: clampedY,
          style: "peel",
          styleLocked: false,
          seed: Math.random() * 100 + 1,
          maxAdvance: 0
        };
      } else {
        unwrapState.activeTear = null;
      }
      canvas.dataset.pulling = "true";
      canvas.setPointerCapture(e.pointerId);
    }
  });

  window.addEventListener("pointerup", () => {
    if (!dragMode) return;
    const gift = getActiveGift();

    if (dragMode === "sticker") {
      const st = gift.stickers[dragStickerIdx];
      if (st) {
        if (!dragMoved) {
          st.rot = (st.rot + 24) % 360;
          audio.playTap(640, 0.035);
        } else if (st.x < -0.04 || st.x > 1.04 || st.y < -0.04 || st.y > 1.04) {
          gift.stickers.splice(dragStickerIdx, 1);
          audio.playStickerPop(true);
          syncBuilderSidebar();
        } else {
          audio.playStickerPop(false);
        }
      }
    } else if (dragMode === "untie") {
      if (unwrapState.ribbonPull.progress >= 0.58) {
        completeRibbonUntie();
      } else {
        // Spring bow back if barely pulled
        unwrapState.ribbonPull = { active: false, dx: 0, dy: 0, progress: 0 };
        audio.playTap(420, 0.03);
      }
    } else if (dragMode === "tear") {
      if (unwrapState.activeTear) {
        commitActiveTear();
      }
    }

    dragMode = null;
    dragStickerIdx = -1;
    canvas.dataset.pulling = "false";
    requestRender();
  });

  // ==========================================================================
  // SIDEBAR & UNDER-STAGE UI SYNCHRONIZATION
  // ==========================================================================
  function t(key, ...args) {
    const val = I18N[lang][key];
    return typeof val === "function" ? val(...args) : val;
  }

  function applyStaticTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang][key] && typeof I18N[lang][key] === "string") {
        el.textContent = I18N[lang][key];
      }
    });
    document.getElementById("modeToggleLabel").textContent =
      appMode === "builder" ? t("modeToRecipient") : t("modeToBuilder");
    document.getElementById("langToggleLabel").textContent = lang === "en" ? "ภาษาไทย" : "English";
  }

  function buildStaticSwatches() {
    const presetGrid = document.getElementById("presetGrid");
    presetGrid.innerHTML = "";
    CFG.notebookPresets.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset-card";
      btn.dataset.presetId = p.id;
      btn.title = `${p.title} (${p.price || ""})`;

      if (p.coverUrl) {
        const img = document.createElement("img");
        img.className = "preset-swatch";
        img.src = p.coverUrl;
        img.alt = p.title;
        btn.appendChild(img);
      } else {
        const sw = document.createElement("canvas");
        sw.className = "preset-swatch";
        sw.width = 76;
        sw.height = 108;
        drawNotebookCover(sw.getContext("2d"), {
          presetId: p.id,
          title: p.title,
          author: "",
          clothColor: p.clothColor,
          foilColor: p.foilColor,
          sampleStyle: p.sampleStyle,
          plainCloth: false
        }, 0, 0, 76, 108);
        btn.appendChild(sw);
      }

      const lbl = document.createElement("span");
      lbl.className = "preset-name";
      lbl.textContent = p.shortLabel || p.title;

      btn.appendChild(lbl);
      btn.addEventListener("click", () => {
        const g = gifts[activeIndex];
        g.presetId = p.id;
        g.title = p.title;
        g.author = p.author;
        g.aspect = p.aspect || 0.70;
        g.spineColor = p.spineColor;
        g.spineTextColor = p.spineTextColor;
        g.clothColor = p.clothColor;
        g.foilColor = p.foilColor;
        g.productUrl = p.productUrl || CFG.brand.url;
        g.sampleStyle = p.sampleStyle;
        g.plainCloth = false;
        g.customCoverImg = null;
        audio.playTap(540, 0.04);
        syncBuilderSidebar();
        requestRender();
      });
      presetGrid.appendChild(btn);
    });

    const paperGrid = document.getElementById("paperGrid");
    paperGrid.innerHTML = "";
    CFG.papers.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "paper-swatch";
      btn.dataset.paperId = p.id;
      btn.title = p.name;

      const pc = document.createElement("canvas");
      pc.width = 90;
      pc.height = 90;
      pc.getContext("2d").drawImage(getPaperTile(p.id), 0, 0, 160, 160, 0, 0, 90, 90);
      btn.appendChild(pc);

      btn.addEventListener("click", () => {
        gifts[activeIndex].paperId = p.id;
        audio.playTap(520, 0.04);
        if (unwrapState.stage === "revealed") resetUnwrapState();
        syncBuilderSidebar();
        syncUnderStageUI();
        requestRender();
      });
      paperGrid.appendChild(btn);
    });

    const yoursBtn = document.createElement("button");
    yoursBtn.type = "button";
    yoursBtn.className = "paper-swatch paper-yours";
    yoursBtn.dataset.paperId = "yours";
    yoursBtn.innerHTML = `<span>↑</span><span id="yoursLabel">${t("yours")}</span>`;
    yoursBtn.addEventListener("click", () => {
      document.getElementById("inputCustomPaper").click();
    });
    paperGrid.appendChild(yoursBtn);

    const ribbonGrid = document.getElementById("ribbonGrid");
    ribbonGrid.innerHTML = "";
    CFG.ribbons.forEach((r) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ribbon-swatch";
      btn.dataset.ribbonId = r.id;
      btn.title = r.name;

      const rc = document.createElement("canvas");
      rc.width = 120;
      rc.height = 44;
      drawRibbonStrip(rc.getContext("2d"), r, 0, 22, 120, r.type.startsWith("twine") ? 14 : 18, true);
      btn.appendChild(rc);

      btn.addEventListener("click", () => {
        const g = gifts[activeIndex];
        g.ribbonId = r.id;
        if (g.tie === "none") g.tie = "cross";
        audio.playTap(580, 0.04);
        if (unwrapState.stage !== "wrapped") resetUnwrapState();
        syncBuilderSidebar();
        syncUnderStageUI();
        requestRender();
      });
      ribbonGrid.appendChild(btn);
    });

    const stickerGrid = document.getElementById("stickerGrid");
    stickerGrid.innerHTML = "";
    CFG.stickers.forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sticker-tile";
      btn.title = s.name;

      const sc = document.createElement("canvas");
      sc.width = 96;
      sc.height = 96;
      sc.getContext("2d").drawImage(getStickerCanvas(s.id), 0, 0, 96, 96);
      btn.appendChild(sc);

      btn.addEventListener("click", () => {
        const g = gifts[activeIndex];
        if (unwrapState.stage !== "wrapped" || builderTryOpenMode) resetUnwrapState();
        stackView = false;
        const spots = [
          [0.24, 0.22], [0.76, 0.24], [0.24, 0.74], [0.75, 0.72],
          [0.22, 0.48], [0.78, 0.50], [0.54, 0.18], [0.54, 0.80]
        ];
        const sp = spots[g.stickers.length % spots.length];
        const jitterX = (Math.random() - 0.5) * 0.06;
        const jitterY = (Math.random() - 0.5) * 0.06;
        g.stickers.push({
          type: s.id,
          x: Math.max(0.14, Math.min(0.86, sp[0] + jitterX)),
          y: Math.max(0.14, Math.min(0.86, sp[1] + jitterY)),
          rot: Math.round((Math.random() - 0.5) * 28)
        });
        audio.playStickerPop(false);
        syncBuilderSidebar();
        syncUnderStageUI();
        requestRender();
      });
      stickerGrid.appendChild(btn);
    });
  }

  function renderMiniCoverPreview() {
    const mc = document.getElementById("miniCoverCanvas");
    if (!mc) return;
    const mctx = mc.getContext("2d");
    mctx.clearRect(0, 0, mc.width, mc.height);
    drawNotebookCover(mctx, gifts[activeIndex], 0, 0, mc.width, mc.height);
  }

  function syncBuilderSidebar() {
    const g = gifts[activeIndex];

    const stackSec = document.getElementById("stackSection");
    if (gifts.length > 1) {
      stackSec.hidden = false;
      document.getElementById("stackCountLabel").textContent = t("inTheStack", gifts.length);
      document.getElementById("btnToggleStackTop").textContent =
        stackView ? t("backToGift", activeIndex + 1) : t("seeStack");

      const list = document.getElementById("stackList");
      list.innerHTML = "";
      gifts.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "stack-tab";
        row.dataset.active = String(idx === activeIndex && !stackView);

        const presetRef = CFG.notebookPresets.find((pr) => pr.id === item.presetId);
        let thumb;
        if (!item.plainCloth && presetRef && presetRef.coverUrl) {
          thumb = document.createElement("img");
          thumb.className = "stack-mini-thumb";
          thumb.src = presetRef.coverUrl;
          thumb.alt = item.title;
        } else {
          thumb = document.createElement("div");
          thumb.className = "stack-mini-thumb";
          thumb.style.background = item.clothColor || "#a81622";
          thumb.textContent = String(idx + 1);
        }

        const titleSpan = document.createElement("span");
        titleSpan.className = "stack-tab-title";
        titleSpan.textContent = item.title || `Notebook ${idx + 1}`;

        row.appendChild(thumb);
        row.appendChild(titleSpan);

        if (gifts.length > 1) {
          const rm = document.createElement("button");
          rm.type = "button";
          rm.className = "stack-remove-btn";
          rm.textContent = "remove";
          rm.addEventListener("click", (ev) => {
            ev.stopPropagation();
            gifts.splice(idx, 1);
            if (activeIndex >= gifts.length) activeIndex = gifts.length - 1;
            if (gifts.length <= 1) stackView = false;
            syncBuilderSidebar();
            syncUnderStageUI();
            requestRender();
          });
          row.appendChild(rm);
        }

        row.addEventListener("click", () => {
          activeIndex = idx;
          stackView = false;
          resetUnwrapState();
          syncBuilderSidebar();
          syncUnderStageUI();
          requestRender();
        });
        list.appendChild(row);
      });
    } else {
      stackSec.hidden = true;
    }

    document.querySelectorAll(".preset-card").forEach((el) => {
      el.dataset.on = String(!g.customCoverImg && el.dataset.presetId === g.presetId);
    });

    document.getElementById("btnClothToggle").textContent =
      g.plainCloth ? t("usePresetCover") : t("useCloth");

    const titleIn = document.getElementById("inputBookTitle");
    const authorIn = document.getElementById("inputBookAuthor");
    if (document.activeElement !== titleIn) titleIn.value = g.title;
    if (document.activeElement !== authorIn) authorIn.value = g.author;
    renderMiniCoverPreview();

    const pObj = CFG.papers.find((p) => p.id === g.paperId);
    document.getElementById("pickedPaperName").textContent = pObj ? pObj.name : t("yours");
    document.querySelectorAll(".paper-swatch").forEach((el) => {
      el.dataset.on = String(el.dataset.paperId === g.paperId);
    });

    const rObj = getRibbonSpec(g.ribbonId);
    document.getElementById("pickedRibbonName").textContent =
      g.tie === "none" ? t("tieNone") : rObj.name;

    document.querySelectorAll(".tie-chip").forEach((el) => {
      el.dataset.on = String(el.dataset.tie === g.tie);
    });
    document.getElementById("ribbonGrid").dataset.off = String(g.tie === "none");
    document.getElementById("noRibbonNotice").hidden = g.tie !== "none";
    document.querySelectorAll(".ribbon-swatch").forEach((el) => {
      el.dataset.on = String(el.dataset.ribbonId === g.ribbonId && g.tie !== "none");
    });

    document.getElementById("stickerCountLabel").textContent = t("stickersOn", g.stickers.length);
    document.getElementById("btnClearStickers").style.visibility =
      g.stickers.length > 0 ? "visible" : "hidden";

    document.getElementById("tagInputsWrap").dataset.off = String(g.tie === "none");
    const inTo = document.getElementById("inputTo");
    const inFrom = document.getElementById("inputFrom");
    const inNote = document.getElementById("inputNote");
    if (document.activeElement !== inTo) inTo.value = g.to;
    if (document.activeElement !== inFrom) inFrom.value = g.from;
    if (document.activeElement !== inNote) inNote.value = g.note;

    document.getElementById("noteFieldLabel").textContent =
      gifts.length > 1 ? t("labelNoteMulti", activeIndex + 1) : t("labelNoteSingle");
    document.getElementById("noteCharCount").textContent = `${g.note.length}/280`;
  }

  function getUnopenedRecipientIndices() {
    return gifts.map((_, i) => i).filter((i) => !recipientState.openedIndices.includes(i));
  }

  function syncUnderStageUI() {
    const hintEl = document.getElementById("stageHint");
    const actionsEl = document.getElementById("stageActions");
    const revealCard = document.getElementById("revealCard");
    actionsEl.innerHTML = "";
    revealCard.hidden = true;

    const addAction = (label, fn) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "bg-quiet";
      b.textContent = label;
      b.addEventListener("click", fn);
      actionsEl.appendChild(b);
    };

    // ==================== BUILDER UNDER-STAGE ====================
    if (appMode === "builder") {
      if (stackView && gifts.length > 1) {
        hintEl.textContent = t("hintStackBuilder");
        addAction(t("backToGift", activeIndex + 1), () => {
          stackView = false;
          syncBuilderSidebar();
          syncUnderStageUI();
          requestRender();
        });
        return;
      }

      const g = getActiveGift();
      if (unwrapState.stage === "wrapped" && !builderTryOpenMode) {
        hintEl.textContent = t("hintBuilderReady");
        addAction(t("actTryOpen"), () => {
          builderTryOpenMode = true;
          if (g.tie === "none") unwrapState.stage = "untied";
          syncUnderStageUI();
          requestRender();
        });
        if (gifts.length > 1) {
          addAction(t("seeStack"), () => {
            stackView = true;
            resetUnwrapState();
            syncBuilderSidebar();
            syncUnderStageUI();
            requestRender();
          });
        }
      } else if (unwrapState.stage === "wrapped" && builderTryOpenMode) {
        hintEl.textContent = t("hintUntie");
        addAction(t("actUntieForMe"), completeRibbonUntie);
        addAction(t("actWrapBack"), () => {
          resetUnwrapState();
          syncUnderStageUI();
          requestRender();
        });
      } else if (unwrapState.stage === "untied" || unwrapState.stage === "tearing") {
        hintEl.textContent = unwrapState.scraps.length === 0 ? t("hintTearStart") : t("hintTearMore");
        addAction(t("actTearForMe"), () => animateAssistedPeel(false));
        addAction(t("actWrapBack"), () => {
          resetUnwrapState();
          syncUnderStageUI();
          requestRender();
        });
      } else if (unwrapState.stage === "revealed") {
        hintEl.textContent = t("hintRevealedBuilder");
        addAction(t("actWrapBack"), () => {
          resetUnwrapState();
          syncUnderStageUI();
          requestRender();
        });
      }
      return;
    }

    // ==================== RECIPIENT UNDER-STAGE ====================
    const unopened = getUnopenedRecipientIndices();

    if (recipientState.currentPick === null) {
      if (unopened.length === 0) {
        hintEl.textContent = t("recAllShelved");
        addAction(t("actWrapAgain"), enterRecipientMode);
        addAction(t("actWrapForSomeone"), () => switchMode("builder"));
        return;
      }

      const sender = (gifts[0].from || "").trim();
      hintEl.textContent =
        recipientState.openedIndices.length === 0
          ? t("recStackArrive", unopened.length, sender)
          : t("recRemaining", unopened.length);

      addAction(
        recipientState.openedIndices.length === 0 ? t("actTakeTop") : t("actTakeNext"),
        () => {
          recipientState.currentPick = unopened[0];
          resetUnwrapState();
          audio.playTap(580, 0.04);
          syncUnderStageUI();
          requestRender();
        }
      );
      return;
    }

    const g = getActiveGift();
    if (unwrapState.stage === "wrapped") {
      if (g.tie !== "none") {
        hintEl.textContent = t("hintUntie");
        addAction(t("actUntieForMe"), completeRibbonUntie);
      } else {
        hintEl.textContent = t("hintTearStart");
        addAction(t("actTearForMe"), () => animateAssistedPeel(false));
      }
      addAction(t("actOpenAll"), () => {
        if (g.tie !== "none") audio.playRibbonSlide();
        unwrapState.stage = "untied";
        animateAssistedPeel(true);
      });
      if (gifts.length > 1) {
        addAction(t("actPutBack"), () => {
          recipientState.currentPick = null;
          resetUnwrapState();
          syncUnderStageUI();
          requestRender();
        });
      }
    } else if (unwrapState.stage === "untied" || unwrapState.stage === "tearing") {
      hintEl.textContent = unwrapState.scraps.length === 0 ? t("hintTearStart") : t("hintTearMore");
      addAction(t("actTearForMe"), () => animateAssistedPeel(false));
      addAction(t("actWrapAgain"), () => {
        resetUnwrapState();
        syncUnderStageUI();
        requestRender();
      });
    } else if (unwrapState.stage === "revealed") {
      hintEl.textContent = "";
      revealCard.hidden = false;
      const titleLink = document.getElementById("revealTitleLink");
      titleLink.textContent = g.title || "ZEQUENZ Notebook";
      const presetRef = CFG.notebookPresets.find((pr) => pr.id === g.presetId);
      titleLink.href = g.productUrl || (presetRef && presetRef.productUrl) || CFG.brand.url;
      document.getElementById("revealAuthor").textContent = g.author || "";

      const noteEl = document.getElementById("revealNote");
      if (g.note && g.note.trim()) {
        noteEl.hidden = false;
        noteEl.innerHTML = "";
        noteEl.appendChild(document.createTextNode(g.note.trim()));
        if (g.from && g.from.trim()) {
          const sp = document.createElement("span");
          sp.className = "bv-note-from";
          sp.textContent = `— ${g.from.trim()}`;
          noteEl.appendChild(sp);
        }
      } else {
        noteEl.hidden = true;
      }

      const nextBtn = document.getElementById("btnRecipientNext");
      const remainingAfterThis = unopened.filter((i) => i !== recipientState.currentPick);
      if (gifts.length > 1) {
        nextBtn.hidden = false;
        document.getElementById("recipientNextLabel").textContent =
          remainingAfterThis.length > 0 ? t("ctaOpenAnother") : t("ctaShelveIt");
        nextBtn.onclick = () => {
          if (!recipientState.openedIndices.includes(recipientState.currentPick)) {
            recipientState.openedIndices.push(recipientState.currentPick);
          }
          audio.playSoftThud();
          if (remainingAfterThis.length === 1) {
            recipientState.currentPick = remainingAfterThis[0];
          } else {
            recipientState.currentPick = null;
          }
          resetUnwrapState();
          syncUnderStageUI();
          requestRender();
        };
      } else {
        nextBtn.hidden = true;
      }

      addAction(t("actWrapAgain"), () => {
        resetUnwrapState();
        syncUnderStageUI();
        requestRender();
      });
      addAction(t("actWrapForSomeone"), () => {
        switchMode("builder");
      });
    }
  }

  // ==========================================================================
  // MODE SWITCHING & SHAREABLE URL SERIALIZATION (#gift=...)
  // ==========================================================================
  function enterRecipientMode() {
    appMode = "recipient";
    document.getElementById("appRoot").dataset.mode = "recipient";
    recipientState.openedIndices = [];
    recipientState.currentPick = gifts.length === 1 ? 0 : null;
    resetUnwrapState();
    applyStaticTranslations();
    syncUnderStageUI();
    setTimeout(resizeCanvas, 20);
  }

  function switchMode(targetMode) {
    if (targetMode === "recipient") {
      enterRecipientMode();
    } else {
      appMode = "builder";
      document.getElementById("appRoot").dataset.mode = "builder";
      resetUnwrapState();
      applyStaticTranslations();
      syncBuilderSidebar();
      syncUnderStageUI();
      setTimeout(resizeCanvas, 20);
    }
  }

  function encodeGiftUrl() {
    const payload = gifts.map((g) => ({
      p: g.presetId,
      t: g.title,
      a: g.author,
      asp: g.aspect,
      sc: g.spineColor,
      cc: g.clothColor,
      fc: g.foilColor,
      ss: g.sampleStyle,
      pc: g.plainCloth ? 1 : 0,
      pa: g.paperId === "yours" ? "cherries" : g.paperId,
      ti: g.tie,
      ri: g.ribbonId,
      st: g.stickers,
      to: g.to,
      fr: g.from,
      no: g.note
    }));
    const json = JSON.stringify(payload);
    const b64 = btoa(unescape(encodeURIComponent(json)));
    const base = window.location.href.split("#")[0];
    return `${base}#gift=${b64}`;
  }

  function tryLoadFromHash() {
    const hash = window.location.hash || "";
    if (!hash.startsWith("#gift=")) return false;
    try {
      const b64 = hash.slice(6);
      const json = decodeURIComponent(escape(atob(b64)));
      const arr = JSON.parse(json);
      if (Array.isArray(arr) && arr.length > 0) {
        gifts = arr.map((item) => ({
          uid: "g_" + Math.random().toString(36).slice(2, 8),
          presetId: item.p || CFG.notebookPresets[0].id,
          title: item.t || "ZEQUENZ Notebook",
          author: item.a || "",
          aspect: item.asp || 0.70,
          spineColor: item.sc || "#a81622",
          clothColor: item.cc || "#a81622",
          foilColor: item.fc || "#f7e4c6",
          sampleStyle: item.ss || "linen-gold",
          plainCloth: Boolean(item.pc),
          customCoverImg: null,
          paperId: item.pa || "cherries",
          customPaperImg: null,
          tie: item.ti || "cross",
          ribbonId: item.ri || "sage-satin",
          stickers: Array.isArray(item.st) ? item.st : [],
          to: item.to || "",
          from: item.fr || "",
          note: item.no || ""
        }));
        activeIndex = 0;
        enterRecipientMode();
        return true;
      }
    } catch (err) {
      console.warn("Could not parse #gift hash:", err);
    }
    return false;
  }

  // ==========================================================================
  // WIRE DOM EVENTS
  // ==========================================================================
  function bindEvents() {
    document.getElementById("btnSound").addEventListener("click", () => {
      const on = audio.toggle();
      document.getElementById("btnSound").setAttribute("aria-pressed", String(on));
      document.getElementById("iconSoundOn").style.display = on ? "" : "none";
      document.getElementById("iconSoundOff").style.display = on ? "none" : "";
    });

    document.getElementById("btnModeToggle").addEventListener("click", () => {
      audio.playTap(560, 0.04);
      switchMode(appMode === "builder" ? "recipient" : "builder");
    });

    document.getElementById("btnLangToggle").addEventListener("click", () => {
      lang = lang === "en" ? "th" : "en";
      audio.playTap(600, 0.04);
      applyStaticTranslations();
      const yoursLbl = document.getElementById("yoursLabel");
      if (yoursLbl) yoursLbl.textContent = t("yours");
      syncBuilderSidebar();
      syncUnderStageUI();
    });

    document.getElementById("btnMobileFold").addEventListener("click", () => {
      const root = document.getElementById("appRoot");
      root.dataset.collapsed = root.dataset.collapsed === "true" ? "false" : "true";
      setTimeout(resizeCanvas, 30);
    });

    document.getElementById("btnToggleStackTop").addEventListener("click", () => {
      stackView = !stackView;
      resetUnwrapState();
      syncBuilderSidebar();
      syncUnderStageUI();
      requestRender();
    });

    document.getElementById("btnClothToggle").addEventListener("click", () => {
      const g = gifts[activeIndex];
      g.plainCloth = !g.plainCloth;
      audio.playTap(500, 0.04);
      syncBuilderSidebar();
      requestRender();
    });

    document.getElementById("btnUploadCover").addEventListener("click", () => {
      document.getElementById("inputCoverFile").click();
    });
    document.getElementById("inputCoverFile").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const g = gifts[activeIndex];
          g.customCoverImg = img;
          g.plainCloth = false;
          if (img.naturalWidth && img.naturalHeight) {
            g.aspect = Math.max(0.58, Math.min(0.9, img.naturalWidth / img.naturalHeight));
          }
          syncBuilderSidebar();
          requestRender();
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    });

    document.getElementById("inputCustomPaper").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const g = gifts[activeIndex];
          g.customPaperImg = img;
          g.paperId = "yours";
          syncBuilderSidebar();
          requestRender();
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    });

    document.getElementById("inputBookTitle").addEventListener("input", (e) => {
      gifts[activeIndex].title = e.target.value;
      renderMiniCoverPreview();
      requestRender();
    });
    document.getElementById("inputBookAuthor").addEventListener("input", (e) => {
      gifts[activeIndex].author = e.target.value;
      renderMiniCoverPreview();
      requestRender();
    });

    document.getElementById("btnAddBook").addEventListener("click", () => {
      const nextIdx = gifts.length;
      const newGift = createGiftFromPreset(nextIdx, nextIdx);
      newGift.to = gifts[0].to;
      newGift.from = gifts[0].from;
      gifts.push(newGift);
      activeIndex = gifts.length - 1;
      stackView = false;
      resetUnwrapState();
      audio.playSoftThud();
      syncBuilderSidebar();
      syncUnderStageUI();
      requestRender();
    });

    document.querySelectorAll(".tie-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        gifts[activeIndex].tie = chip.dataset.tie;
        audio.playTap(550, 0.04);
        if (unwrapState.stage !== "wrapped") resetUnwrapState();
        syncBuilderSidebar();
        syncUnderStageUI();
        requestRender();
      });
    });

    document.getElementById("btnClearStickers").addEventListener("click", () => {
      gifts[activeIndex].stickers = [];
      audio.playStickerPop(true);
      syncBuilderSidebar();
      requestRender();
    });

    document.getElementById("inputTo").addEventListener("input", (e) => {
      const val = e.target.value;
      gifts.forEach((item) => { item.to = val; });
      requestRender();
    });
    document.getElementById("inputFrom").addEventListener("input", (e) => {
      const val = e.target.value;
      gifts.forEach((item) => { item.from = val; });
      requestRender();
    });
    document.getElementById("inputNote").addEventListener("input", (e) => {
      gifts[activeIndex].note = e.target.value;
      document.getElementById("noteCharCount").textContent = `${e.target.value.length}/280`;
    });

    document.getElementById("btnMakeLink").addEventListener("click", () => {
      const url = encodeGiftUrl();
      document.getElementById("inputShareUrl").value = url;
      document.getElementById("btnMakeLink").hidden = true;
      document.getElementById("shareBox").hidden = false;
      audio.playTap(660, 0.05);
    });

    document.getElementById("btnResetLink").addEventListener("click", () => {
      const url = encodeGiftUrl();
      document.getElementById("inputShareUrl").value = url;
      document.getElementById("btnCopyUrl").textContent = t("copyBtn");
      audio.playTap(620, 0.04);
    });

    document.getElementById("btnCopyUrl").addEventListener("click", () => {
      const input = document.getElementById("inputShareUrl");
      input.select();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(input.value).catch(() => {});
      } else {
        document.execCommand("copy");
      }
      document.getElementById("btnCopyUrl").textContent = t("copiedBtn");
      audio.playTap(720, 0.05);
    });

    document.getElementById("btnOpenRecipient").addEventListener("click", () => {
      switchMode("recipient");
    });

    window.addEventListener("resize", resizeCanvas);
  }

  // ==========================================================================
  // INITIALIZE
  // ==========================================================================
  function init() {
    document.getElementById("brandSub").textContent = CFG.brand.subtitle;
    document.getElementById("brandBadge").href = CFG.brand.url;

    buildStaticSwatches();
    bindEvents();

    const loadedRecipient = tryLoadFromHash();
    if (!loadedRecipient) {
      applyStaticTranslations();
      syncBuilderSidebar();
      syncUnderStageUI();
    }
    resizeCanvas();
  }

  init();
})();
