"use client";

import { useState } from "react";
import StepPersonal from "./steps/StepPersonal";
import StepKYC from "./steps/StepKYC";
import StepBank from "./steps/StepBank";


export default function RegisterForm() {
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    aadhar: "",
    pan: "",
    bankAccount: "",
    ifsc: "",
    password: "",
    confirmPassword: "",
  });

  const next = () => setStep((s) => s + 1);
  const prev = () => setStep((s) => s - 1);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl">
      {/* Progress */}
      <div className="flex justify-between mb-6 text-sm">
        <span className={step >= 1 ? "font-bold" : ""}>Personal</span>
        <span className={step >= 2 ? "font-bold" : ""}>KYC</span>
        <span className={step >= 3 ? "font-bold" : ""}>Bank</span>
      </div>

      {step === 1 && (
        <StepPersonal form={form} setForm={setForm} next={next} />
      )}

      {step === 2 && (
        <StepKYC form={form} setForm={setForm} next={next} prev={prev} />
      )}

      {step === 3 && (
        <StepBank form={form} setForm={setForm} prev={prev} />
      )}
    </div>
  );
}