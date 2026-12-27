"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import courses from "@/content/courses.json";
import { sendEnquiry } from "@/lib/emailjs";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().regex(/^(?:\+91[-\s]?|91[-\s]?|0)?[6-9]\d{9}$/, "Enter a valid Indian mobile number."),
  course: z.string().optional(),
  batch: z.string().optional(),
  subject: z.string().trim(),
  message: z.string().trim(),
  consent: z.boolean().refine((value) => value, "Consent is required."),
  website: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

export function ContactForm({ initialCourse = "" }: { initialCourse?: string }) {
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name:"", email:"", phone:"", course:initialCourse, batch:"", subject:"", message:"", consent:false, website:"" },
  });

  async function submit(values: FormValues) {
    if (values.website) return;
    setStatus("loading");
    setErrorMessage("");
    try {
      await sendEnquiry({
        student_name: values.name,
        student_email: values.email,
        student_phone: values.phone,
        course_interest: values.course || "General enquiry",
        preferred_batch: values.batch || "Not specified",
        subject: values.subject,
        message: values.message,
        page_url: window.location.href,
        submitted_at: new Date().toISOString(),
      });
      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "The enquiry could not be sent. Please try again.");
    }
  }

  return (
    <form className="contact-form" onSubmit={form.handleSubmit(submit)} noValidate>
      <div className="form-grid">
        <label>Full Name *<input {...form.register("name")} autoComplete="name" /><span className="field-error">{form.formState.errors.name?.message}</span></label>
        <label>Email Address *<input type="email" {...form.register("email")} autoComplete="email" /><span className="field-error">{form.formState.errors.email?.message}</span></label>
        <label>Mobile Number *<input type="tel" {...form.register("phone")} autoComplete="tel" /><span className="field-error">{form.formState.errors.phone?.message}</span></label>
        <label>Course Interested In<select {...form.register("course")}><option value="">Select a course</option>{courses.filter((course) => course.published).map((course) => <option key={course.slug} value={course.title}>{course.title}</option>)}</select></label>
        <label>Preferred Batch<input {...form.register("batch")} placeholder="Morning, evening or online" /></label>
        <label>Subject<input {...form.register("subject")} /></label>
      </div>
      <label>Message<textarea rows={5} {...form.register("message")} /></label>
      <div className="honeypot" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" {...form.register("website")} /></label></div>
      <label className="consent"><input type="checkbox" {...form.register("consent")} /><span>I agree to the <a href="/privacy-policy">Privacy Policy</a>.</span></label>
      <span className="field-error">{form.formState.errors.consent?.message}</span>
      {status === "success" && <p className="form-status success" role="status">Thank you. Your enquiry has been sent successfully.</p>}
      {status === "error" && <p className="form-status error" role="alert">{errorMessage}</p>}
      <button className="button" type="submit" disabled={status === "loading"}>{status === "loading" ? "Sending..." : "Send Enquiry"}</button>
    </form>
  );
}
