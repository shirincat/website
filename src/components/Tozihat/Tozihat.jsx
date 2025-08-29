const Tozihat = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-20 p-4 text-center md:text-right">
      <div className="flex flex-col items-center md:items-start gap-2">
        <img className="h-20 w-20" src="src/images/dress.png" alt="لباس" />
        <h1 className="text-sm md:text-lg font-medium">
          فروشگاه شیرین از سال ۱۰۸۰ مشغول به کار است، با تنوع بی‌نظیر اجناس
        </h1>
      </div>

      <div className="flex flex-col items-center md:items-start gap-2">
        <img className="h-20 w-20" src="src/images/takhfif.jpg" alt="تخفیف" />
        <h1 className="text-sm md:text-lg font-medium">
          با قیمت‌هایی باور نکردنی، با ما همراه باشید
        </h1>
      </div>
    </div>
  );
};

export default Tozihat;
