import Input from "../../ui/Input";

export default function StepPersonal({ form, setForm, next }: any) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Personal Info</h2>

      <Input
        label="Full Name"
        value={form.name}
        onChange={(v) => setForm({ ...form, name: v })}
      />

      <Input
        label="Email"
        value={form.email}
        onChange={(v) => setForm({ ...form, email: v })}
      />

      <Input
        label="Mobile Number"
        value={form.mobile}
        onChange={(v) => setForm({ ...form, mobile: v })}
      />

      <Input
        label="Password"
        type="password"
        value={form.password}
        onChange={(v) => setForm({ ...form, password: v })}
      />

      <Input
        label="Confirm Password"
        type="password"
        value={form.confirmPassword}
        onChange={(v) => setForm({ ...form, confirmPassword: v })}
      />

      <button
        onClick={next}
        className="w-full bg-black text-white py-3 rounded-xl"
      >
        Next
      </button>
    </div>
  );
}