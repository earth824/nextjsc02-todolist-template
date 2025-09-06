export default function Header() {
  return (
    <header className="flex justify-between items-center px-10 py-6 bg-white shadow">
      {/* redirect to home page if clicking logo or application name */}
      <div className="flex items-center gap-10">
        {/* Insert logo image here (width=48,height=48) */}
        <h1 className="font-medium text-2xl text-blue-500">Basic Todo</h1>
      </div>

      <nav className="flex gap-3">
        {/* This link below redirect to dashboard page */}
        <a className="hover:bg-gray-100 px-5 py-2.5 rounded-md">Dashboard</a>
        {/* This link below redirect to todo page */}
        <a className="hover:bg-gray-100 px-5 py-2.5 rounded-md">Todo</a>
      </nav>
    </header>
  );
}
