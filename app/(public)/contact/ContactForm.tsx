"use client";

import React, { useState } from "react";
import { useToast } from "@/components/Toast";
import { saveContactSubmission } from "./actions";

export default function ContactForm() {
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    projectDescription: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formSubmitUrl = process.env.NEXT_PUBLIC_FORMSUBMIT_URL;
    if (!formSubmitUrl) {
      showToast("error", "Contact form is not configured. Please try again later.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(formSubmitUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ...formData,
            _captcha: false,
            _template: "table",
          }),
        }
      );

      const data = await response.json();

      if (data.success === "true") {
        // Also save to database for record keeping
        await saveContactSubmission(formData);

        showToast("success", "Your message has been sent successfully!");

        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          subject: "",
          projectDescription: "",
        });
      } else {
        throw new Error(data.message || "Submission failed");
      }
    } catch (error) {
      console.error("FormSubmit error:", error);
      showToast("error", "Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative max-w-md mx-auto p-6 bg-card text-card-foreground rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Contact</h2>

      {/* Loading Overlay */}
      {isSubmitting && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm rounded-lg">
          <div className="flex items-center gap-3 bg-background px-5 py-4 rounded-xl shadow-lg animate-fade-in">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <span className="text-sm font-medium">Sending…</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-2">
        {[
          { name: "firstName", label: "First Name" },
          { name: "lastName", label: "Last Name" },
          { name: "email", label: "Email", type: "email" },
          { name: "phone", label: "Phone Number", type: "tel" },
          { name: "subject", label: "Subject" },
        ].map((field) => (
          <div
            key={field.name}
            className={`flex flex-col ${
              ["email", "phone", "subject"].includes(field.name)
                ? "col-span-2"
                : "col-span-1"
            }`}
          >
            <label htmlFor={field.name} className="text-sm font-medium">
              {field.label}
            </label>
            <input
              type={field.type || "text"}
              id={field.name}
              name={field.name}
              value={(formData as any)[field.name]}
              onChange={handleChange}
              className="mt-1 p-2 border rounded-md"
              required
              disabled={isSubmitting}
            />
          </div>
        ))}

        <div className="flex flex-col col-span-2">
          <label htmlFor="projectDescription" className="text-sm font-medium">
            Project Description
          </label>
          <textarea
            id="projectDescription"
            name="projectDescription"
            value={formData.projectDescription}
            onChange={handleChange}
            rows={4}
            className="mt-1 p-2 border rounded-md"
            required
            disabled={isSubmitting}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="col-span-2 w-full bg-primary text-primary-foreground p-2 rounded-md hover:opacity-90 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Sending…" : "Submit"}
        </button>
      </form>
    </div>
  );
}
