const button = document.querySelector("#compile-button");
const message = document.querySelector("#message");
const progressBar = document.querySelector("#progress-bar");
const list = document.querySelector("#target-list");
const projectRoot = new URL("../", location.href);
const setMessage = (text, error = false) => { message.textContent = text; message.style.color = error ? "var(--danger)" : "var(--muted)"; };

const loadImage = (url, name) => new Promise((resolve, reject) => {
  const image = new Image();
  image.onload = () => resolve(image);
  image.onerror = () => reject(new Error(`เปิดภาพ ${name} ไม่ได้`));
  image.src = url;
});

let ordered = [];

async function inspectAssets() {
  try {
    const response = await fetch(new URL("data/cards.json", projectRoot), { cache: "no-store" });
    if (!response.ok) throw new Error("อ่าน data/cards.json ไม่ได้");
    const manifest = await response.json();
    const byId = new Map((manifest.cards || []).map((card) => [card.id, card]));
    const mapping = manifest.ar?.targetIndexToCardId || {};
    ordered = [];
    for (let index = 0; index < 10; index += 1) {
      const id = String(index + 1).padStart(2, "0");
      if (mapping[String(index)] !== id) throw new Error(`mapping targetIndex ${index} ต้องชี้ไปยังการ์ด ${id}`);
      const card = byId.get(id);
      if (!card) throw new Error(`ไม่พบข้อมูลการ์ด ${id}`);
      const fileName = new URL(card.tagImage, projectRoot).pathname.split("/").pop();
      if (!new RegExp(`^tag_${id}\\.(png|jpe?g|webp)$`, "i").test(fileName)) throw new Error(`ภาพเป้าหมาย ${id} ต้องใช้ชื่อ tag_${id} พร้อมนามสกุลภาพ`);
      const imageUrl = new URL(card.tagImage, projectRoot);
      const image = await loadImage(imageUrl.href, fileName);
      ordered.push({ id, index, image, fileName });
      const item = document.createElement("li"); item.textContent = `Index ${index} → ${fileName}`; item.dataset.ready = "true"; list.append(item);
    }
    button.disabled = false;
    setMessage("พบภาพทั้ง 10 ใบแล้ว ลำดับคอมไพล์ตรงกับ targetIndex 0–9");
  } catch (error) {
    console.error(error);
    list.innerHTML = "";
    setMessage(`${error.message} — ตรวจสอบไฟล์ใน assets/cards/ แล้วโหลดหน้าใหม่`, true);
  }
}

button.addEventListener("click", async () => {
  button.disabled = true;
  progressBar.style.width = "0%";
  try {
    setMessage("กำลังโหลด MindAR Image Compiler…");
    if (!window.MINDAR?.IMAGE?.Compiler) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image.prod.js";
        script.onload = resolve;
        script.onerror = () => reject(new Error("โหลด MindAR Compiler ไม่สำเร็จ ตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง"));
        document.head.append(script);
      });
    }
    const compiler = new window.MINDAR.IMAGE.Compiler();
    setMessage("กำลังวิเคราะห์ภาพ Tag Card ตามลำดับ 01 → 10…");
    await compiler.compileImageTargets(ordered.map((target) => target.image), (progress) => {
      const percent = Math.max(0, Math.min(100, progress));
      progressBar.style.width = `${percent}%`;
      setMessage(`กำลังคอมไพล์… ${percent.toFixed(0)}%`);
    });
    const buffer = await compiler.exportData();
    const blobUrl = URL.createObjectURL(new Blob([buffer], { type: "application/octet-stream" }));
    const download = document.createElement("a"); download.href = blobUrl; download.download = "targets.mind"; download.click();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    progressBar.style.width = "100%";
    setMessage("เสร็จแล้ว: วางไฟล์ที่ดาวน์โหลดไว้ใน assets/targets.mind แล้วกลับไปหน้า AR Scanner");
  } catch (error) {
    console.error(error); setMessage(error.message || "คอมไพล์ไม่สำเร็จ", true);
  } finally { button.disabled = false; }
});

await inspectAssets();
