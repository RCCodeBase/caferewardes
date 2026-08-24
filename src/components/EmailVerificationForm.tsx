import React from "react";
import InputField from "./InputField";

export interface UserFormValues {
  name: string;
  email: string;
  phoneNumber: string;
}

interface EmailVerificationFormProps {
  values: UserFormValues;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}

const EmailVerificationForm: React.FC<EmailVerificationFormProps> = ({
  values,
  onChange,
  disabled,
}) => {
  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">Enter your Email</h2>
        <p className="text-gray-500 mt-2">
          We'll send a 6-digit code to verify your email
        </p>
      </div>

      <div className="space-y-4">
        <InputField
          label="Name"
          name="name"
          value={values.name}
          onChange={onChange}
          disabled={disabled}
          required
        />
        <InputField
          label="Email"
          type="email"
          name="email"
          value={values.email}
          onChange={onChange}
          disabled={disabled}
          required
        />
        <InputField
          label="Phone Number"
          type="tel"
          name="phoneNumber"
          value={values.phoneNumber}
          onChange={onChange}
          disabled={disabled}
          required
        />
      </div>
    </div>
  );
};

export default EmailVerificationForm;
