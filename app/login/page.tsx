export default function LoginPage({
  searchParams,
}: {
  searchParams: { from?: string; error?: string }
}) {
  const from = searchParams.from ?? '/'
  const hasError = searchParams.error === '1'

  return (
    <main className="min-h-screen bg-brand-navy flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Wordmark */}
        <div className="text-center mb-10">
          <span className="text-white font-black text-2xl tracking-tighter block">
            TRADE JUMPSTART
          </span>
          <span className="text-white/40 text-xs font-medium tracking-wide uppercase mt-1 block">
            Powered by Checkatrade
          </span>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-lg p-8">
          <h1 className="text-white font-bold text-xl mb-2">Private preview</h1>
          <p className="text-white/50 text-sm mb-8">
            Enter the access password to continue.
          </p>

          <form action="/api/auth/login" method="POST" className="space-y-4">
            <input type="hidden" name="from" value={from} />
            <div>
              <label htmlFor="password" className="block text-white/70 text-sm font-medium mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoFocus
                required
                className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 rounded px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand-coral focus:border-transparent"
                placeholder="Enter access password"
              />
            </div>
            {hasError && (
              <p className="text-red-400 text-sm bg-red-400/10 rounded px-3 py-2">
                Incorrect password. Try again.
              </p>
            )}
            <button
              type="submit"
              className="w-full bg-brand-coral hover:bg-brand-coral-dark text-white font-semibold py-3 rounded text-base transition-colors"
            >
              Enter site
            </button>
          </form>
        </div>

        <p className="text-white/20 text-xs text-center mt-6">
          This site is in private preview. Contact the team for access.
        </p>
      </div>
    </main>
  )
}
