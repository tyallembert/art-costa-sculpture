// app/login/page.tsx
import { login } from './actions'

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-background to-muted">
      <div className="w-full max-w-md bg-card text-card-foreground shadow-lg rounded-2xl p-8 border border-border">
        <h1 className="text-3xl font-bold text-center mb-6">Login</h1>
        <form className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-muted-foreground mb-1"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full px-4 py-2 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary focus:outline-none transition"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-muted-foreground mb-1"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full px-4 py-2 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary focus:outline-none transition"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              formAction={login}
              className="w-full py-2.5 rounded-md bg-primary text-primary-foreground font-semibold hover:opacity-90 transition"
            >
              Log in
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}
