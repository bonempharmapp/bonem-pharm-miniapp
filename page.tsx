export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-green-600 text-white p-5 rounded-b-3xl shadow-lg">
        <h1 className="text-3xl font-bold">Bonem Pharm</h1>
        <p className="text-green-100">Litsenziyalangan dorixona</p>

        <div className="mt-5">
          <input
            type="text"
            placeholder="Dori, vitamin yoki mahsulot qidiring..."
            className="w-full rounded-xl p-3 text-black outline-none"
          />
        </div>
      </div>

      {/* AI Farmatsevt */}
      <div className="m-5 rounded-3xl bg-green-500 p-6 text-white shadow-xl">
        <h2 className="text-2xl font-bold">🤖 AI Farmatsevt</h2>
        <p className="mt-2">
          Sun'iy intellekt sizga eng mos dorini topishga yordam beradi.
        </p>

        <button className="mt-5 rounded-xl bg-white px-6 py-3 font-semibold text-green-600">
          Suhbatni boshlash
        </button>
      </div>

      {/* Xizmatlar */}
      <div className="grid grid-cols-3 gap-4 px-5">
        <div className="rounded-2xl bg-white p-5 text-center shadow">
          🚚
          <p className="mt-2 text-sm">Tez yetkazish</p>
        </div>

        <div className="rounded-2xl bg-white p-5 text-center shadow">
          🛡️
          <p className="mt-2 text-sm">Sifat kafolati</p>
        </div>

        <div className="rounded-2xl bg-white p-5 text-center shadow">
          ⏰
          <p className="mt-2 text-sm">24/7 xizmat</p>
        </div>
      </div>

      {/* Pastki menyu */}
      <nav className="fixed bottom-0 flex w-full justify-around border-t bg-white p-4">
        <button>🏠</button>
        <button>🔍</button>
        <button>🛒</button>
        <button>📦</button>
        <button>👤</button>
      </nav>
    </main>
  );
}