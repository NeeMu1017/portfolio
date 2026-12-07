import Image from "next/image";
import Section from "./Section";
import { profile } from "@/data/profile";

export default function Certificates() {
  return (
    <Section id="certificates" eyebrow="05 · Certificates" title="Certificates">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {profile.certificates.map((cert) => (
          <li key={cert.title} className="panel overflow-hidden">
            <div className="relative aspect-[4/3] bg-bg-soft">
              <Image
                src={cert.image}
                alt={cert.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
                unoptimized={cert.image.endsWith(".svg")}
              />
            </div>
            <div className="p-5">
              <h3 className="font-semibold">{cert.title}</h3>
              <p className="mt-1 text-sm text-muted">
                {cert.issuer} · {cert.year}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
