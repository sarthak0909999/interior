export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  description: string;
};

export type EnquiryField = keyof Enquiry;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function readString(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

export function readEnquiry(formData: FormData): Enquiry {
  return {
    name: readString(formData.get("name")),
    email: readString(formData.get("email")),
    phone: readString(formData.get("phone")),
    projectType: readString(formData.get("projectType")),
    budget: readString(formData.get("budget")),
    description: readString(formData.get("description")),
  };
}

export function validateEnquiry(values: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (!values.name) errors.name = "Enter your name.";
  if (!values.email) {
    errors.email = "Enter your email address.";
  } else if (!emailPattern.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.projectType) errors.projectType = "Select a project type.";
  if (!values.budget) errors.budget = "Select a budget range.";
  if (!values.description) errors.description = "Tell us about your project.";
  if (values.description.length > 5000) errors.description = "Keep the project description under 5000 characters.";

  return errors;
}
