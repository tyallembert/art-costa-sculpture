"use client";

import React, { useState } from "react";
import { sendContactEmail } from "./actions";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    projectDescription: "",
  });

  const [status, setStatus] = useState<{ type: "success" | "error" | null; message: string }>({
    type: null,
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: null, message: "" });

    const result = await sendContactEmail(formData);

    if (result.success) {
      setStatus({ type: "success", message: "Your message has been sent successfully!" });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        projectDescription: "",
      });
    } else {
      setStatus({ type: "error", message: "Something went wrong. Please try again later." });
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-card text-card-foreground rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Contact</h2>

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
              ["email", "phone", "subject"].includes(field.name) ? "col-span-2" : "col-span-1"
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
          />
        </div>

        <button
          type="submit"
          className="col-span-2 w-full bg-primary text-primary-foreground p-2 rounded-md hover:opacity-90 transition"
        >
          Submit
        </button>
      </form>

      {status.message && (
        <p
          className={`mt-4 text-center font-medium ${
            status.type === "success" ? "text-green-600" : "text-red-600"
          }`}
        >
          {status.message}
        </p>
      )}
    </div>
  );
};