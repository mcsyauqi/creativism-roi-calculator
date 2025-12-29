import { NextRequest, NextResponse } from "next/server";
import { FormData, ROIResults, LeadData } from "@/lib/types";
import { SEO_PACKAGES } from "@/lib/constants";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { formData, results } = body as {
      formData: FormData;
      results: ROIResults;
    };

    // Get package name
    const selectedPackage =
      formData.selectedPackage === "custom"
        ? `Custom (${formData.customInvestment})`
        : SEO_PACKAGES.find((p) => p.id === formData.selectedPackage)?.name ||
          formData.selectedPackage;

    // Prepare lead data for Zapier
    const leadData: LeadData = {
      timestamp: new Date().toISOString(),
      email: formData.email,
      name: formData.name || "-",
      company: formData.company || "-",
      whatsapp: formData.whatsapp || "-",
      currentTraffic: formData.currentTraffic,
      conversionRate: formData.conversionRate,
      averageOrderValue: formData.averageOrderValue,
      targetGrowth: formData.targetGrowth,
      selectedPackage: selectedPackage,
      projectedROI: Math.round(results.roiPercentage * 100) / 100,
      source: "ROI Calculator",
    };

    // Send to Zapier webhook
    const webhookUrl = process.env.ZAPIER_WEBHOOK_URL;

    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(leadData),
      });

      if (!response.ok) {
        console.error("Zapier webhook error:", await response.text());
      }
    } else {
      console.log("Zapier webhook URL not configured. Lead data:", leadData);
    }

    return NextResponse.json({
      success: true,
      message: "Lead captured successfully",
    });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process lead" },
      { status: 500 }
    );
  }
}
