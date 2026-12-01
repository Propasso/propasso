import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    title: "Opschalen",
    quote:
      "Professionele, deskundige en betrouwbare sparringspartner. Karel levert pragmatische oplossingen die impact maken. Ik beveel hem graag aan bij andere ondernemers.",
    author: "Tom Roos",
    role: "DGA Roos Groep | Fiber Dowels",
  },
  {
    title: "Opschalen",
    quote:
      "Karel is oprecht geïnteresseerd in zowel ondernemer als onderneming. Hij is doortastend en betrokken en beperkt zich niet tot advies alleen, maar komt ook echt in actie. Dat maakt hem bijzonder in zijn vakgebied.",
    author: "Martijn van der Maas",
    role: "DGA Widemex",
  },
  {
    title: "Opschalen en structureren",
    quote:
      "Karel's opdracht was het opschalen van een passiegedreven bedrijf tot een professionele onderneming, mét behoud van onze 'quirkiness', filosofie en identiteit. Hij pakte deze complexe transformatie met beide handen aan.",
    author: "Simon Wijnakker",
    role: "DGA Railcolor",
  },
  {
    title: "Verkoopklaar maken",
    quote:
      "Karel heeft ons geholpen met het in kaart brengen van waar het bedrijf stond en wat er moest gebeuren om het bedrijf goed te kunnen verkopen. Daar hebben we jaarplannen met kwartaaldoelen van gemaakt. Karel houdt een spiegel voor en vraagt door. Hij maakt grote stappen klein, zodat we ook echt aan de slag konden. Karel denkt mee en pakt dingen op als nodig, hij bewaakt de voortgang en achterhaalt de reden dat dingen niet gebeuren. Het helpt dat hij zelf ondernemer is geweest en dat hij loslaten zelf ook moeilijk vindt.",
    author: "Anoniem",
    role: "",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const TestimonialsSection = () => {
  return (
    <section id="referenties" className="py-16 md:py-24 lg:py-36">
      <div className="section-container">
        <motion.div {...fadeInUp} transition={{ duration: 0.6 }}>
          <p className="eyebrow">Klanten en referenties</p>
        </motion.div>

        <motion.h2
          {...fadeInUp}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold max-w-3xl leading-tight"
        >
          Referenties van klanten
        </motion.h2>

        <motion.p
          {...fadeInUp}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base text-muted-foreground max-w-2xl leading-relaxed"
        >
          Verwacht geen adviseur in een pak met een vlotte babbel. Ik ben
          ondernemer geweest, heb multinationals helpen groeien, droeg mijn
          bedrijf over en verkocht het. Ik ken het en weet hoe mooi, maar ook
          hoe moeilijk ondernemen is.
        </motion.p>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.author}
              {...fadeInUp}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="relative bg-secondary rounded-2xl p-8 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-4">
                <Quote size={28} className="text-primary shrink-0" />
                <span className="font-bold text-base text-foreground">
                  {t.title}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-foreground/80 italic flex-1">
                "{t.quote}"
              </p>
              <footer className="mt-6 pt-4 border-t border-border">
                <cite className="not-italic">
                  <span className="font-bold text-sm block">{t.author}</span>
                  {t.role && (
                    <span className="text-xs text-muted-foreground">{t.role}</span>
                  )}
                </cite>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
