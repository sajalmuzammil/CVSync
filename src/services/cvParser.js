import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker?url";

pdfjsLib.GlobalWorkerOptions.workerSrc =
  pdfWorker;

export const extractTextFromPDF =
  async (file) => {
    try {
      const arrayBuffer =
        await file.arrayBuffer();

      const pdf =
        await pdfjsLib.getDocument({
          data: arrayBuffer,
        }).promise;

      let extractedText = "";

      for (
        let pageNum = 1;
        pageNum <= pdf.numPages;
        pageNum++
      ) {
        const page =
          await pdf.getPage(pageNum);

        const textContent =
          await page.getTextContent();

        const pageText =
          textContent.items
            .map((item) => item.str)
            .join(" ");

        extractedText +=
          pageText + " ";
      }

      return extractedText;
    } catch (error) {
      console.error(
        "PDF Error:",
        error
      );
      throw error;
    }
  };