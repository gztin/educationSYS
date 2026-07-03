import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.entry";

let currentPdf = null; // 儲存目前的 PDF 物件，供釋放
/**
 * 載入 PDF 並將每一頁渲染到指定的容器中
 * 支援傳入 PDF 路徑 Uint8Array 或 ref 並支援容器的 id ref 或 DOM 元素
 *
 * @param {*} pdfSrc - PDF 路徑 Uint8Array 或 ref
 * @param {*} containerRefOrId - 容器的 id ref 或 DOM 元素
 * @param {*} scale - 渲染比例 預設為 2
 */
export default async function loadPdf(pdfSrc, containerRefOrId, scale = 2) {
  // 若有前一次的 PDF，先釋放資源
  if (currentPdf) {
    await closePdf(containerRefOrId);
  }

  // 取得 PDF 資料來源 支援 ref 或直接傳入
  const pdfSrcValue = pdfSrc?.value || pdfSrc;

  // 判斷是否為 Uint8Array 格式
  const isByteArray = pdfSrcValue instanceof Uint8Array;

  // 設定 PDF.js 的 worker 路徑
  pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

  // 根據資料格式載入 PDF 文件
  const pdf = await pdfjsLib.getDocument({
    ...(isByteArray ? { data: pdfSrcValue } : { url: pdfSrcValue }),
    cMapUrl: "/cmaps/",
    cMapPacked: true,
  }).promise;

  // 儲存目前的 PDF 物件
  currentPdf = pdf;

  // 取得 PDF 的總頁數
  const numPages = pdf.numPages;

  // 解析容器元素（支援 id、ref 或 DOM 元素）
  const canvasContainer = resolveElement(containerRefOrId);
  if (!canvasContainer) {
    console.warn("Canvas container not found");
    return;
  }

  // 清空容器內容，準備重新渲染 PDF 頁面
  canvasContainer.innerHTML = "";

  // 逐頁渲染 PDF
  for (let pageNumber = 1; pageNumber <= numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);

    // 設定渲染比例（scale 越高解析度越清晰）
    const viewport = page.getViewport({ scale });

    // 建立 canvas 元素並加入容器
    const canvas = document.createElement("canvas");
    canvasContainer?.appendChild(canvas);

    const context = canvas.getContext("2d");

    // 設定 canvas 的實際像素尺寸（影響渲染清晰度）
    canvas.height = viewport.height;
    canvas.width = viewport.width;

    // 使用 CSS 控制顯示大小（響應式寬度）
    canvas.style.width = "100%";
    canvas.style.height = "auto";

    // 建立渲染上下文並執行渲染
    const renderContext = {
      canvasContext: context,
      viewport: viewport,
    };

    await page.render(renderContext).promise;
  }
}

/**
 * 根據傳入的 input 解析出對應的 DOM 元素。
 * 支援三種形式：
 * 1. 字串（代表 DOM 元素的 id）
 * 2. Vue 的 ref（例如 ref.value 是 DOM 元素）
 * 3. 直接傳入 DOM 元素本身
 *
 * @param {*} input - 可以是字串、ref 或 DOM 元素
 * @returns {HTMLElement|null} - 對應的 DOM 元素，或 null（找不到）
 */
function resolveElement(input) {
  if (typeof input === "string") {
    return document.getElementById(input);
  }
  if (input?.value instanceof HTMLElement) {
    return input.value;
  }
  if (input instanceof HTMLElement) {
    return input;
  }
  return null;
}

export async function closePdf(containerRefOrId) {
  // 1) 嘗試銷毀文件
  await currentPdf?.cleanup?.();
  await currentPdf?.destroy?.();

  currentPdf = null;
  // 2) 清空容器（最後一步）
  const el = resolveElement(containerRefOrId);
  if (el) {
    el.innerHTML = "";
  }
}
