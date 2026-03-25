export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold text-white">Alif</span>
            </div>
            <p className="text-sm">
              Платформа для покупки и продажи недвижимости.
              Найдите свой идеальный дом.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Навигация</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-white transition-colors">Каталог</a></li>
              <li><a href="/sell" className="hover:text-white transition-colors">Продать недвижимость</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Контакты</h3>
            <ul className="space-y-2 text-sm">
              <li>info@alif-realty.tj</li>
              <li>+992 900 00 00 00</li>
              <li>г. Душанбе, ул. Рудаки 1</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          &copy; {new Date().getFullYear()} Alif Недвижимость. Все права защищены.
        </div>
      </div>
    </footer>
  );
}
