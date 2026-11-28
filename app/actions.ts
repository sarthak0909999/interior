"use server";

import { readEnquiry, validateEnquiry } from "@/lib/enquiry";

export type EnquiryResult = {
  ok: boolean;
  message: string;
};

export async function submitEnquiry(formData: FormData): Promise<EnquiryResult> {
  const enquiry = readEnquiry(formData);
  const errors = validateEnquiry(enquiry);

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      message: "Check the required fields and try again.",
    };
  }

  const webhookUrl = process.env.STUDIO_ENQUIRY_WEBHOOK_URL;

  if (!webhookUrl) {
    return {
      ok: false,
      message:
        "No enquiry backend is configured. Set STUDIO_ENQUIRY_WEBHOOK_URL on the server to deliver enquiries.",
    };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...enquiry,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        message: "The enquiry backend returned an error. Please try again.",
      };
    }

    return {
      ok: true,
      message: "Enquiry sent. Thank you — the studio will be in touch.",
    };
  } catch {
    return {
      ok: false,
      message: "The enquiry backend could not be reached. Please try again.",
    };
  }
}
