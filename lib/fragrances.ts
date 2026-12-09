// Popular designer and Arabic fragrances, grouped the same way as the category pages.
// Stock changes, so the site never says a bottle is in stock: it asks people to call or text.
// Edit this list freely: the /popular-perfumes-and-colognes page and the category pages read from it.

export type FragranceGroup = "mens-cologne" | "womens-perfume" | "lattafa-arabic-perfume"

export type Fragrance = {
  brand: string
  name: string
  scent: string
  group: FragranceGroup
}

export const fragranceGroups: { group: FragranceGroup; heading: string; blurb: string }[] = [
  {
    group: "mens-cologne",
    heading: "Men's cologne",
    blurb: "The colognes men ask about most, from fresh everyday scents to sweeter ones for going out.",
  },
  {
    group: "womens-perfume",
    heading: "Women's perfume",
    blurb: "Best-loved perfumes for women, from light florals to warm vanilla scents.",
  },
  {
    group: "lattafa-arabic-perfume",
    heading: "Lattafa & Arabic perfume",
    blurb: "Rich, long-lasting Arabic perfumes at a fraction of designer prices.",
  },
]

export const fragrances: Fragrance[] = [
  // Men's cologne
  { group: "mens-cologne", brand: "Dior", name: "Sauvage", scent: "Fresh and spicy: bergamot, pepper, ambroxan" },
  { group: "mens-cologne", brand: "Yves Saint Laurent", name: "Y Eau de Parfum", scent: "Fresh and clean: apple, ginger, sage" },
  { group: "mens-cologne", brand: "Yves Saint Laurent", name: "MYSLF", scent: "Floral and woody: orange blossom, bergamot, patchouli" },
  { group: "mens-cologne", brand: "Giorgio Armani", name: "Acqua di Giò", scent: "Fresh and aquatic: citrus, sea notes, rosemary" },
  { group: "mens-cologne", brand: "Giorgio Armani", name: "Acqua di Giò Profondo", scent: "Deep aquatic: marine notes, bergamot, patchouli" },
  { group: "mens-cologne", brand: "Giorgio Armani", name: "Stronger With You Intensely", scent: "Sweet and warm: vanilla, cinnamon, chestnut" },
  { group: "mens-cologne", brand: "Giorgio Armani", name: "Armani Code", scent: "Warm and smooth: tonka bean, olive blossom, leather" },
  { group: "mens-cologne", brand: "Versace", name: "Eros", scent: "Sweet and fresh: mint, green apple, vanilla" },
  { group: "mens-cologne", brand: "Versace", name: "Dylan Blue Pour Homme", scent: "Fresh and woody: citrus, fig leaf, incense" },
  { group: "mens-cologne", brand: "Paco Rabanne", name: "1 Million", scent: "Sweet and spicy: cinnamon, leather, amber" },
  { group: "mens-cologne", brand: "Paco Rabanne", name: "Invictus", scent: "Fresh and sporty: grapefruit, sea notes, woods" },
  { group: "mens-cologne", brand: "Valentino", name: "Uomo Born in Roma", scent: "Warm and woody: vanilla, ginger, vetiver" },
  { group: "mens-cologne", brand: "Prada", name: "Luna Rossa Carbon", scent: "Clean and fresh: lavender, bergamot, ambroxan" },
  { group: "mens-cologne", brand: "Dolce & Gabbana", name: "Light Blue Pour Homme", scent: "Bright and citrusy: grapefruit, juniper, rosemary" },
  { group: "mens-cologne", brand: "Dolce & Gabbana", name: "The One for Men", scent: "Warm and smoky: tobacco, ginger, amber" },
  { group: "mens-cologne", brand: "Givenchy", name: "Gentleman Eau de Parfum", scent: "Warm and powdery: iris, patchouli, black vanilla" },
  { group: "mens-cologne", brand: "Jean Paul Gaultier", name: "Le Male Le Parfum", scent: "Warm and creamy: cardamom, lavender, vanilla" },
  { group: "mens-cologne", brand: "Ralph Lauren", name: "Polo Blue", scent: "Fresh and light: melon, cucumber, basil" },
  { group: "mens-cologne", brand: "Calvin Klein", name: "Eternity for Men", scent: "Clean and classic: lavender, mandarin, sandalwood" },
  { group: "mens-cologne", brand: "Montblanc", name: "Explorer", scent: "Woody and fresh: bergamot, vetiver, ambroxan" },
  { group: "mens-cologne", brand: "Hugo Boss", name: "Boss Bottled", scent: "Fresh and spicy: apple, cinnamon, woods" },

  // Women's perfume
  { group: "womens-perfume", brand: "Yves Saint Laurent", name: "Libre", scent: "Floral and warm: lavender, orange blossom, vanilla" },
  { group: "womens-perfume", brand: "Yves Saint Laurent", name: "Black Opium", scent: "Sweet and warm: coffee, vanilla, white flowers" },
  { group: "womens-perfume", brand: "Lancôme", name: "La Vie Est Belle", scent: "Sweet and gourmand: iris, praline, vanilla" },
  { group: "womens-perfume", brand: "Lancôme", name: "Idôle", scent: "Clean and floral: rose, jasmine, white musk" },
  { group: "womens-perfume", brand: "Dior", name: "J'adore", scent: "Bright floral: ylang-ylang, rose, jasmine" },
  { group: "womens-perfume", brand: "Dior", name: "Miss Dior", scent: "Soft and romantic: rose, peony, musk" },
  { group: "womens-perfume", brand: "Gucci", name: "Bloom", scent: "White floral: tuberose, jasmine, rangoon creeper" },
  { group: "womens-perfume", brand: "Gucci", name: "Flora Gorgeous Gardenia", scent: "Sweet floral: gardenia, pear, brown sugar" },
  { group: "womens-perfume", brand: "Prada", name: "Paradoxe", scent: "Floral and amber: neroli, amber, white musk" },
  { group: "womens-perfume", brand: "Valentino", name: "Donna Born in Roma", scent: "Floral and warm: jasmine, vanilla, woods" },
  { group: "womens-perfume", brand: "Carolina Herrera", name: "Good Girl", scent: "Sweet and bold: almond, coffee, tuberose, cocoa" },
  { group: "womens-perfume", brand: "Viktor & Rolf", name: "Flowerbomb", scent: "Sweet floral: jasmine, orange blossom, patchouli" },
  { group: "womens-perfume", brand: "Marc Jacobs", name: "Daisy", scent: "Light and fresh: strawberry, violet, jasmine" },
  { group: "womens-perfume", brand: "Dolce & Gabbana", name: "Light Blue", scent: "Fresh and citrusy: Sicilian lemon, apple, cedar" },
  { group: "womens-perfume", brand: "Versace", name: "Bright Crystal", scent: "Fresh floral: pomegranate, peony, magnolia" },
  { group: "womens-perfume", brand: "Givenchy", name: "L'Interdit", scent: "White floral: orange blossom, tuberose, patchouli" },
  { group: "womens-perfume", brand: "Giorgio Armani", name: "Sì", scent: "Fruity and warm: blackcurrant, rose, vanilla" },
  { group: "womens-perfume", brand: "Paco Rabanne", name: "Lady Million", scent: "Sweet floral: raspberry, orange blossom, honey" },
  { group: "womens-perfume", brand: "Ariana Grande", name: "Cloud", scent: "Sweet and soft: lavender, pear, whipped cream" },
  { group: "womens-perfume", brand: "Calvin Klein", name: "Euphoria", scent: "Fruity and dark: pomegranate, black orchid, amber" },
  { group: "womens-perfume", brand: "Coach", name: "Coach Eau de Parfum", scent: "Fruity floral: raspberry, rose, suede" },

  // Lattafa & Arabic perfume
  { group: "lattafa-arabic-perfume", brand: "Lattafa", name: "Khamrah", scent: "Warm and sweet: cinnamon, dates, praline" },
  { group: "lattafa-arabic-perfume", brand: "Lattafa", name: "Yara", scent: "Soft and sweet: orchid, tangerine, vanilla" },
  { group: "lattafa-arabic-perfume", brand: "Lattafa", name: "Asad", scent: "Spicy and warm: black pepper, tobacco, vanilla" },
  { group: "lattafa-arabic-perfume", brand: "Lattafa", name: "Fakhar Black", scent: "Fresh and warm: apple, ginger, tonka bean" },
  { group: "lattafa-arabic-perfume", brand: "Lattafa", name: "Hayaati Gold Elixir", scent: "Sweet, warm and long-lasting" },
  { group: "lattafa-arabic-perfume", brand: "Lattafa", name: "Bade'e Al Oud Oud for Glory", scent: "Rich and smoky: oud, saffron, patchouli" },
  { group: "lattafa-arabic-perfume", brand: "Lattafa", name: "Bade'e Al Oud Honor & Glory", scent: "Sweet and creamy: pineapple, crème brûlée, cinnamon" },
  { group: "lattafa-arabic-perfume", brand: "Lattafa", name: "Eclaire", scent: "Sweet and creamy: caramel, milk, honey" },
]

export function fragrancesIn(group: FragranceGroup) {
  return fragrances.filter((f) => f.group === group)
}

export function fragranceId(f: Fragrance) {
  return `${f.brand} ${f.name}`
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export const popularPath = "/popular-perfumes-and-colognes"
