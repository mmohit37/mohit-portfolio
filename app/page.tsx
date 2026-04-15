import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Games", href: "/games" },
];

export default function Home() {
  return (
    <>
      {/* Fixed Navbar */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-black/30 border-b border-white/5">
        <nav
          className="relative w-full px-8 h-16 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo — true top-left */}
          <span className="text-white font-semibold tracking-tight text-sm select-none shrink-0 z-10">
            Mohit<span className="text-cyan-400">.</span>
          </span>

          {/* Nav links — absolutely centered relative to full navbar width */}
          <ul className="
            hidden md:flex items-center gap-6
            absolute left-1/2 -translate-x-1/2
            whitespace-nowrap
          ">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="
                    relative px-2 py-1 text-xl tracking-wide text-gray-300 rounded
                    cursor-pointer hover:text-cyan-400 transition-colors duration-200
                    focus-visible:outline focus-visible:outline-2
                    focus-visible:outline-offset-2 focus-visible:outline-cyan-400
                    group
                  "
                >
                  {label}
                  <span
                    className="
                      absolute bottom-0 left-2 right-2 h-px bg-cyan-400
                      scale-x-0 group-hover:scale-x-100
                      transition-transform duration-300 origin-left rounded-full
                    "
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile nav links — wrappable row below md */}
          <ul className="flex md:hidden items-center gap-3 flex-wrap justify-end">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="
                    relative px-2 py-1 text-sm text-gray-300 rounded
                    cursor-pointer hover:text-cyan-400 transition-colors duration-200
                    focus-visible:outline focus-visible:outline-2
                    focus-visible:outline-offset-2 focus-visible:outline-cyan-400
                    group
                  "
                >
                  {label}
                  <span
                    className="
                      absolute bottom-0 left-2 right-2 h-px bg-cyan-400
                      scale-x-0 group-hover:scale-x-100
                      transition-transform duration-300 origin-left rounded-full
                    "
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Page */}
      <main className="relative min-h-screen bg-[#0b0f14] text-white flex flex-col items-center justify-center overflow-hidden pt-14">

        {/* Radial gradient background */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, #0d1a2b 0%, #0b0f14 70%)",
          }}
          aria-hidden="true"
        />

        {/* Glow blob — top-left */}
        <div
          className="absolute -z-10 w-[480px] h-[480px] max-w-[80vw] max-h-[80vw] rounded-full opacity-[0.12] blur-[120px] bg-cyan-400 top-[-15%] left-[-10%] pointer-events-none"
          aria-hidden="true"
        />

        {/* Glow blob — bottom-right */}
        <div
          className="absolute -z-10 w-[400px] h-[400px] max-w-[70vw] max-h-[70vw] rounded-full opacity-[0.10] blur-[100px] bg-cyan-500 bottom-[-10%] right-[-8%] pointer-events-none"
          aria-hidden="true"
        />

        {/* Hero content */}
        <h1 className="text-5xl font-bold tracking-tight text-center px-4">
          <span className="text-white">Mohit</span>{" "}
          <span className="text-cyan-400 drop-shadow-[0_0_8px_#00f0ff]">
            Mohanraj
          </span>
        </h1>

        <p className="mt-4 text-gray-400 text-lg text-center px-4">
          Computer Engineering Student | AI Systems Builder
        </p>

        <div className="mt-8 flex flex-wrap gap-4 justify-center px-4">
          {/* Primary — Resume */}
          <button
            className="
              px-6 py-3 rounded-lg font-semibold cursor-pointer
              bg-transparent border border-cyan-400 text-cyan-400
              hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_20px_#00f0ff]
              transition-all duration-300
              focus-visible:outline focus-visible:outline-2
              focus-visible:outline-offset-2 focus-visible:outline-cyan-400
            "
          >
            Resume
          </button>

          {/* Secondary — Contact Me */}
          <button
            className="
              px-6 py-3 rounded-lg cursor-pointer
              border border-cyan-400/50 text-gray-300
              hover:border-cyan-400 hover:text-cyan-400
              hover:shadow-[0_0_12px_rgba(0,240,255,0.2)]
              transition-all duration-300
              focus-visible:outline focus-visible:outline-2
              focus-visible:outline-offset-2 focus-visible:outline-cyan-400
            "
          >
            Contact Me
          </button>
        </div>

      </main>
    </>
  );
}
