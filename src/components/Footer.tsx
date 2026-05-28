export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="font-display font-bold text-xl tracking-tight text-slate-900">
          Bud<span className="text-indigo-600">.</span>
        </span>
        <p className="text-slate-500 text-sm text-center">
          &copy; {new Date().getFullYear()} Ditetapkan dengan antusiasme di studio kreatif. Seluruh hak cipta dilindungi.
        </p>
        <div className="flex gap-4">
          <a href="mailto:hello@example.com" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
            Kirim Pesan
          </a>
        </div>
      </div>
    </footer>
  );
}
