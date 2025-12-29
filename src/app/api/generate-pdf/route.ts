import { NextRequest, NextResponse } from "next/server";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { FormData, ROIResults } from "@/lib/types";
import { SEO_PACKAGES } from "@/lib/constants";

// Format currency for PDF
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Format number with thousand separators
function formatNumber(num: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.round(num));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { formData, results } = body as {
      formData: FormData;
      results: ROIResults;
    };

    // Create PDF
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    // Colors
    const primaryColor: [number, number, number] = [41, 130, 186]; // #2982BA
    const goldColor: [number, number, number] = [255, 173, 0]; // #FFAD00
    const grayColor: [number, number, number] = [100, 100, 100];

    // Header
    doc.setFillColor(...primaryColor);
    doc.rect(0, 0, pageWidth, 40, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("Proyeksi ROI SEO", pageWidth / 2, 20, { align: "center" });

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("Creativism Digital Marketing", pageWidth / 2, 30, {
      align: "center",
    });

    // Date
    doc.setFontSize(10);
    doc.setTextColor(...grayColor);
    doc.text(
      `Tanggal: ${new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })}`,
      15,
      55
    );

    // Contact Info
    if (formData.email) {
      doc.text(`Email: ${formData.email}`, 15, 62);
    }
    if (formData.company) {
      doc.text(`Perusahaan: ${formData.company}`, 15, 69);
    }

    // Summary Section
    let yPos = 85;

    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "bold");
    doc.text("Ringkasan Input", 15, yPos);

    yPos += 10;

    // Input summary table
    autoTable(doc, {
      startY: yPos,
      head: [["Parameter", "Nilai"]],
      body: [
        ["Traffic Bulanan", formatNumber(formData.currentTraffic)],
        ["Conversion Rate", `${formData.conversionRate}%`],
        [
          "Nilai Transaksi Rata-rata",
          formatCurrency(formData.averageOrderValue),
        ],
        ["Target Pertumbuhan", `+${formData.targetGrowth}%`],
        ["Durasi", `${formData.timeframe} bulan`],
        [
          "Paket SEO",
          formData.selectedPackage === "custom"
            ? `Custom (${formatCurrency(formData.customInvestment)}/bulan)`
            : `${
                SEO_PACKAGES.find((p) => p.id === formData.selectedPackage)
                  ?.name
              } (${formatCurrency(
                SEO_PACKAGES.find((p) => p.id === formData.selectedPackage)
                  ?.price || 0
              )}/bulan)`,
        ],
      ],
      theme: "striped",
      headStyles: { fillColor: primaryColor },
      styles: { fontSize: 10 },
    });

    // Results Section
    yPos = ((doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY) + 20;

    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Proyeksi Hasil", 15, yPos);

    yPos += 10;

    // Results table
    autoTable(doc, {
      startY: yPos,
      head: [["Metrik", "Saat Ini", "Proyeksi", "Perubahan"]],
      body: [
        [
          "Traffic Bulanan",
          formatNumber(results.currentVisitors),
          formatNumber(results.projectedVisitors),
          `+${results.targetGrowthPercent}%`,
        ],
        [
          "Konversi/Bulan",
          formatNumber(results.currentConversions),
          formatNumber(results.projectedConversions),
          `+${results.targetGrowthPercent}%`,
        ],
        [
          "Revenue/Bulan",
          formatCurrency(results.currentRevenue),
          formatCurrency(results.projectedRevenue),
          `+${results.targetGrowthPercent}%`,
        ],
      ],
      theme: "striped",
      headStyles: { fillColor: primaryColor },
      styles: { fontSize: 10 },
    });

    // ROI Summary
    yPos = ((doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY) + 20;

    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Analisis ROI", 15, yPos);

    yPos += 10;

    autoTable(doc, {
      startY: yPos,
      body: [
        ["Kenaikan Revenue/Bulan", formatCurrency(results.revenueIncrease)],
        [
          `Total Investasi (${results.timeframeMonths} bulan)`,
          formatCurrency(results.totalInvestment),
        ],
        [
          `Total Revenue Baru (${results.timeframeMonths} bulan)`,
          formatCurrency(results.revenueIncrease * results.timeframeMonths),
        ],
        ["Net Profit", formatCurrency(results.netProfit)],
        ["ROI Percentage", `${results.roiPercentage.toFixed(1)}%`],
        ["ROI Multiple", `${results.roiMultiple.toFixed(2)}x`],
      ],
      theme: "plain",
      styles: { fontSize: 11 },
      columnStyles: {
        0: { fontStyle: "bold", cellWidth: 80 },
        1: { halign: "right" },
      },
    });

    // Highlight Box
    yPos = ((doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY) + 15;

    doc.setFillColor(...goldColor);
    doc.roundedRect(15, yPos, pageWidth - 30, 25, 3, 3, "F");

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    const highlightText = `Dengan investasi ${formatCurrency(
      results.totalInvestment
    )} selama ${
      results.timeframeMonths
    } bulan, potensi ROI Anda adalah ${results.roiMultiple.toFixed(
      1
    )}x lipat dari investasi.`;
    const splitHighlight = doc.splitTextToSize(highlightText, pageWidth - 40);
    doc.text(splitHighlight, pageWidth / 2, yPos + 10, { align: "center" });

    // Disclaimer
    yPos += 35;
    doc.setFontSize(8);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(...grayColor);
    const disclaimer =
      "*Proyeksi ini berdasarkan asumsi pertumbuhan traffic yang konsisten. Hasil aktual dapat bervariasi tergantung berbagai faktor.";
    const splitDisclaimer = doc.splitTextToSize(disclaimer, pageWidth - 30);
    doc.text(splitDisclaimer, 15, yPos);

    // Footer
    const footerY = doc.internal.pageSize.getHeight() - 15;
    doc.setFillColor(...primaryColor);
    doc.rect(0, footerY - 5, pageWidth, 20, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text(
      "ROI Calculator by Creativism Digital Marketing | https://creativism.id",
      pageWidth / 2,
      footerY + 3,
      { align: "center" }
    );

    // Generate PDF buffer
    const pdfBuffer = doc.output("arraybuffer");

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="ROI-Proyeksi-SEO.pdf"`,
      },
    });
  } catch (error) {
    console.error("PDF generation error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to generate PDF" },
      { status: 500 }
    );
  }
}
