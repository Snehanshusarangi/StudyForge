import { NextResponse } from "next/server";
import { PDFParse } from "pdf-parse";
import path from "node:path";
import { pathToFileURL } from "node:url";

// Maximum allowed PDF file size: 10 MB
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file uploaded. Please select a PDF file." },
        { status: 400 }
      );
    }

    // 1. File type and extension validation
    const filename = file.name || "document.pdf";
    const isPdfExtension = filename.toLowerCase().endsWith(".pdf");
    const isPdfMime = file.type === "application/pdf" || file.type === "";

    if (!isPdfExtension || !isPdfMime) {
      return NextResponse.json(
        { error: "Invalid file type. Only PDF documents (.pdf) are supported." },
        { status: 400 }
      );
    }

    // 2. File size validation
    if (file.size > MAX_FILE_SIZE_BYTES) {
      const fileSizeMB = (file.size / (1024 * 1024)).toFixed(1);
      return NextResponse.json(
        {
          error: `File size (${fileSizeMB} MB) exceeds the maximum limit of 10 MB.`,
        },
        { status: 400 }
      );
    }

    if (file.size === 0) {
      return NextResponse.json(
        { error: "The uploaded file is empty." },
        { status: 400 }
      );
    }

    // 3. Security: Check PDF Magic Bytes (%PDF-) within the first 1024 bytes
    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);

    const maxHeaderScanLength = Math.min(uint8Array.length, 1024);
    let hasPdfHeader = false;

    for (let i = 0; i <= maxHeaderScanLength - 5; i++) {
      if (
        uint8Array[i] === 0x25 &&     // '%'
        uint8Array[i + 1] === 0x50 && // 'P'
        uint8Array[i + 2] === 0x44 && // 'D'
        uint8Array[i + 3] === 0x46 && // 'F'
        uint8Array[i + 4] === 0x2d    // '-'
      ) {
        hasPdfHeader = true;
        break;
      }
    }

    if (!hasPdfHeader) {
      return NextResponse.json(
        { error: "Corrupted or invalid PDF header format." },
        { status: 400 }
      );
    }

    // 4. Parse PDF using pdf-parse configured for Node.js / server environment
    let extractedText = "";
    let pageCount = 1;

    const standardFontPath = path.join(process.cwd(), "node_modules", "pdfjs-dist", "standard_fonts");
    let standardFontDataUrl = pathToFileURL(standardFontPath).href;
    if (!standardFontDataUrl.endsWith("/")) {
      standardFontDataUrl += "/";
    }

    const parser = new PDFParse({
      data: uint8Array,
      standardFontDataUrl,
    });
    try {
      const textResult = await parser.getText();
      extractedText = textResult.text ? textResult.text.trim() : "";
      
      try {
        const infoResult = await parser.getInfo();
        pageCount = infoResult.total || 1;
      } catch {
        pageCount = 1;
      }
    } finally {
      await parser.destroy();
    }

    // 5. Check if extracted text is empty
    if (!extractedText) {
      return NextResponse.json(
        {
          error:
            "No extractable text found in this PDF document. The file might contain scanned images without OCR.",
        },
        { status: 422 }
      );
    }

    // Calculate metadata metrics
    const wordCount = extractedText.split(/\s+/).filter(Boolean).length;
    const charCount = extractedText.length;

    return NextResponse.json({
      success: true,
      filename,
      size: file.size,
      pageCount,
      wordCount,
      charCount,
      text: extractedText,
      message: "Material ready for AI processing.",
    });
  } catch (err) {
    console.error("PDF Extraction Error:", err);
    return NextResponse.json(
      { error: "An error occurred while processing the PDF file. Please try another PDF." },
      { status: 500 }
    );
  }
}
