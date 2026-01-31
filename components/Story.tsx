import Image from "next/image";

const Story = () => {
  return (
    <section id="story" className="pt-8 text-white">
      {/* Our Story Section */}
      <div className="container mx-auto mb-16 px-4">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div>
            <h2>Our Story</h2>

            <div className="body-1 mt-4 space-y-4">
              <p>
                Kaima Hotel & Resort was created to be more than a place to stay
                - the resort was designed to combine comfort, security, and
                accessibility for business travelers, tourists, and locals
                alike. From its earliest days, Kaima has grown into a trusted
                hotel and event destination known for warm service,
                well-appointed rooms, and a lively social atmosphere.
              </p>
              <p>
                Over time, the property evolved into a hub for relaxation,
                celebrations, and entertainment, hosting guests for leisure
                stays, corporate visits, and memorable events. Its location near
                major commercial routes connecting Onitsha, Awka, and Nnewi
                makes it a convenient choice for travelers seeking a reliable
                hotel in Anambra.
              </p>
              <p>
                Through consistent guest care, modern amenities, and community
                engagement, Kaima Hotel & Resort has built a reputation for
                quality hospitality in southeastern Nigeria. Today, it stands as
                a place where comfort meets connection—offering guests a refined
                yet familiar experience in the heart of Onitsha.
              </p>
            </div>
          </div>

          <Image
            src="/elegant-restaurant-entrance-with-dark-door-and-min.jpg"
            alt="Restaurant entrance"
            width={500}
            height={500}
            className="h-80 w-full rounded-md object-cover"
          />
        </div>
      </div>

      {/* Our Philosophy Section */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <div className="order-2 flex items-center justify-center md:order-1">
              <Image
                src="/elegant-restaurant-entrance-with-dark-door-and-min.jpg"
                alt="Restaurant entrance"
                width={500}
                height={500}
                className="h-80 w-full rounded-md object-cover"
              />
            </div>

            <div className="order-1 md:order-2">
              <h2 className="mb-6">Our Philosophy</h2>

              <div className="body-1 space-y-4">
                <p>
                  At Kaima Hotel & Resort, we believe that hospitality is more
                  than just providing a place to stay—it&apos;s an experience
                  that creates lasting memories. We are committed to delivering
                  exceptional service, creating comfortable spaces, and ensuring
                  every guest feels valued and welcomed.
                </p>
                <p>
                  Our approach to hospitality is rooted in respect for our
                  guests&apos; needs while embracing innovation in our services
                  and amenities.
                </p>
                <p>
                  We strive to create an atmosphere where guests feel at home
                  and inspired, where every stay becomes a memorable occasion
                  and a reason to return.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Story;
