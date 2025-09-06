export default function NotFound() {
  return (
    <div className="flex flex-col gap-6 justify-center items-center h-full">
      <h1 className="text-6xl">404</h1>
      <p className="text-2xl">The item you requested was not found</p>
      {/* This link redirect to todo page */}
      <a className="px-5 py-2.5 rounded-md bg-gray-200">Go to Todo Page</a>
    </div>
  );
}
