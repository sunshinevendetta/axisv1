"use client";

import { LogoLoop } from "../LogoLoop";

const sponsorLogos = [
  { src: "https://api.grove.storage/077d1029de75a8d50fa943e7a248c89a87faa17a9921eeba38fbc399f9173476", alt: "Absinth", title: "Absinth", href: "http://www.absinth.com.mx/" },
  { src: "https://api.grove.storage/248786dab8ca8d415dec8c0fc8183b7b536b487086191435fce10c4828bd8135", alt: "Amaras", title: "Amaras", href: "https://mezcalamaras.com/" },
  { src: "https://api.grove.storage/834ccc8d963250c98f7249c0260c6b0dbd4dc41c85160e908fcc7a2fcd45488c", alt: "Base", title: "Base", href: "https://base.org/" },
  { src: "https://api.grove.storage/45e62231520a51b1d7522848222622fc9759ff1fdbb75e25ba19a9fa39899e15", alt: "PizzaDAO", title: "PizzaDAO", href: "https://pizzadao.org/" },
  { src: "https://api.grove.storage/1b2fd0b3053d95df3541f62147eb24db503ad98b0906862b811a52ce72e35f14", alt: "ENS", title: "ENS", href: "https://ens.domains/" },
  { src: "https://api.grove.storage/bfeb2a634d4fae37f5bf2c93c22a4db0dc30161b1e630aef532653fc657614fb", alt: "World Pizza Champions", title: "World Pizza Champions", href: "https://worldpizzachampions.com/" },
  { src: "https://api.grove.storage/9614a7e42d9eacd53bcb3a4b761c5d2a13d277f23b688aa66293fd30e1b813c0", alt: "Rootstock", title: "Rootstock", href: "https://rootstock.io/" },
  { src: "https://api.grove.storage/be0ef743cc98440625b5015e3acb73b007824a49124ffb20bbf43677201e5813", alt: "Brave", title: "Brave", href: "https://brave.com/" },
  { src: "https://api.grove.storage/abffb1af6a0aedb2bc6a748537a845ee460791a737a71e4481cfc13a5e041690", alt: "Digital Spenders Club", title: "Digital Spenders Club", href: "https://www.spenders.club/" },
  { src: "https://api.grove.storage/157925938354c8ff2ab156b534381c8404c70b6a625a7f1642b935301fae949a", alt: "Bar Oriente", title: "Bar Oriente", href: "https://ra.co/clubs/165188" },
  { src: "https://api.grove.storage/5a8ac36b191bd010dd5a2f66e94962e80bc7956df4103dc149e0306d276db065", alt: "Blokko", title: "Blokko", href: "https://blokko.io/" },
  { src: "https://api.grove.storage/0c05a4899c14cda87c59c5a3eb275b075ce1b9c9474e517fb744ce85b41151ee", alt: "Color", title: "Color", href: "https://color.fun/" },
  { src: "https://api.grove.storage/b8a64116f3587776961ed3cfc6691d2f05f876ce8b1beac0c2c76e75fc7dde14", alt: "IRL", title: "IRL", href: "https://irl.energy/" },
  { src: "https://api.grove.storage/c5002ed599bcd1aca775b0ca34b47ee2d527f893c2ddb29cec3e5ce4beef017f", alt: "Las Flores", title: "Las Flores", href: "https://lasflores.mx/" },
  { src: "https://api.grove.storage/04b116e4356faab97c2978bb11ce9f1f0056c1095fef89769cd38b306b7d6413", alt: "Nous Amigos", title: "Nous Amigos", href: "https://linktr.ee/nounsamigos" },
  { src: "https://api.grove.storage/e0c09e631157dade074b72025d2c89b281f7ff85a175ba825eb17c03c9842c5a", alt: "pump.fun", title: "pump.fun", href: "https://pump.fun/" },
  { src: "https://api.grove.storage/758aafae0b3489bdd02ab48f7431c5838406f123434aed9ff4a094ab6bc863d2", alt: "Refraction", title: "Refraction", href: "https://www.refractionfestival.com/" },
  { src: "https://api.grove.storage/d4db2f427374ac08237844a1c0c22d9e69facc11e1145fb8d8b6d41f4aa08599", alt: "Retake", title: "Retake", href: "https://retake.tv/" },
  { src: "https://api.grove.storage/720c41dc4104e4b5cf954adf1cafd0f9dfec5519574adbd332b6f8db59e4f0c8", alt: "Studio Berlin", title: "Studio Berlin", href: "https://www.studioberlin.club/" },
  { src: "https://api.grove.storage/ddb7075228b6cf49bf875e8f9045ddbc5aeddf9a09960ecaee5c59ba6c6815fb", alt: "Tortoise", title: "Tortoise", href: "https://www.tortoisemedia.com/" },
  { src: "https://api.grove.storage/e1901fee32087725cbad610a1aac10650451ffaaf166daa15ecee5e0fa5afd01", alt: "Zora", title: "Zora", href: "https://zora.co/" },
];

export default function LogoArray() {
  const logos = sponsorLogos.map((logo) => ({
    node: (
      <div className="flex items-center justify-center h-[60px] w-auto">
        <img
          src={logo.src}
          alt={logo.alt}
          width={140}
          height={60}
          loading="lazy"
          decoding="async"
          className="object-contain brightness-100 hover:brightness-125 transition-all duration-300"
        />
      </div>
    ),
    title: logo.title,
    href: logo.href,           // ← LogoLoop will use this for the <a>
  }));

  return (
    <div className="py-2 flex justify-center items-center bg-black">
      <div
        style={{
          height: "50px",
          width: "100%",
          maxWidth: "1200px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <LogoLoop
          logos={logos}
          speed={80}
          direction="left"
          logoHeight={30}
          gap={100}
          hoverSpeed={0}
          scaleOnHover
          fadeOut={false}
          fadeOutColor="#ffffff"
          ariaLabel="© AXIS partners and collaborators"
        />
      </div>
    </div>
  );
}
