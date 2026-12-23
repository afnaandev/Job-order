import html2canvas from "html2canvas-pro";
import { jsPDF } from "jspdf";

export async function downloadJobOrderPdf(
  sourceElement: HTMLElement,
  filename: string
): Promise<void> {
  // Clone off-screen at fixed A4 width so mobile/scaled layouts export consistently
  const wrapper = document.createElement("div");
  wrapper.style.position = "fixed";
  wrapper.style.left = "-10000px";
  wrapper.style.top = "0";
  wrapper.style.width = "794px";
  wrapper.style.backgroundColor = "#ffffff";
  wrapper.style.zIndex = "-1";

  const clone = sourceElement.cloneNode(true) as HTMLElement;
  clone.style.width = "794px";
  clone.style.maxWidth = "794px";
  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  try {
    // Wait a tick for images inside the clone to settle
    const imgs = Array.from(clone.querySelectorAll("img"));
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise<void>((resolve) => {
              img.onload = () => resolve();
              img.onerror = () => resolve();
            })
      )
    );

    const canvas = await html2canvas(clone, {
      scale: 2.5,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: false,
      windowWidth: 794,
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      compress: true,
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const margin = 6;
    const maxW = pageWidth - margin * 2;
    const maxH = pageHeight - margin * 2;

    let renderW = maxW;
    let renderH = (canvas.height * renderW) / canvas.width;

    if (renderH > maxH) {
      renderH = maxH;
      renderW = (canvas.width * renderH) / canvas.height;
    }

    const x = (pageWidth - renderW) / 2;
    const y = margin;

    pdf.addImage(imgData, "PNG", x, y, renderW, renderH, undefined, "FAST");
    pdf.save(filename);
  } finally {
    document.body.removeChild(wrapper);
  }
}
