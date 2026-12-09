import { siteConfig } from "@/lib/site"

export const faqs = [
  {
    question: "Are your fragrances authentic?",
    answer:
      "Yes. Every fragrance we carry is 100% original and authentic. We have built our reputation in Ridgewood since 2005 on selling only genuine designer scents.",
  },
  {
    question: "What if you don't have the fragrance I want?",
    answer:
      "Just ask. If a scent is not on our shelves, we will do our best to personally order it for you.",
  },
  {
    question: "Which designer brands do you carry?",
    answer:
      "We stock a wide range of designer names including Armani, Gucci, Dior, Versace, Prada, Valentino, Yves Saint Laurent, Givenchy, Lancôme, Coach, Ralph Lauren, and Dolce & Gabbana, alongside many other popular fragrance houses.",
  },
  {
    question: "Do you sell Lattafa and Arabic perfumes?",
    answer:
      "Yes. Alongside our designer collection we carry authentic Lattafa perfumes and gift boxes, plus other rich oud and amber Arabic fragrances. Stock changes often, so text (347) 552-7770 to check on a specific scent.",
  },
  {
    question: "Do you have perfume and cologne gift sets?",
    answer:
      "Yes. We carry designer and Lattafa gift sets for men and women. They sell quickly around Christmas, Valentine's Day, Mother's Day and Father's Day, so call or text to check what is in stock.",
  },
  {
    question: "Can I check if you have a fragrance before I come in?",
    answer:
      "Yes. Call (718) 497-0077 or text (347) 552-7770 with the name of the fragrance and we will let you know if it is on the shelf.",
  },
  {
    question: "How are your prices compared to department stores?",
    answer:
      "Our customers regularly tell us our prices beat department stores such as Macy's, Nordstrom, and Bloomingdale's. We keep prices low so you can enjoy authentic designer fragrance for less.",
  },
  {
    question: "What forms of payment do you accept?",
    answer: "We accept cash as well as all major credit and debit cards.",
  },
  {
    question: "Where are you located and what are your hours?",
    answer: `We are at ${siteConfig.address.street} in Ridgewood, Queens, NY ${siteConfig.address.postalCode}, at the corner of Myrtle Avenue. We are open seven days a week: Monday through Saturday from 10:30 AM to 8:00 PM, and Sunday from 11:00 AM to 6:30 PM.`,
  },
  {
    question: "Can you help me choose a fragrance or a gift?",
    answer:
      "Absolutely. Tell us who you are shopping for and what kind of scents they enjoy, and we will walk you through the options in person until you find the right match.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="bg-[#f8f3eb] py-24 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Good to know
          </p>
          <h2 className="mt-4 font-serif text-5xl font-semibold leading-none tracking-tight text-stone-950 sm:text-6xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-12 divide-y divide-stone-200 border-y border-stone-200">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left font-serif text-xl font-semibold text-stone-900 marker:hidden [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="relative size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45"
                >
                  <span className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 rounded bg-current" />
                  <span className="absolute left-1/2 top-0 h-5 w-0.5 -translate-x-1/2 rounded bg-current" />
                </span>
              </summary>
              <p className="mt-3 max-w-3xl leading-7 text-stone-600">{faq.answer}</p>
            </details>
          ))}
        </div>

        <p className="mt-10 text-center leading-7 text-stone-600">
          Still have a question?{" "}
          <a
            href={siteConfig.phoneHref}
            className="font-bold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
          >
            Call {siteConfig.phoneDisplay}
          </a>{" "}
          or{" "}
          <a
            href={siteConfig.textHref}
            className="font-bold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
          >
            send us a text
          </a>
          .
        </p>
      </div>
    </section>
  )
}
