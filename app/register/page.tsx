import RegisterForm from "@/components/RegisterForm"

export default function Register() {
  return (
    <div className="flex items-center justify-center h-screen bg-transparent">
      <div className="glass-card p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-semibold mb-4 text-center">Register</h2>
        <RegisterForm />
      </div>
    </div>
  )
}
