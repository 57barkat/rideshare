export function validateLoginForm({ email, password }: { email: string; password: string }) {
  const errors: { email?: string; password?: string } = {};
  if (!email) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Invalid email format";
  if (!password) errors.password = "Password is required";
  else if (password.length < 6) errors.password = "Password must be at least 6 characters";
  return errors;
}

export function validateRegisterForm(fields: {
  email: string;
  password: string;
  confirmPassword: string;
  name: string;
  phoneNumber: string;
  address: string;
  zipcode: string;
}) {
  const errors: { [key: string]: string } = {};
  if (!fields.name) errors.name = "Name is required";
  if (!fields.email) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = "Invalid email format";
  if (!fields.password) errors.password = "Password is required";
  else if (fields.password.length < 6) errors.password = "Password must be at least 6 characters";
  if (!fields.confirmPassword) errors.confirmPassword = "Confirm password is required";
  else if (fields.password !== fields.confirmPassword) errors.confirmPassword = "Passwords do not match";
  if (!fields.phoneNumber) errors.phoneNumber = "Phone number is required";
  else if (!/^\+?\d{7,15}$/.test(fields.phoneNumber)) errors.phoneNumber = "Invalid phone number";
  if (!fields.address) errors.address = "Address is required";
  if (!fields.zipcode) errors.zipcode = "Zipcode is required";
  else if (!/^\d{4,10}$/.test(fields.zipcode)) errors.zipcode = "Invalid zipcode";
  return errors;
}
