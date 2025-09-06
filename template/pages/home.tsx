export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8">
      {/* Insert logo image (width=120, height=120) */}
      <h1 className="text-4xl">The best simple todo list for you. Join us!</h1>
      {/* Modify navigation (redirect to dashboard page) */}
      <a className="rounded-lg bg-gray-200 px-5 py-2.5">Get&apos;s Start</a>
    </div>
  );
}
