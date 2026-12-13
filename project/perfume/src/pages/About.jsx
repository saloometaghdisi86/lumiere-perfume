
export default function About() {
  const features = [
    {
      icon: 'fa-headset',
      title: 'پشتیبانی ۲۴ ساعته',
    },
    {
      icon: 'fa-truck-fast',
      title: 'ارسال سریع',
    },
    {
      icon: 'fa-tag',
      title: 'قیمت مناسب',
    },
    {
      icon: 'fa-gem',
      title: 'تنوع رایحه‌ها',
    },
    {
      icon: 'fa-shield-halved',
      title: 'تضمین اصالت کالا',
    },
  ];

  return (
    <div className="about-page">

      {/* معرفی لومیر */}
      <section className="about-intro">

        <div className="about-image">
          <img src="/pimg/p2.jpeg" alt="عطر لومیر" />
        </div>

        <div className="about-intro-text">
          <h1>
            <i className="fa-solid fa-spa"></i>
            ما کی هستیم؟
          </h1>

          <p>
            فروشگاه لومیر با عشق به زیبایی و عطر، با هدف ارائه
            بهترین و خاص‌ترین عطرها، فعالیت خود را آغاز کرده است.
          </p>

          <p>
            ما اینجا هستیم تا به شما کمک کنیم رایحه‌ای متناسب
            با شخصیت و سلیقه‌تان پیدا کنید.
          </p>

          <p>
            در لومیر، هر رایحه داستانی منحصربه‌فرد دارد.
          </p>
        </div>

      </section>

      {/* ماموریت و هدف */}
      <section className="about-mission">

        <h2>
          <i className="fa-solid fa-spa"></i>
          ماموریت و هدف ما
        </h2>

        <p>
          ارائه عطرهایی باکیفیت، ایجاد تجربه خرید لذت‌بخش
          و کمک به انتخاب رایحه‌ای متناسب با شخصیت شما،
          مهم‌ترین هدف ما در لومیر است.
        </p>

      </section>

      {/* چرا لومیر */}
      <section className="about-features">

        <h2>
          <i className="fa-solid fa-spa"></i>
          چرا لومیر؟
        </h2>

        <div className="about-features-grid">

          {features.map((feature, index) => (
            <div className="about-feature-card" key={index}>
              <i className={`fa-solid ${feature.icon}`}></i>
              <h3>{feature.title}</h3>
            </div>
          ))}

        </div>

      </section>

    </div>
  );
}
