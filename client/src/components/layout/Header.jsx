function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-semibold text-gray-800">Inventory Manager</h1>
        <div className="flex items-center gap-4">
          <button className="text-gray-600 hover:text-gray-800">
            Profile
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;

