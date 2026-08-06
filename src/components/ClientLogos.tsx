import Image from "@/components/Img";

const CLIENTS = [
  { src: "/images/clients/matchcom.png", alt: "Match.com" },
  { src: "/images/clients/mytaxi.png", alt: "mytaxi" },
  { src: "/images/clients/lastminute.png", alt: "lastminute.com" },
  { src: "/images/clients/iac.jpg", alt: "IAC" },
  { src: "/images/clients/greenely.png", alt: "Greenely" },
  { src: "/images/clients/sophiahemmet.png", alt: "Sophiahemmet" },
  { src: "/images/clients/axel-johnson.svg", alt: "Axel Johnson" },
  { src: "/images/clients/download-logo.png", alt: "Client" },
];

export default function ClientLogos() {
  return (
    <div className="mx-auto max-w-[1200px] px-[30px]">
      <div className="grid grid-cols-2 border-t border-l border-border-2 sm:grid-cols-4">
        {CLIENTS.map((client) => (
          <div
            key={client.alt}
            className="flex items-center justify-center border-r border-b border-border-2 p-10"
          >
            <Image
              src={client.src}
              alt={client.alt}
              width={140}
              height={70}
              className="h-auto max-h-[50px] w-auto max-w-[120px] object-contain grayscale"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
