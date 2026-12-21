import React, { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  projectLocation: "",
  estimatedBudget: "",
  startDate: "",
  preferredContact: "",
  projectDetails: "",
};

export function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSuccess("");
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setSuccess("");
    setError("");
    setErrors({});

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || result?.ok !== true) {
        setErrors(result?.errors || {});

        setError(
          result?.error ||
            "We could not send your enquiry. Please try again."
        );

        return;
      }

      setSuccess(
        "Thank you! Your enquiry has been submitted successfully."
      );

      setFormData(initialForm);
    } catch {
      setError(
        "We could not confirm your enquiry. Please check your connection."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 outline-none transition focus:border-black";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-800";

  const fieldError = (name) =>
    errors[name] ? (
      <p className="mt-1 text-sm text-red-600">
        {errors[name]}
      </p>
    ) : null;

  return (
    <main className="min-h-screen bg-[#faf9f6] px-6 py-24 md:px-12 lg:px-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-5">

        {/* Contact information */}

        <section className="lg:col-span-2">
          <h1 className="mb-6 text-4xl font-medium leading-tight text-gray-900 md:text-6xl">
            Let’s Start a Conversation.
          </h1>

          <p className="mb-12 text-lg leading-relaxed text-gray-600">
            Have a project in mind? Connect with our team to
            discuss your vision, explore possibilities and take
            the first step towards bringing your ideas to life.
          </p>

          <div className="space-y-8">
            <div>
              <p className="mb-2 text-sm text-gray-500">
                Email
              </p>

              <a
                href="mailto:roopashree.ark@gmail.com"
                className="break-all text-lg text-gray-900 hover:underline"
              >
                roopashree.ark@gmail.com
              </a>
            </div>

            <div>
              <p className="mb-2 text-sm text-gray-500">
                Phone
              </p>

              <a
                href="tel:+917625091045"
                className="text-lg text-gray-900 hover:underline"
              >
                +91 7625 091 045
              </a>
            </div>
          </div>
        </section>

        {/* Project enquiry form */}

        <section className="lg:col-span-3">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-gray-500">
            Project Enquiry
          </p>

          <h2 className="mb-10 text-3xl font-medium text-gray-900 md:text-5xl">
            Tell Us About Your Project.
          </h2>

          <form
            onSubmit={handleSubmit}
            aria-busy={loading}
          >
            <fieldset
              disabled={loading}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {/* Name */}

              <div>
                <label htmlFor="name" className={labelClass}>
                  Your Name *
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                  maxLength={254}
                  required
                  className={inputClass}
                />

                {fieldError("name")}
              </div>

              {/* Email */}

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email Address *
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  className={inputClass}
                />

                {fieldError("email")}
              </div>

              {/* Phone */}

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone Number *
                </label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  required
                  className={inputClass}
                />

                {fieldError("phone")}
              </div>

              {/* Project type */}

              <div>
                <label
                  htmlFor="projectType"
                  className={labelClass}
                >
                  Project Type *
                </label>

                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="">Select an option</option>
                  <option>Residential Design</option>
                  <option>Commercial Design</option>
                  <option>Architectural Design</option>
                  <option>Spatial Planning</option>
                  <option>Interior Architecture</option>
                  <option>Interior Design</option>
                  <option>Event Design</option>
                  <option>Other</option>
                </select>

                {fieldError("projectType")}
              </div>

              {/* Location */}

              <div>
                <label
                  htmlFor="projectLocation"
                  className={labelClass}
                >
                  Project Location *
                </label>

                <input
                  id="projectLocation"
                  type="text"
                  name="projectLocation"
                  value={formData.projectLocation}
                  onChange={handleChange}
                  placeholder="Enter project location"
                  maxLength={254}
                  required
                  className={inputClass}
                />

                {fieldError("projectLocation")}
              </div>

              {/* Budget */}

              <div>
                <label
                  htmlFor="estimatedBudget"
                  className={labelClass}
                >
                  Estimated Budget
                </label>

                <select
                  id="estimatedBudget"
                  name="estimatedBudget"
                  value={formData.estimatedBudget}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select an option</option>
                  <option>Below ₹10 Lakhs</option>
                  <option>₹10–25 Lakhs</option>
                  <option>₹25–50 Lakhs</option>
                  <option>₹50 Lakhs–1 Crore</option>
                  <option>Above ₹1 Crore</option>
                  <option>To be discussed</option>
                </select>
              </div>

              {/* Start date */}

              <div>
                <label
                  htmlFor="startDate"
                  className={labelClass}
                >
                  Expected Start Date
                </label>

                <input
                  id="startDate"
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* Preferred contact */}

              <div>
                <label
                  htmlFor="preferredContact"
                  className={labelClass}
                >
                  Preferred Contact Method
                </label>

                <select
                  id="preferredContact"
                  name="preferredContact"
                  value={formData.preferredContact}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select an option</option>
                  <option>WhatsApp</option>
                  <option>Phone</option>
                  <option>Email</option>
                </select>
              </div>

              {/* Project details */}

              <div className="md:col-span-2">
                <label
                  htmlFor="projectDetails"
                  className={labelClass}
                >
                  Project Details *
                </label>

                <textarea
                  id="projectDetails"
                  name="projectDetails"
                  value={formData.projectDetails}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  rows={5}
                  maxLength={6000}
                  required
                  className={inputClass}
                />

                {fieldError("projectDetails")}
              </div>

              {/* Submit button */}

              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-black px-8 py-4 text-sm uppercase tracking-[0.15em] text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "SENDING..." : "SEND ENQUIRY"}
                </button>
              </div>
            </fieldset>

            {success && (
              <div
                role="status"
                className="mt-5 rounded-lg border border-green-200 bg-green-50 p-4 text-green-700"
              >
                {success}
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700"
              >
                {error}
              </div>
            )}
          </form>
        </section>
      </div>
    </main>
  );
}

export default Contact;
