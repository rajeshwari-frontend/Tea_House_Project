import { GiTeapot } from "react-icons/gi";

export default function LoginForm({ onLogin }) {
  return (
    <main className="grid min-h-screen place-items-center bg-tea-deep px-5 py-12 text-tea-cream">
      <section className="w-full max-w-md rounded-2xl border border-white/10 bg-[#151612] p-6 shadow-2xl shadow-black/40 sm:p-10">
        <div className="mb-8 text-center">
          <GiTeapot aria-hidden="true" className="mx-auto text-5xl text-tea-orange" />
          <p className="mt-3 font-serif text-2xl font-semibold text-tea-orange-light">Tea House</p>
          <h1 className="mt-2 text-sm font-medium text-[#bdb4a7]">Admin sign in</h1>
        </div>

        <form
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            onLogin();
          }}
        >
          <label className="block text-sm font-medium text-[#e9e2d7]">
            Email
            <input
              type="email"
              autoComplete="username"
              placeholder="you@example.com"
            className="mt-2 w-full rounded-lg border border-white/10 bg-tea-panel px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#817a70] focus:border-tea-orange"
            />
          </label>

          <label className="block text-sm font-medium text-[#e9e2d7]">
            Password
            <input
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
            className="mt-2 w-full rounded-lg border border-white/10 bg-tea-panel px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#817a70] focus:border-tea-orange"
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-lg bg-tea-orange px-4 py-3 text-sm font-bold text-[#17140f] transition hover:bg-tea-orange-light"
          >
            Sign in
          </button>
        </form>
      </section>
    </main>
  );
}
