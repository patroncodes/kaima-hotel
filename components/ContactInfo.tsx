import { Mail, MapPin, Phone } from "lucide-react";

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: Phone,
      text: "+234 818930968",
    },
    {
      icon: Phone,
      text: "+234 912230968",
    },
    {
      icon: Mail,
      text: "info@kaimahotel.com",
    },
    {
      icon: MapPin,
      text: "Ezeugwu Layout, 50 New Oba-Nnewi Rd, behind NNPC filling station, Onitsha 123567, Anambra, Nigeria",
    },
  ];

  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 px-5 md:flex-row md:justify-around">
      {contactDetails.map(({ icon: Icon, text }, index) => (
        <div
          key={index}
          className="flex w-full flex-1 flex-col items-center justify-around gap-4 md:flex-row"
        >
          <div className="flex flex-col items-center gap-2 py-4 md:py-0">
            <Icon className="text-primary-secondary h-12 w-12" />
            <span className="max-w-xs text-base font-extralight">{text}</span>
          </div>

          {index < contactDetails.length - 1 && (
            <div className="bg-primary-secondary/50 h-[1px] w-full md:h-10 md:w-[3px]" />
          )}
        </div>
      ))}
    </div>
  );
};

export default ContactInfo;
