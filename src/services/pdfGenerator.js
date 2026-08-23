import { jsPDF } from 'jspdf';

/**
 * PDF Generation Service for CivicShield AI
 * Generates print-ready, officially structured PDF documents for RTI Applications and Legal Notices
 */
export function downloadPDF({ title, content, filename }) {
  try {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const maxLineWidth = pageWidth - margin * 2;
    let cursorY = 20;

    // Header Banner
    doc.setFillColor(15, 23, 42); // Slate 900
    doc.rect(0, 0, pageWidth, 24, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text("CIVICSHIELD AI - OFFICIAL DOCUMENT DRAFT", margin, 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(203, 213, 225); // Slate 300
    doc.text(`Generated on ${new Date().toLocaleDateString('en-IN')} | Ref: CS-${Date.now().toString().slice(-6)}`, margin, 18);

    cursorY = 32;

    // Document Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    const titleLines = doc.splitTextToSize(title.toUpperCase(), maxLineWidth);
    doc.text(titleLines, margin, cursorY);
    cursorY += titleLines.length * 7 + 4;

    // Divider Line
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.5);
    doc.line(margin, cursorY, pageWidth - margin, cursorY);
    cursorY += 8;

    // Content Parsing & Page Overflow handling
    doc.setFont('courier', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);

    const lines = content.split('\n');

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Format headers inside document
      if (line.startsWith('FORM') || line.startsWith('APPLICATION') || line.startsWith('LEGAL DEMAND') || line.startsWith('TO,') || line.startsWith('FROM,') || line.startsWith('SUBJECT:')) {
        doc.setFont('helvetica', 'bold');
      } else {
        doc.setFont('courier', 'normal');
      }

      const splitLine = doc.splitTextToSize(line, maxLineWidth);

      for (let j = 0; j < splitLine.length; j++) {
        if (cursorY > 275) {
          doc.addPage();
          cursorY = 20;

          // Header for sub-pages
          doc.setFont('helvetica', 'italic');
          doc.setFontSize(8);
          doc.setTextColor(148, 163, 184);
          doc.text(`CivicShield AI - ${title} (Page ${doc.internal.getNumberOfPages()})`, margin, 12);
          doc.line(margin, 15, pageWidth - margin, 15);
          cursorY = 22;
          doc.setFont('courier', 'normal');
          doc.setFontSize(10);
          doc.setTextColor(30, 41, 59);
        }

        doc.text(splitLine[j], margin, cursorY);
        cursorY += 5;
      }
    }

    // Footer on last page
    cursorY = Math.max(cursorY + 10, 270);
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, cursorY, pageWidth - margin, cursorY);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text("Self-generated citizen document using CivicShield AI Platform. Verify details before official submission.", margin, cursorY + 5);

    const finalFilename = filename || `${title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.pdf`;
    doc.save(finalFilename);
    return true;
  } catch (error) {
    console.error("PDF Generation error:", error);
    // Fallback to window print if jsPDF encounters issue
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>${title}</title>
          <style>
            body { font-family: monospace; padding: 40px; white-space: pre-wrap; line-height: 1.5; color: #1e293b; }
            h1 { font-family: sans-serif; font-size: 18px; border-bottom: 2px solid #0f172a; padding-bottom: 8px; }
          </style>
        </head>
        <body>
          <h1>${title}</h1>
          <div>${content}</div>
          <script>window.onload = function() { window.print(); }</script>
        </body>
      </html>
    `);
    printWindow.document.close();
    return false;
  }
}
