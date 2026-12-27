import emailjs from "@emailjs/browser";

export interface EnquiryTemplateParams extends Record<string, unknown> {
  student_name: string;
  student_email: string;
  student_phone: string;
  course_interest: string;
  preferred_batch: string;
  subject: string;
  message: string;
  page_url: string;
  submitted_at: string;
}

export async function sendEnquiry(params: EnquiryTemplateParams) {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error("EmailJS is not configured yet.");
  }

  return emailjs.send(serviceId, templateId, params, { publicKey });
}
