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
    <section id="faq" className="border-b border-stone-200 py-14 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl">Questions</h2>
        <div className="mt-6 divide-y divide-stone-200 border-y border-stone-200">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold text-stone-950 [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span aria-hidden="true" className="text-xl font-normal text-stone-400 group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden text-xl font-normal text-stone-400 group-open:inline">−</span>
              </summary>
              <p className="mt-2 leading-7 text-stone-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
