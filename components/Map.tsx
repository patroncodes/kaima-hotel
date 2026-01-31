const Map = () => {
  return (
    <div className="flex w-full flex-col gap-8 overflow-hidden rounded-lg px-5 py-12 md:flex-row">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2959321668163!2d7.0841371!3d6.2246563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1043954019f350a9%3A0x8d9095b8a86fb6a6!2sKAIMA%20HOTEL%20%26%20RESORT!5e0!3m2!1sen!2sng!4v1765808398844!5m2!1sen!2sng&maptype=satellite"
        width="400"
        height="320"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="rounded-xl md:w-1/2"
      ></iframe>

      <div className="w-full px-5 leading-relaxed tracking-wide md:w-1/2">
        <h2 className="text-2xl font-semibold italic md:text-4xl">
          You&apos;re always welcome
        </h2>

        <p className="mt-3 md:mt-12">
          Whether you’re joining us for a special event or simply passing by
          Kaima Hotel & Suites, you’re always welcome. Our gatehouse is easy to
          reach by car, bike, or on foot, with free parking nearby and friendly
          security ready to assist you.
        </p>

        <p className="mt-5">
          Feel free to contact us with any questions, special requests, or to
          plan your visit. We look forward to welcoming you soon in person,
          where the experience truly begins.
        </p>
      </div>
    </div>
  );
};

export default Map;
