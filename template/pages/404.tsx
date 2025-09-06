export default function NotFound() {
  return (
    <div className="flex flex-col gap-6 justify-center items-center h-full min-h-screen">
      <h1 className="text-6xl">404</h1>
      <p className="text-2xl">This page was not found</p>
      {/* redirect to home page if click */}
      <a className="px-5 py-2.5 rounded-md bg-gray-200">Go to Home Page</a>
    </div>
  );
}
