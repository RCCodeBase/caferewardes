import React from "react";
import InputField from "./InputField";

const EmailVerificationForm: React.FC = () => {
  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">Enter your Email</h2>
        <p className="text-gray-500 mt-2">
          We'll send a 6-digit code to verify your email
        </p>
      </div>

      <div className="space-y-4">
        <InputField label="Name" />
        <InputField label="Email" type="email" />
        <InputField label="Phone Number" type="tel" />
      </div>
    </div>
  );
};

export default EmailVerificationForm;
