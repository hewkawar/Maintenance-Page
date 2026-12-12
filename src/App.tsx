import { useEffect } from 'react'
import TrafficCone from './assets/traffic-cone.png'

function App() {
  useEffect(() => {
    if (window.location.pathname !== "/") {
      window.location.href = "/"
    }
  }, []);

  const hostname = window.location.hostname.toLowerCase()

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100">
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md text-center">
          <img
            src={TrafficCone}
            alt=""
            className="mx-auto h-32 w-32 sm:h-40 sm:w-40 object-contain"
          />

          <div
            role="status"
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-sm text-zinc-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-yellow-500 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-500" />
            </span>
            Scheduled maintenance
          </div>

          <h1 className="mt-6 text-3xl sm:text-4xl font-semibold tracking-tight text-balance">
            We’ll be right back
          </h1>

          <p className="mt-4 text-zinc-400 text-balance leading-relaxed">
            <span className="font-medium text-zinc-200 break-all">{hostname}</span> is
            temporarily down while we make some improvements. Thanks for your patience.
          </p>
        </div>
      </main>

      <footer className="border-t border-zinc-900 px-6 py-5 text-sm text-zinc-500 flex flex-col sm:flex-row items-center justify-center gap-x-3 gap-y-1">
        <p>
          Powered by Zoana
        </p>
        <span aria-hidden className="hidden sm:inline text-zinc-700">·</span>
        <p>&copy; HewkawAr {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default App
