const End = () => {
  return (
    <div id="footer" dir="rtl" className="flex flex-row gap-40 bg-gray-500 text-white p-4">
      <div className="flex flex-row items-center gap-2">
        <img className="h-5 object-contain" src="src/images/location.png" />
        <p>تهران-بازار بزرگ- پلاک ۲۰۲۰</p>
      </div>

      <div className="flex flex-row items-center gap-2">
        <img className="h-5 object-contain" src="src/images/call.png" />
        <p>02173383837</p>
      </div>

      <div className="flex flex-row items-center gap-2">
        <img className="h-5 object-contain" src="src/images/time.png" />
        <p>از شنبه تا چهارشنبه در خدمت شما بزرگواران هستیم</p>
      </div>
    </div>
  );
};

export default End;
