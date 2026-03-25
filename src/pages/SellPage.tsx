import SellForm from '../components/sell/SellForm';

export default function SellPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Продать недвижимость</h1>
        <p className="text-gray-500 max-w-lg mx-auto">
          Заполните форму, и ваше объявление будет опубликовано после проверки модератором
        </p>
      </div>
      <SellForm />
    </div>
  );
}
