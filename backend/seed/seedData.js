const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Product = require('../models/Product');
const CraftKit = require('../models/CraftKit');
const Tutorial = require('../models/Tutorial');
const Workshop = require('../models/Workshop');

const PRODUCTS_DATA = [
  // 11 Craft Shop Curated Treasures (exact Stitch Craft Shop items)
  {
    productCode: 1,
    slug: 'terracotta-clay-earrings',
    name: 'Terracotta Clay Earrings',
    category: 'Handmade Jewellery',
    price: 599,
    rating: 4.9,
    reviewsCount: 41,
    description:
      'Lightweight hand-sculpted terracotta arch earrings with warm earthy glaze and hypoallergenic brass hooks.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBWr3I-1HUTTA7idtFLKbgDkmli2V20Prsbb3ejebGz3tASOHbhjHmplP4i90uNJV8h5-kGEBnswT_KxbsBe7euU9bv_BQeHkCRPzKOi5spQAHDhsdszkMEwWr_AN85IJpdRq-D8K-Idgm-9l6i2v77uWo-yPULUHFstMYwPU198sgPKjJK60sDUGGdD7KfkKA4Ake_DIq__YGfyh-Go8mxABs8lB9u-F70Bsr62jI',
    imageAlt:
      'Handcrafted terracotta clay arch earrings resting on a warm travertine tray in a sunlit artisan studio.',
    artisanName: 'Kavya Menon',
    materials: ['Polymer & Terracotta Clay', 'Hypoallergenic Brass Hooks', 'Matte Sealant'],
    dimensions: '4.5 cm drop × 2.2 cm width',
    stock: 18,
    featuredOnHome: false,
    showInShop: true,
  },
  {
    productCode: 2,
    slug: 'beaded-boho-bracelet',
    name: 'Beaded Boho Bracelet',
    category: 'Handmade Jewellery',
    price: 450,
    rating: 4.7,
    reviewsCount: 29,
    description:
      'Woven glass seed beads and natural wooden accents in terracotta, sage, and cream tones with an adjustable clasp.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAMGeh15a9S3vQLLyH42mQE5LXFkTWiJHU0_TgGwvymhAmr8XVPlmq2K3vNxt6MHzQ3ECWY7bGCV0NgPhOyAv_w4MeKdRoj2o9njEJDREfGJFeYlYX2oAZFqhzmTg5vVD7kQiQ2qiCgAobxYMQZM8FMl4s1WXON53rXl-Pg_5XF3gGTESL3ni4V422aIwmE9svEmFlTogyJ6vlvN6iV2ggJiPouxlsu_hhKQjcPnUQ',
    imageAlt:
      'Artisanal beaded boho bracelet with terracotta, sage green, and cream beads on a ceramic dish.',
    artisanName: 'Neha Deshmukh',
    materials: ['Glass Seed Beads', 'Natural Wooden Beads', 'Waxed Cotton Cord'],
    dimensions: 'Adjustable 15 cm – 21 cm',
    stock: 25,
    featuredOnHome: false,
    showInShop: true,
  },
  {
    productCode: 3,
    slug: 'personalized-botanical-gift-box',
    name: 'Personalized Botanical Gift Box',
    category: 'Handmade Gifts',
    price: 1299,
    rating: 5.0,
    reviewsCount: 54,
    description:
      'Curated keepsake box featuring pressed botanical stationery, soy tealights, and a hand-calligraphed note.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBZBMMLOSjE-_clGE0mk3i3-CktCnh7sKkht7DHRcuD23wNTyWhz_4hD9ro0Ke_ZtBsRnZPbxTr1idpqDo03V-ijTM4WfuQIyEEglvV_ES3DTVheDCr614qJOlMaclbsGSab3bDgiKw8FUcH7H9S4MXDGSnRDgd83jnlpCKR8sAp480wYiCB-KFo_tZnNd2w_iiQ3H2AcLqN_lyhz0dOLovHfl1BxvPM2YuBhCGhlE',
    imageAlt:
      'Curated handmade botanical gift box with pressed stationery, wax seals, and natural twine.',
    artisanName: 'Studio Craftopia',
    materials: ['Cotton Deckle Paper', 'Soy Wax Tealights', 'Dried Eucalyptus & Twine'],
    dimensions: '24 cm × 18 cm × 8 cm keepsake box',
    stock: 14,
    featuredOnHome: false,
    showInShop: true,
  },
  {
    productCode: 4,
    slug: 'pressed-flower-greeting-cards-set',
    name: 'Pressed Flower Greeting Cards Set',
    category: 'Handmade Gifts',
    price: 399,
    rating: 4.8,
    reviewsCount: 37,
    description:
      'Set of 4 deckle-edge cotton paper cards adorned with real pressed wildflowers and kraft envelopes.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuChC3cv0ZA9_SCj1qf4MtF4mhrKNtpPfF8RWwoA-iBZLPySreIRMsPM34baDFjG9EO9PfT_OCoTU6JoTTloIQjd3Vo0ZeMmFrNC99e2PyCrwSs1kvJg_uaSa9UHNzGKVRJ4dDJV-Pvy2FMeemIpjztJLnVP_oCe-SfXZXyWi2Tdg-Nf10N8mKpQNSIT-HWsIeM1g0u9ebnc9IkYv8QFu8UTY4lt4_eDnjN3vhpSreQ',
    imageAlt:
      'Set of handmade greeting cards decorated with delicate botanical florals and kraft envelopes.',
    artisanName: 'Riya Chatterjee',
    materials: ['300 GSM Cotton Rag Paper', 'Real Pressed Wildflowers', 'Recycled Kraft Envelopes'],
    dimensions: 'A6 (10.5 cm × 14.8 cm), Set of 4',
    stock: 30,
    featuredOnHome: false,
    showInShop: true,
  },
  {
    productCode: 5,
    slug: 'macrame-wall-hanging',
    name: 'Macrame Wall Hanging',
    category: 'Home Decoration',
    price: 1850,
    rating: 4.9,
    reviewsCount: 44,
    description:
      'Intricately knotted 100% organic cotton cord wall art mounted on a smooth driftwood branch.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIzaBzOP1dYEgy9Cb5h9S2vuYzYJMNcNUh5GSXwuvMFDCHJjq6_8Vnijlrz6Twi9YkYBPIXAMzq1bRvs8crwm4gBb4AV6wpiNAC5-EZUQAef-YXQm-kWcbJuyFBPjFUdgOjwpGgvb7FqkDMQZgKxzaNuZbzps2vskpDH5Vs2YDekir9I5FFGZRPq8l_VotaLUyv2N8eqZqvTMS2Y8KvLaGt0ry3pVlJZCXqBmDWIU',
    imageAlt:
      'Boho macrame wall hanging crafted from natural cream cotton cord hanging on a warm plaster wall.',
    artisanName: 'Aarohi Verma',
    materials: ['100% Unbleached Cotton Cord', 'Seasoned Driftwood Dowel'],
    dimensions: '45 cm wide × 75 cm drop',
    stock: 10,
    featuredOnHome: false,
    showInShop: true,
  },
  {
    productCode: 6,
    slug: 'hand-painted-terracotta-pot',
    name: 'Hand-Painted Terracotta Pot',
    category: 'Home Decoration',
    price: 799,
    rating: 4.8,
    reviewsCount: 28,
    description:
      'Breathable clay planter hand-painted with minimalist botanical motifs, ideal for indoor succulents.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAoXn35znuxYcsoY4Yfb55LG1hF4SJOL9fAE9SM5ZRdsfdAs5jDI_bqJgsjUV5sv0Cy8O5pBmqwwTxqw95MPymRo5Z_XGVgKz1qLNO1ZV5pgOnFw6D8aqJdCYJs1Z-13XsgnGVRPS7YBP78JyaE_oPaqenzgQ5MB_o4QKnryVvES-3lxmHI9mLKGADoDeMLvaqLBo5d1Q1HUh7dc5YPQe03ufJwHzW4a-LYMM8lM24',
    imageAlt:
      'Hand-painted terracotta planter pot with botanical accents in a sunlit studio.',
    artisanName: 'Meera Rao',
    materials: ['Natural Kiln-Fired Terracotta', 'Weather-Sealed Mineral Paint', 'Drainage Hole'],
    dimensions: '14 cm diameter × 13 cm height',
    stock: 22,
    featuredOnHome: false,
    showInShop: true,
  },
  {
    productCode: 7,
    slug: 'abstract-sunset-canvas-painting',
    name: 'Abstract Sunset Canvas Painting',
    category: 'Paintings',
    price: 3499,
    rating: 5.0,
    reviewsCount: 16,
    description:
      'Original textured acrylic painting on stretched canvas featuring warm terracotta, ochre, and blush horizons.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCqf-AF6yJ1CuEotyYZCTixmUzdZcPJSZyUly0QgWzrzMEAsGfiQaEH3o13b8Fn3ppqz4u1Ri5xYRZF2gHF35TpzxGgt5V1Re3Wd5IqgjNu1Qbc7TRAvmvl7qrOzthSBiOObAweHhjazsjlz7FiDhD29ZOhOsg3FBGiTSIgnEtvEg-_31zeFEsRgHh0qZEvtOKAYndC52wIavFOt8vk1m9gIgOPFUHsOe5gTb7C5jo',
    imageAlt:
      'Original textured abstract sunset acrylic painting on canvas in warm terracotta and ochre tones.',
    artisanName: 'Siddharth Joshi',
    materials: ['Museum-Grade Linen Canvas', 'Heavy-Body Acrylics', 'Matte UV Varnish'],
    dimensions: '50 cm × 60 cm stretched frame',
    stock: 6,
    featuredOnHome: false,
    showInShop: true,
  },
  {
    productCode: 8,
    slug: 'lavender-soy-scented-candle',
    name: 'Lavender Soy Scented Candle',
    category: 'Handmade Candles',
    price: 649,
    rating: 4.9,
    reviewsCount: 61,
    description:
      'Hand-poured 100% natural soy wax candle infused with French lavender essential oil in a reusable ceramic jar.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDq6XcqIZLKvN_D-zfEGcAXpw5S_eHESr8TMWNNOJwJ6VWviU1p5AZJCt5kysvjM4dnl7Wjwo8i0z9pGkAy1VWmw8lX2BXAJRuHWg884YvHuZAU2QzDgOlJx1MUUK4syDGZrWv1WHNYJCbwGNEZGLZf3Ufzt0xNYVSVxgfDxa5-ieVEqraEfj-1ZjZ2QpCItHEzXUXpEIkIPTAqp7cwkwF0nFUY3yL57seRQH3Fi9M',
    imageAlt:
      'Handmade lavender soy wax candle in a matte ceramic vessel topped with dried lavender buds.',
    artisanName: 'Tara Sen',
    materials: ['100% Natural Soy Wax', 'French Lavender Essential Oil', 'Reusable Ceramic Vessel'],
    dimensions: '220g • 45+ hours burn time',
    stock: 34,
    featuredOnHome: false,
    showInShop: true,
  },
  {
    productCode: 9,
    slug: 'sculptural-pillar-candle-duo',
    name: 'Sculptural Pillar Candle Duo',
    category: 'Handmade Candles',
    price: 899,
    rating: 4.7,
    reviewsCount: 23,
    description:
      'Pair of architectural ribbed beeswax-soy blend pillar candles in warm cream and muted terracotta.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCKkb_hvczp-KwtAwr5S-GWrfBnPT4cEyDfmy983RqmUvGOhfbkExF_4eaYg9kpRgFVM258JcNN5Ef0Rm-g2zMxNGgp5wqjOhkxBapPjjc_UtLqRJMd1wET2aBi4Q9L0qkkKoPt077mtgUrLQdEaWxjx-9iuJMIyMPjsOTtd--tnKMCv9OIGsgo5NinIg6FQMqHBftz3t5yIrtjaJSoC7NW59zlujHmDUaE_uWZ-XA',
    imageAlt:
      'Duo of botanical soy pillar candles glowing softly on a ceramic tray.',
    artisanName: 'Tara Sen',
    materials: ['Beeswax & Soy Blend', 'Braided Cotton Wicks', 'Dried Wildflowers'],
    dimensions: 'Set of 2 (12 cm & 16 cm tall)',
    stock: 19,
    featuredOnHome: false,
    showInShop: true,
  },
  {
    productCode: 10,
    slug: 'engraved-wooden-name-plate',
    name: 'Engraved Wooden Name Plate',
    category: 'Customized Products',
    price: 1499,
    rating: 4.9,
    reviewsCount: 33,
    description:
      'Custom laser-engraved solid teak wood entryway name plate finished with natural beeswax polish.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDV9qWysg5v3nAvkjWXAFuDqWsFnfdHN7NB15CpZcn0TB7wY1mj4U3d-h3RV5dYxTh3WgVMKmPslS8AyZnKRiWXO057ccHMaGVxD7r1kd0jyqL-GH30o1JyxMIt19jhTLz5MvWjLOwzvX7ZgU0QsS5yhlkklAr5YcmYQoiHiVyZiIM5Z7EZqVWd2-87T8YrHjzAv_MkZ1A_BkVEZkvzZN2Im1vlXrH9KhDkgkzGXkE',
    imageAlt:
      'Handcrafted solid teak and brass artisan nameplate piece on a studio workbench.',
    artisanName: 'Vikram Kulkarni',
    materials: ['Seasoned Burmese Teak', 'Natural Beeswax Finish', 'Concealed Brass Mounts'],
    dimensions: '35 cm × 15 cm × 2 cm',
    stock: 12,
    featuredOnHome: false,
    showInShop: true,
  },
  {
    productCode: 11,
    slug: 'custom-resin-photo-frame',
    name: 'Custom Resin Photo Frame',
    category: 'Customized Products',
    price: 1199,
    rating: 4.8,
    reviewsCount: 27,
    description:
      'Crystal-clear pressed-flower resin frame with gold leaf flakes, personalized with your chosen initials.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD9BY9Dcor0QMxjq0mT0gB3JU4SreV3vfSm7llmxqqHY-hkBKN3sONSW0wn1KF8khtRJIAASW0bisaQRDEcIB3XFhFZPlRJbqy8NYumWLjO7sG2g1bj9Mg3XUQaUwu8uwTCnyg6OD8VFALgVuwWNP_N35H0KKetbJgfryWIMgyA0b85VGzEY7ozlN3HO3nUMBPXpO_0UUbp8cA38vnTIW28Swf8sT1pa6bumVK2L6s',
    imageAlt:
      'Handmade clear resin keepsake embedded with delicate dried wildflowers and subtle gold leaf flakes.',
    artisanName: 'Isha Kapoor',
    materials: ['UV-Resistant Art Resin', 'Pressed Botanicals', '24K Gold Leaf Flakes'],
    dimensions: '15 cm × 20 cm (Fits 4×6 photo)',
    stock: 15,
    featuredOnHome: false,
    showInShop: true,
  },

  // 4 Featured Home Products (exact Stitch Home page items)
  {
    productCode: 101,
    slug: 'speckled-clay-mug',
    name: 'Speckled Clay Mug',
    category: 'Home Decoration',
    price: 899,
    rating: 5.0,
    reviewsCount: 48,
    description:
      'Handcrafted terracotta ceramic mug with a speckled cream glaze and organic thumb-rest handle.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA7sUkOHu7HGwE6EtN3jpt22s16ETPo0HRPVwAdYuqiArJjUX9hu4-RAwESNDdnlEoDXua-WElpH-HXfBbVQFdQCJn4Qshk45wc2ul9OWlUhhzG7cNbUcLkw5zOvpAXeIabCyxqxW7GGkWr38lcL-iL259DoXaNTy1pZ8LQl2oLZ4c2OITmRBbi0xD5ewNqAEchijrizSDnprzqX1nWIolS8m4U6sJkaSXT-hhKEJE',
    imageAlt:
      'Handcrafted terracotta ceramic mug with a speckled cream glaze and organic thumb-rest handle, sitting on a warm wooden studio table with soft morning shadows.',
    artisanName: 'Meera Rao',
    materials: ['Stoneware Clay', 'Food-Safe Speckled Glaze'],
    dimensions: '320 ml capacity',
    stock: 20,
    featuredOnHome: true,
    showInShop: false,
  },
  {
    productCode: 102,
    slug: 'boho-macrame-hanging-home',
    name: 'Boho Macramé Hanging',
    category: 'Home Decoration',
    price: 1450,
    rating: 4.5,
    reviewsCount: 32,
    description:
      'Intricately knotted natural cream cotton macramé wall hanging suspended from a smooth driftwood branch.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCu2ChTJc6eaVcFh9pv3FQgYYi9LIZY4i6xyVtzaXu4XitmLU8AwRcEBsyhsUXoP01yhav4jY9Xh6K5JBxourj4RxoBCH7U_XCz-SHFefPW654bVO1Erd59QezCvR7cWgyx8k7zyUZfyNw_M8crlBkf99eN1T-QPuyGiKjgIRuN-UkRo7zryBFRtwzPaQ_rc-HcxNmHNbuP_AKMAhvQ2kaeL1zrGeydAXgylPFyH34',
    imageAlt:
      'Intricately knotted natural cream cotton macrame wall hanging suspended from a smooth driftwood branch against a warm sunlit plaster wall.',
    artisanName: 'Aarohi Verma',
    materials: ['100% Organic Cotton Cord', 'Natural Driftwood'],
    dimensions: '40 cm × 65 cm',
    stock: 11,
    featuredOnHome: true,
    showInShop: false,
  },
  {
    productCode: 103,
    slug: 'botanical-soy-candle-home',
    name: 'Botanical Soy Candle',
    category: 'Handmade Candles',
    price: 650,
    rating: 5.0,
    reviewsCount: 64,
    description:
      'Hand-poured soy wax scented candle in a matte sage green ceramic vessel topped with dried lavender buds.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDq6XcqIZLKvN_D-zfEGcAXpw5S_eHESr8TMWNNOJwJ6VWviU1p5AZJCt5kysvjM4dnl7Wjwo8i0z9pGkAy1VWmw8lX2BXAJRuHWg884YvHuZAU2QzDgOlJx1MUUK4syDGZrWv1WHNYJCbwGNEZGLZf3Ufzt0xNYVSVxgfDxa5-ieVEqraEfj-1ZjZ2QpCItHEzXUXpEIkIPTAqp7cwkwF0nFUY3yL57seRQH3Fi9M',
    imageAlt:
      'Hand-poured soy wax scented candle in a matte sage green ceramic vessel topped with dried lavender buds, resting on a linen cloth.',
    artisanName: 'Tara Sen',
    materials: ['Pure Soy Wax', 'Lavender & Cedarwood Oils', 'Ceramic Jar'],
    dimensions: '200g • 40 hours burn time',
    stock: 28,
    featuredOnHome: true,
    showInShop: false,
  },
  {
    productCode: 104,
    slug: 'woven-rattan-basket',
    name: 'Woven Rattan Basket',
    category: 'Home Decoration',
    price: 2200,
    rating: 5.0,
    reviewsCount: 19,
    description:
      'Handwoven natural seagrass and terracotta-dyed rattan storage basket with braided handles.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCdnETkdHfMYbQm1NSeoAZtd98akproZmf6EPl1ruJ_Qbb8prcoREVXloQ-nf-YI39oIBEobfFcc3PC6L_84CFTi7cCy0tEnhRVjd18naaBnwS4nvv8nDjSWJQyNNThRVagYoMx0OvA1FBN5p6cHshypv30vVCaak51eTL4Xwu31JHq6jf1N2A3sZjyL5dtEhAxkzSDcfOvolb3o2Re_RrrBtMQmIhrNwCZ5VAmsk0',
    imageAlt:
      'Handwoven natural seagrass and terracotta-dyed rattan storage basket with braided handles, styled in a bright minimalist corner.',
    artisanName: 'Kiran Crafts Collective',
    materials: ['Natural Seagrass', 'Terracotta-Dyed Rattan'],
    dimensions: '32 cm diameter × 28 cm height',
    stock: 9,
    featuredOnHome: true,
    showInShop: false,
  },
];

const CRAFT_KITS_DATA = [
  // 4 Kits on Craft Kits page
  {
    kitCode: 1,
    slug: 'candle-making-kit',
    name: 'Candle Making Kit',
    subtitle: 'Home & Scent',
    category: 'beginner',
    badge: 'Everything You Need in One Box!',
    ageLabel: 'Ages 14+ • Beginner',
    yieldLabel: 'Makes 4 Candles',
    price: 1499,
    shortDescription:
      'Complete home candle studio with natural soy wax flakes, cotton wicks, fragrance oils, ceramic jars, and dyes.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB10tlsuBkFOTAlXEENZcbsQHdL9SjK_CEgvOsf1LVOX5NsDDkseOrS2nzld1PFQw3A0bASfpp5c08m8f2KBDnHZ-ZR-_Lv7CMfjT4-4oZlHu75ZdxOaH7Xd2LEzCeTxzx8RtERdvj1ZlBSjNHHQXrslB-lUfTlb5uBIkHl2qVaKxfJpb0vGoxcdrx-w0jOZWiiL644-CH9Ix0haPUFyYCveqOlyoWMR1iNA4SCT14',
    imageAlt:
      'Artisanal Candle Making Kit flat-lay on warm cream surface, showing a bag of natural soy wax flakes, braided cotton wicks, amber glass fragrance oil bottles, matte terracotta and sage ceramic candle jars, colour dye blocks, and a printed step-by-step instruction card in soft sunlit studio lighting.',
    materials: [
      'Soy Wax',
      'Cotton Wicks',
      'Fragrance Oils',
      'Candle Containers',
      'Colour Dyes',
      'Step-by-step Instructions',
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Melt',
        description: 'Gently melt soy wax flakes in a double boiler until clear.',
      },
      {
        stepNumber: 2,
        title: 'Scent & Tint',
        description: 'Stir in fragrance oils and colour dye chips at 65°C.',
      },
      {
        stepNumber: 3,
        title: 'Pour & Cure',
        description: 'Center cotton wicks in containers, pour slowly, and cure 24 hours.',
      },
    ],
    featuredOnHome: false,
    showOnKitsPage: true,
  },
  {
    kitCode: 2,
    slug: 'painting-kit',
    name: 'Painting Kit',
    subtitle: 'Fine Art & Canvas',
    category: 'beginner',
    badge: 'Everything You Need in One Box!',
    ageLabel: 'Ages 12+ • All Levels',
    yieldLabel: 'Studio Grade',
    price: 1799,
    shortDescription:
      'Stretched cotton canvas, rich acrylic tubes, wooden brushes, ceramic mixing palette, and tabletop easel.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAJmDJESG4WvahW6PYziaWhBBUyfsIlRBfUQ2PFtDKu0gE7wT9xZGqH8M2eGRCnRBQEHQC6fYz9suybpVY85771r6vBb5HcrhJ_KwGT5XqAdMQaeZTk6vQjoHCUWfa6F2QZ6Q1UL8niGXfprwXKAoMv7Hjvdi51hh5ur-ReLzPkJcwxYEz_h8kiVBMWqZwcppFWDEWcJeaJZuGFfIuKIlSYKG5BRigmUlL2cnFivOA',
    imageAlt:
      'Artisanal Painting Kit arranged on a sunlit studio desk, featuring a stretched cotton canvas, vibrant acrylic paint tubes in warm terracotta, ochre, and sage, wooden paintbrushes, a ceramic mixing palette, a compact beechwood tabletop easel, and an illustrated painting guide.',
    materials: [
      'Stretched Canvas',
      'Acrylic Paint Colours',
      'Brushes',
      'Mixing Palette',
      'Tabletop Easel',
      'Instructions',
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Prime & Sketch',
        description: 'Set your canvas on the tabletop easel and lightly block in shapes.',
      },
      {
        stepNumber: 2,
        title: 'Layer Tones',
        description: 'Blend acrylics on the palette from background washes to foreground.',
      },
      {
        stepNumber: 3,
        title: 'Detail',
        description: 'Use fine round brushes for highlights and crisp botanical edges.',
      },
    ],
    featuredOnHome: false,
    showOnKitsPage: true,
  },
  {
    kitCode: 3,
    slug: 'jewellery-making-kit',
    name: 'Jewellery Making Kit',
    subtitle: 'Wearable Craft',
    category: 'beginner',
    badge: 'Everything You Need in One Box!',
    ageLabel: 'Ages 13+ • Beginner',
    yieldLabel: 'Makes 8+ Pieces',
    price: 1249,
    shortDescription:
      'Compartments of assorted glass and wooden beads, waxed cords, brass chains, hooks, and precision pliers.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCyUF7enlJzUbLJ45sHxYpLAhFHsAZywMZy_Nc2YMNFCX4B3ldlrPvHWfUqUKY-mg2cFdXBA2doRwAItZkECyV3-fqkd8-ZUSI7iclwSp5dHrwOhatTZgJD8s4URVu1KVC414gEcc-b0h7Q_5EyM8tTjGgHs5G62-dqzFxkfa0ewQKrooK8XF1Nd7HgbdqpBFoD1YsOpdjAqHQ40s0Kk4RzgbYkSESrdB2E0NxUtS0',
    imageAlt:
      'Jewellery Making Kit flat-lay on warm linen cloth, featuring compartments of assorted glass and wooden beads, waxed cotton threads, brass chains, ear hooks, precision round-nose pliers, and a printed jewellery design booklet in warm morning sunlight.',
    materials: [
      'Assorted Beads',
      'Threads',
      'Chains',
      'Hooks',
      'Jewellery-making Tools',
      'Instructions',
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Design',
        description: 'Lay out your bead sequence on a soft cloth before stringing.',
      },
      {
        stepNumber: 2,
        title: 'String & Knot',
        description: 'Thread beads onto waxed cord or brass chain links.',
      },
      {
        stepNumber: 3,
        title: 'Finish',
        description: 'Use round-nose pliers to attach clasps and ear hooks securely.',
      },
    ],
    featuredOnHome: false,
    showOnKitsPage: true,
  },
  {
    kitCode: 4,
    slug: 'kids-art-kit',
    name: 'Kids Art Kit',
    subtitle: 'Young Makers',
    category: 'kids',
    badge: 'Everything You Need in One Box!',
    ageLabel: 'Ages 4–10 • Kid-Safe',
    yieldLabel: 'Non-Toxic',
    price: 899,
    shortDescription:
      'Beeswax crayons, vibrant colour pencils, textured drawing sheets, safe craft materials, and decorative stickers.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCVWoCFpNEvZpeP4O1ZwkIH2GexbDlVBG4C9jX9x2GttjxGfIExZioZYz2npV5TUKNOvLlsA95arMZOGNsfHno3YbFntKQIH-JM8Ca9F14Ep9RkEgamlUVy6W9xjF9oSlusR0N8KrEba3UuHUQBhcHA5q2ZegXTNbEXQZaNsMcWMkFFFlvxnyVaqYB9_xJ4ivvhndu1hN3ozcSthyhJEzzarLYcE2iGw6bHz7K7t2w',
    imageAlt:
      'Cheerful Kids Art Kit flat-lay on a sunlit wooden table, featuring beeswax crayons, vibrant colour pencils, thick textured drawing sheets, child-safe craft scissors, felt shapes, wooden stamps, and colourful decorative stickers in warm studio lighting.',
    materials: [
      'Crayons',
      'Colour Pencils',
      'Drawing Sheets',
      'Safe Craft Materials',
      'Decorative Accessories',
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Sketch',
        description: 'Choose a textured drawing sheet and outline with crayons.',
      },
      {
        stepNumber: 2,
        title: 'Colour',
        description: 'Layer soft colour pencils for bright, playful shading.',
      },
      {
        stepNumber: 3,
        title: 'Decorate',
        description: 'Add safe craft shapes and decorative accessories to finish.',
      },
    ],
    featuredOnHome: false,
    showOnKitsPage: true,
  },

  // 3 Best-Selling Craft Kits on Home Page
  {
    kitCode: 101,
    slug: 'air-dry-clay-pottery-kit',
    name: 'Air-Dry Clay Pottery Kit',
    subtitle: 'Sculpt & Glaze',
    category: 'beginner',
    badge: 'Everything You Need in One Box!',
    ageLabel: 'Ages 12+ • Beginner',
    yieldLabel: 'Makes 3 Pieces',
    price: 1299,
    shortDescription:
      'Includes 2kg terracotta clay, 5 carving tools, gloss varnish & illustrated booklet.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBOvmWU7Upb6nYuQdEWVNyUqm85H1_BfNH9fyg1miWj4mdjvxgWUuoaDTmGPbkHA7uzNKZ6jbGCsaN5XjvvP_kSvFwDiPL6ztFPUIucYENFpmND1g2GakudNp1qVglfr1V0uxOBsSBdjkxXrikyT3km-lN2IQ_fv64PTbFe1NZ2Q68TDYX5SnU_3C-BOIzHetD7KrQmi136dnXjDBzA0nkbEv1Ljzmd7PSJRxuB1zE',
    imageAlt:
      'Flat lay of an air-dry clay pottery kit inside a kraft box with wooden sculpting tools, sponge, acrylic paints, and a printed guide.',
    materials: ['2kg Terracotta Air-Dry Clay', '5 Carving Tools', 'Gloss Varnish', 'Illustrated Booklet'],
    steps: [
      { stepNumber: 1, title: 'Shape', description: 'Knead clay and form pinch bowls or coils.' },
      { stepNumber: 2, title: 'Dry', description: 'Air-dry slowly for 48 hours away from direct heat.' },
      { stepNumber: 3, title: 'Seal', description: 'Paint and seal with studio gloss varnish.' },
    ],
    featuredOnHome: true,
    showOnKitsPage: false,
  },
  {
    kitCode: 102,
    slug: 'botanical-embroidery-box',
    name: 'Botanical Embroidery Box',
    subtitle: 'Needle & Thread',
    category: 'beginner',
    badge: 'Everything You Need in One Box!',
    ageLabel: 'Ages 10+ • Beginner',
    yieldLabel: '1 Full Hoop',
    price: 999,
    shortDescription:
      'Includes 8-inch bamboo hoop, 12 earthy flosses, linen fabric & stitch guide.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDHWe-76iN7ks7LkPreVmdNdkMUlPocl45EPEe2sd39SVEsC2WS6puaRIR6XfXUrBv3wZ4FyelUYzkRgvTrkw4kgjngJCHnVUz0TBZiDz9JmvFhd7ZXMNh1FP4292q5beGHqyZXG6fLlQo2xdvwWAnCmN5DSmgHn5lR78_vE4FcO6HmaqMiFX5pC6TQsO-bKeAGsVTuOiijOt2G1-EotuvRBaNWQ88AO4a9DRSzgtg',
    imageAlt:
      'Botanical embroidery starter kit featuring a bamboo hoop, pre-printed linen fabric, earthy pastel cotton threads, and brass needles.',
    materials: ['8-inch Bamboo Hoop', '12 Earthy Cotton Flosses', 'Pre-printed Linen', 'Brass Needles'],
    steps: [
      { stepNumber: 1, title: 'Hoop', description: 'Stretch linen taut inside the bamboo hoop.' },
      { stepNumber: 2, title: 'Stitch', description: 'Follow stem, satin, and French knot stitch guides.' },
      { stepNumber: 3, title: 'Display', description: 'Trim excess fabric and hang as wall art.' },
    ],
    featuredOnHome: true,
    showOnKitsPage: false,
  },
  {
    kitCode: 103,
    slug: 'artisan-candle-making-kit-home',
    name: 'Artisan Candle Making Kit',
    subtitle: 'Home & Scent',
    category: 'beginner',
    badge: 'Everything You Need in One Box!',
    ageLabel: 'Ages 14+ • Beginner',
    yieldLabel: 'Makes 3 Jars',
    price: 1599,
    shortDescription:
      'Includes natural soy wax, 3 amber jars, cedarwood & lavender oils & wicks.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCjq9skeKOPxF_GqqbDzK5ULSS-2qObnqe0MIUwazSDHAaStg5LtIjhgY7qVC9bznZgopJcTptfmnntPKSZAj5Qb7Qy3C0Pq797nEnjXkYf4K3YvFMqdaHcDbp2PJUZG_Br5rt5TiTonPoF8PfLJy0s1194tonmiFPwAESzLpfeG4apvGO5erqPezEUnH3fjfhSE0OrNTOTOMg82cu4TqvC-KxTvsa9AfN-KeT27aU',
    imageAlt:
      'Soy candle making craft kit with wax flakes, amber glass jars, wooden wicks, essential oil bottles, and a pouring pitcher.',
    materials: ['Natural Soy Wax', '3 Amber Glass Jars', 'Cedarwood & Lavender Oils', 'Wooden Wicks'],
    steps: [
      { stepNumber: 1, title: 'Melt', description: 'Warm wax flakes gently in the pouring pitcher.' },
      { stepNumber: 2, title: 'Blend', description: 'Add cedarwood and lavender essential oils.' },
      { stepNumber: 3, title: 'Pour', description: 'Anchor wooden wicks and pour smoothly into amber jars.' },
    ],
    featuredOnHome: true,
    showOnKitsPage: false,
  },
];

const TUTORIALS_DATA = [
  // Beginner Level (4)
  {
    slug: 'paper-flowers',
    title: 'Paper Flowers',
    previewTitle: 'Crepe Paper Botanical Flowers',
    level: 'beginner',
    duration: '45 mins',
    materialsCount: 5,
    shortSummary: 'Master petal shaping and stem wrapping to craft everlasting botanicals.',
    introduction:
      'Craft lush, sunlit crepe paper peonies and eucalyptus stems that never wilt. Learn how to stretch grain lines, cup soft petals, and wrap stems neatly with floral tape.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuABD8GbIVR3wIb53xvlX1UFHL4V2t6faJ0MMR7T6PFnSaoDQWhnLzAJcM4oAOevFHkLX8h2PpSgU5SWeYPOX_7D8zK0wjaUXxMl0HEhV_jD4wKMQY0Fr9gOgtW1iR3KWV-EtOC9eJp5CCjoHU5qhDuUiEGiSIo5u_lc9jsIMc7IA2NCmsg4hZ2H6ue1IY9VqzU_gG5L7EAi1zP8UnOLRcseMzMn_N8f5Q_j_7djDPQ',
    imageAlt:
      'Handcrafted crepe paper flowers in warm terracotta, dusty rose, and cream arranged in a stoneware vase.',
    videoPreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuChC3cv0ZA9_SCj1qf4MtF4mhrKNtpPfF8RWwoA-iBZLPySreIRMsPM34baDFjG9EO9PfT_OCoTU6JoTTloIQjd3Vo0ZeMmFrNC99e2PyCrwSs1kvJg_uaSa9UHNzGKVRJ4dDJV-Pvy2FMeemIpjztJLnVP_oCe-SfXZXyWi2Tdg-Nf10N8mKpQNSIT-HWsIeM1g0u9ebnc9IkYv8QFu8UTY4lt4_eDnjN3vhpSreQ',
    videoDuration: '09:15',
    finalProjectImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuABD8GbIVR3wIb53xvlX1UFHL4V2t6faJ0MMR7T6PFnSaoDQWhnLzAJcM4oAOevFHkLX8h2PpSgU5SWeYPOX_7D8zK0wjaUXxMl0HEhV_jD4wKMQY0Fr9gOgtW1iR3KWV-EtOC9eJp5CCjoHU5qhDuUiEGiSIo5u_lc9jsIMc7IA2NCmsg4hZ2H6ue1IY9VqzU_gG5L7EAi1zP8UnOLRcseMzMn_N8f5Q_j_7djDPQ',
    requiredMaterials: [
      'Italian crepe paper (terracotta, blush, cream)',
      '18-gauge floral stem wire',
      'Sage green floral tape',
      'Fine craft scissors & PVA glue',
      'Wooden dowel for curling petal edges',
    ],
    steps: [
      {
        stepNumber: '01',
        title: 'Cut Along the Grain',
        description: 'Cut teardrop petals with the crepe grain running vertically so they stretch cleanly.',
      },
      {
        stepNumber: '02',
        title: 'Cup & Curl Petals',
        description: 'Gently pull the center of each petal outward with your thumbs and curl the top edge around a dowel.',
      },
      {
        stepNumber: '03',
        title: 'Build the Bloom',
        description: 'Glue inner bud petals tightly around the wire tip, layering outer petals in a staggered spiral.',
      },
      {
        stepNumber: '04',
        title: 'Wrap the Stem',
        description: 'Stretch sage floral tape to activate its wax adhesive and wrap smoothly down the stem.',
      },
    ],
    featuredOnHome: true,
    isDefaultPreview: false,
  },
  {
    slug: 'handmade-greeting-cards',
    title: 'Handmade Greeting Cards',
    previewTitle: 'Botanical Wax-Seal Greeting Cards',
    level: 'beginner',
    duration: '40 mins',
    materialsCount: 6,
    shortSummary: 'Create deckle-edge cotton stationery adorned with pressed blooms and wax seals.',
    introduction:
      'Elevate handwritten notes with tactile cotton rag cards, real pressed botanicals, and warm terracotta wax seals.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBZBMMLOSjE-_clGE0mk3i3-CktCnh7sKkht7DHRcuD23wNTyWhz_4hD9ro0Ke_ZtBsRnZPbxTr1idpqDo03V-ijTM4WfuQIyEEglvV_ES3DTVheDCr614qJOlMaclbsGSab3bDgiKw8FUcH7H9S4MXDGSnRDgd83jnlpCKR8sAp480wYiCB-KFo_tZnNd2w_iiQ3H2AcLqN_lyhz0dOLovHfl1BxvPM2YuBhCGhlE',
    imageAlt:
      'Handmade textured cotton paper greeting cards with pressed botanicals and terracotta wax seals.',
    videoPreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBZBMMLOSjE-_clGE0mk3i3-CktCnh7sKkht7DHRcuD23wNTyWhz_4hD9ro0Ke_ZtBsRnZPbxTr1idpqDo03V-ijTM4WfuQIyEEglvV_ES3DTVheDCr614qJOlMaclbsGSab3bDgiKw8FUcH7H9S4MXDGSnRDgd83jnlpCKR8sAp480wYiCB-KFo_tZnNd2w_iiQ3H2AcLqN_lyhz0dOLovHfl1BxvPM2YuBhCGhlE',
    videoDuration: '08:20',
    finalProjectImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBZBMMLOSjE-_clGE0mk3i3-CktCnh7sKkht7DHRcuD23wNTyWhz_4hD9ro0Ke_ZtBsRnZPbxTr1idpqDo03V-ijTM4WfuQIyEEglvV_ES3DTVheDCr614qJOlMaclbsGSab3bDgiKw8FUcH7H9S4MXDGSnRDgd83jnlpCKR8sAp480wYiCB-KFo_tZnNd2w_iiQ3H2AcLqN_lyhz0dOLovHfl1BxvPM2YuBhCGhlE',
    requiredMaterials: [
      '300 GSM cotton cardstock',
      'Pressed dried chamomile & fern leaves',
      'Terracotta sealing wax beads & brass stamp',
      'Linen twine & archival glue pen',
      'Bone folder for crisp creases',
      'Kraft envelopes',
    ],
    steps: [
      { stepNumber: '01', title: 'Score & Fold', description: 'Score each cotton card down the center with a bone folder for a clean edge.' },
      { stepNumber: '02', title: 'Compose Botanicals', description: 'Arrange dried stems on the card face and secure with tiny dabs of archival glue.' },
      { stepNumber: '03', title: 'Pour the Wax Seal', description: 'Melt three wax beads in a brass spoon, pour onto the stem base, and press your stamp.' },
      { stepNumber: '04', title: 'Add Linen Tie', description: 'Finish with a soft linen twine bow before slipping into kraft envelopes.' },
    ],
    featuredOnHome: false,
    isDefaultPreview: false,
  },
  {
    slug: 'simple-bracelets',
    title: 'Simple Bracelets',
    previewTitle: 'Braided Earth-Tone Beaded Bracelets',
    level: 'beginner',
    duration: '30 mins',
    materialsCount: 4,
    shortSummary: 'Learn macramé sliding knots paired with ceramic and wooden accent beads.',
    introduction:
      'Design stackable everyday bracelets using waxed cotton cord, matte ceramic beads, and a smooth adjustable sliding knot closure.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAMGeh15a9S3vQLLyH42mQE5LXFkTWiJHU0_TgGwvymhAmr8XVPlmq2K3vNxt6MHzQ3ECWY7bGCV0NgPhOyAv_w4MeKdRoj2o9njEJDREfGJFeYlYX2oAZFqhzmTg5vVD7kQiQ2qiCgAobxYMQZM8FMl4s1WXON53rXl-Pg_5XF3gGTESL3ni4V422aIwmE9svEmFlTogyJ6vlvN6iV2ggJiPouxlsu_hhKQjcPnUQ',
    imageAlt: 'Braided cotton cord and natural ceramic bead bracelets in terracotta and sage green.',
    videoPreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAMGeh15a9S3vQLLyH42mQE5LXFkTWiJHU0_TgGwvymhAmr8XVPlmq2K3vNxt6MHzQ3ECWY7bGCV0NgPhOyAv_w4MeKdRoj2o9njEJDREfGJFeYlYX2oAZFqhzmTg5vVD7kQiQ2qiCgAobxYMQZM8FMl4s1WXON53rXl-Pg_5XF3gGTESL3ni4V422aIwmE9svEmFlTogyJ6vlvN6iV2ggJiPouxlsu_hhKQjcPnUQ',
    videoDuration: '06:50',
    finalProjectImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAMGeh15a9S3vQLLyH42mQE5LXFkTWiJHU0_TgGwvymhAmr8XVPlmq2K3vNxt6MHzQ3ECWY7bGCV0NgPhOyAv_w4MeKdRoj2o9njEJDREfGJFeYlYX2oAZFqhzmTg5vVD7kQiQ2qiCgAobxYMQZM8FMl4s1WXON53rXl-Pg_5XF3gGTESL3ni4V422aIwmE9svEmFlTogyJ6vlvN6iV2ggJiPouxlsu_hhKQjcPnUQ',
    requiredMaterials: [
      '1mm waxed cotton cord (terracotta & sand)',
      'Assorted 4mm ceramic & wood beads',
      'Sharp embroidery scissors',
      'Clipboard or tape to anchor cords',
    ],
    steps: [
      { stepNumber: '01', title: 'Measure & Anchor', description: 'Cut two 45cm cords, knot one end, and clip securely to a board.' },
      { stepNumber: '02', title: 'Thread & Braid', description: 'Thread beads symmetrically onto the center cord and tie square knots between them.' },
      { stepNumber: '03', title: 'Tie Sliding Knot', description: 'Overlap the tail ends and tie 4 square knots over both strands for an adjustable fit.' },
      { stepNumber: '04', title: 'Trim & Seal', description: 'Add tiny end beads, knot securely, and trim excess cord cleanly.' },
    ],
    featuredOnHome: false,
    isDefaultPreview: false,
  },
  {
    slug: 'decorative-jars',
    title: 'Decorative Jars',
    previewTitle: 'Textured Terracotta & Twine Apothecary Jars',
    level: 'beginner',
    duration: '50 mins',
    materialsCount: 5,
    shortSummary: 'Upcycle glass jars into earthy matte planters and dried-stem vases.',
    introduction:
      'Give everyday glass jars a warm ceramic look using baking-soda chalk paint, natural jute twine, and dried botanical accents.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAoXn35znuxYcsoY4Yfb55LG1hF4SJOL9fAE9SM5ZRdsfdAs5jDI_bqJgsjUV5sv0Cy8O5pBmqwwTxqw95MPymRo5Z_XGVgKz1qLNO1ZV5pgOnFw6D8aqJdCYJs1Z-13XsgnGVRPS7YBP78JyaE_oPaqenzgQ5MB_o4QKnryVvES-3lxmHI9mLKGADoDeMLvaqLBo5d1Q1HUh7dc5YPQe03ufJwHzW4a-LYMM8lM24',
    imageAlt: 'Upcycled glass apothecary jars wrapped in natural jute twine and matte terracotta paint.',
    videoPreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAoXn35znuxYcsoY4Yfb55LG1hF4SJOL9fAE9SM5ZRdsfdAs5jDI_bqJgsjUV5sv0Cy8O5pBmqwwTxqw95MPymRo5Z_XGVgKz1qLNO1ZV5pgOnFw6D8aqJdCYJs1Z-13XsgnGVRPS7YBP78JyaE_oPaqenzgQ5MB_o4QKnryVvES-3lxmHI9mLKGADoDeMLvaqLBo5d1Q1HUh7dc5YPQe03ufJwHzW4a-LYMM8lM24',
    videoDuration: '10:05',
    finalProjectImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAoXn35znuxYcsoY4Yfb55LG1hF4SJOL9fAE9SM5ZRdsfdAs5jDI_bqJgsjUV5sv0Cy8O5pBmqwwTxqw95MPymRo5Z_XGVgKz1qLNO1ZV5pgOnFw6D8aqJdCYJs1Z-13XsgnGVRPS7YBP78JyaE_oPaqenzgQ5MB_o4QKnryVvES-3lxmHI9mLKGADoDeMLvaqLBo5d1Q1HUh7dc5YPQe03ufJwHzW4a-LYMM8lM24',
    requiredMaterials: [
      'Clean glass jars',
      'Acrylic paint + 1 tbsp baking soda',
      'Natural jute twine',
      'Sponge brush & rubbing alcohol',
      'Dried eucalyptus sprigs',
    ],
    steps: [
      { stepNumber: '01', title: 'Prep the Glass', description: 'Wipe jars thoroughly with rubbing alcohol so paint adheres evenly.' },
      { stepNumber: '02', title: 'Mix Texture Paint', description: 'Stir baking soda into terracotta and cream acrylics until mousse-like.' },
      { stepNumber: '03', title: 'Apply Two Coats', description: 'Dab on paint with a sponge brush, letting the first coat dry 20 minutes.' },
      { stepNumber: '04', title: 'Wrap Twine Neck', description: 'Wind jute twine around the jar neck and tuck in a sprig of dried eucalyptus.' },
    ],
    featuredOnHome: false,
    isDefaultPreview: false,
  },

  // Intermediate Level (4)
  {
    slug: 'handmade-jewellery',
    title: 'Handmade Jewellery',
    previewTitle: 'Sculpted Polymer Clay & Brass Earrings',
    level: 'intermediate',
    duration: '1.5 hours',
    materialsCount: 8,
    shortSummary: 'Condition, marble, bake, and assemble bespoke polymer clay statement hoops.',
    introduction:
      'Learn marbling techniques, clean arch cutting, proper oven curing temperatures, and jump-ring assembly to create boutique-quality clay earrings.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBWr3I-1HUTTA7idtFLKbgDkmli2V20Prsbb3ejebGz3tASOHbhjHmplP4i90uNJV8h5-kGEBnswT_KxbsBe7euU9bv_BQeHkCRPzKOi5spQAHDhsdszkMEwWr_AN85IJpdRq-D8K-Idgm-9l6i2v77uWo-yPULUHFstMYwPU198sgPKjJK60sDUGGdD7KfkKA4Ake_DIq__YGfyh-Go8mxABs8lB9u-F70Bsr62jI',
    imageAlt: 'Sculpted polymer clay and brass hoop earrings in warm terracotta and blush pink.',
    videoPreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDx7yiyyH-4cd7b5dGU8LRaT_TRZHV0b-Eqyf1Ctm6rfVFToAGBYSESMw18bMAQ-EUEW8zYgRotxUtjiNWY-ZPAiZuL_TqfQuMZC3vpn6HYjxoW3qo_RsbScqLKZLSIKILXyCzhV_8On_Phkl13MJxTISsuP9xcUSy28LFg-N1GOG4Y02OkcnKfGLV3_wUYgc6u9Sjf2qNjlbfTcYTMsvZAjZk7Xisricrc5KZU0sI',
    videoDuration: '16:30',
    finalProjectImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBWr3I-1HUTTA7idtFLKbgDkmli2V20Prsbb3ejebGz3tASOHbhjHmplP4i90uNJV8h5-kGEBnswT_KxbsBe7euU9bv_BQeHkCRPzKOi5spQAHDhsdszkMEwWr_AN85IJpdRq-D8K-Idgm-9l6i2v77uWo-yPULUHFstMYwPU198sgPKjJK60sDUGGdD7KfkKA4Ake_DIq__YGfyh-Go8mxABs8lB9u-F70Bsr62jI',
    requiredMaterials: [
      'Polymer clay blocks (terracotta, cream, blush)',
      'Acrylic clay roller & ceramic baking tile',
      'Arch & circle brass cutters',
      'Needle tool & 800-grit wet sandpaper',
      'Brass jump rings & hypoallergenic posts',
      'Round-nose & flat-nose pliers',
    ],
    steps: [
      { stepNumber: '01', title: 'Condition & Roll', description: 'Warm clay in your hands and roll to an even 3mm thickness on a ceramic tile.' },
      { stepNumber: '02', title: 'Cut & Pierce', description: 'Press arch cutters cleanly and pierce jump-ring holes 3mm from the edge.' },
      { stepNumber: '03', title: 'Bake & Sand', description: 'Bake at 130°C for 30 minutes, cool completely, and buff edges under water.' },
      { stepNumber: '04', title: 'Assemble Brass', description: 'Twist open jump rings side-to-side with pliers and link clay shapes to ear posts.' },
    ],
    featuredOnHome: false,
    isDefaultPreview: false,
  },
  {
    slug: 'candle-decoration',
    title: 'Candle Decoration',
    previewTitle: 'Botanical Candle Decoration',
    level: 'intermediate',
    duration: '1 hour',
    materialsCount: 7,
    shortSummary: 'Embed pressed wildflowers into soy pillar candles using the warm-spoon method.',
    introduction:
      'Transform simple pillar candles into luminous botanical keepsakes. Using a gentle warm-spoon technique, you will embed pressed wildflowers and sage leaves into soy wax for a serene, studio-crafted finish.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBZyQ48wDebV4Jfzegcim4gC4sJs29K4VOQKDORLISbUcMhXbXIVMf-Qs2WbZLaTHPMmAPudgnKDiy8BtmcsJ5mQakmP7F5lpOhixFVKkCw8bdy2DVksj8cV10PpTuuJ0Ebpmfc2HceTlDrwG5gha_sgjKOvgXgwjxtHULWAApicKSKHVdEH4VZfEf25US54_oADLTvnqKsyshqjL9d_YfptC31T24LwhG5raW23qo',
    imageAlt:
      'Hand-poured soy pillar candles adorned with pressed dried wildflowers and sage leaves.',
    videoPreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBqyxaFUy-_NB-cjP1nyeRVxn9_wdTyJIA2kSLDnVNi6K_lpC4p8qf5cSFDDWyqtd1j5QtQrShy26VGpXs617iUJyG9OjD0ZhCZp0lf7dCzVe4KBFVao06Gp6wqsaZNhyS28US8OWFRG5goWl0eVmKdPJBCI-LVQla2ugvoja1KGcJevRiWITEK40FnrCy091NV13tEokas-5GF0wSQIAg55BbXXUV_3Arn2Q8VhIc',
    videoDuration: '12:40',
    finalProjectImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCKkb_hvczp-KwtAwr5S-GWrfBnPT4cEyDfmy983RqmUvGOhfbkExF_4eaYg9kpRgFVM258JcNN5Ef0Rm-g2zMxNGgp5wqjOhkxBapPjjc_UtLqRJMd1wET2aBi4Q9L0qkkKoPt077mtgUrLQdEaWxjx-9iuJMIyMPjsOTtd--tnKMCv9OIGsgo5NinIg6FQMqHBftz3t5yIrtjaJSoC7NW59zlujHmDUaE_uWZ-XA',
    requiredMaterials: [
      'Unscented soy pillar candle (3×6 inch)',
      'Pressed dried wildflowers & sage leaves',
      'Metal teaspoon & tea light warmer',
      'Fine-tip tweezers for placement',
      'Wax paper & soft cotton cloth',
    ],
    steps: [
      {
        stepNumber: '01',
        title: 'Arrange Your Botanicals',
        description:
          'Lay out your pressed flowers on wax paper to plan a balanced, natural composition before warming the wax.',
      },
      {
        stepNumber: '02',
        title: 'Warm the Spoon',
        description:
          'Hold the back of a metal spoon over a lit tea light for 10 seconds until comfortably warm, then wipe any soot.',
      },
      {
        stepNumber: '03',
        title: 'Press & Seal',
        description:
          'Place each flower onto the candle with tweezers and gently glide the warm spoon over it so the wax melts slightly and seals it.',
      },
      {
        stepNumber: '04',
        title: 'Smooth & Cure',
        description:
          'Buff the cooled surface lightly with a soft cotton cloth for a seamless, satin studio finish.',
      },
    ],
    featuredOnHome: false,
    isDefaultPreview: true,
  },
  {
    slug: 'wall-hanging',
    title: 'Wall Hanging',
    previewTitle: 'Woven Macramé & Wool Roving Wall Hanging',
    level: 'intermediate',
    duration: '2 hours',
    materialsCount: 6,
    shortSummary: 'Combine lark’s head, square, and clove-hitch knots with textured wool roving.',
    introduction:
      'Create a tactile heirloom wall hanging blending unbleached cotton macramé knots with plush terracotta and sage wool roving waves.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDFwnakYLWkL2VVB7R9HauP9hqBf_auZ4evNqO8Piybru4mR7xRRHzngfNCCG1UVX_7LIhiLSKPMFESc2Zjsa_xb019_26xiISuSm5JDIv2zs6zBgCVthVFCZKQuYJaSoZTfa8o9jug7LGgX7ImSuFxnnoTPAHeCCWU06fT8ki94Wb7-9v3FvqOT-8IS0Vvf1vqf4MqVI4a5u_mKty7--CrdsqP0tHeQoqzeSQ_TRw',
    imageAlt: 'Woven macrame and wool roving wall hanging in cream, terracotta, and sage green.',
    videoPreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCu2ChTJc6eaVcFh9pv3FQgYYi9LIZY4i6xyVtzaXu4XitmLU8AwRcEBsyhsUXoP01yhav4jY9Xh6K5JBxourj4RxoBCH7U_XCz-SHFefPW654bVO1Erd59QezCvR7cWgyx8k7zyUZfyNw_M8crlBkf99eN1T-QPuyGiKjgIRuN-UkRo7zryBFRtwzPaQ_rc-HcxNmHNbuP_AKMAhvQ2kaeL1zrGeydAXgylPFyH34',
    videoDuration: '18:45',
    finalProjectImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDFwnakYLWkL2VVB7R9HauP9hqBf_auZ4evNqO8Piybru4mR7xRRHzngfNCCG1UVX_7LIhiLSKPMFESc2Zjsa_xb019_26xiISuSm5JDIv2zs6zBgCVthVFCZKQuYJaSoZTfa8o9jug7LGgX7ImSuFxnnoTPAHeCCWU06fT8ki94Wb7-9v3FvqOT-8IS0Vvf1vqf4MqVI4a5u_mKty7--CrdsqP0tHeQoqzeSQ_TRw',
    requiredMaterials: [
      '4mm single-strand cotton cord (30 meters)',
      'Sanded driftwood dowel (35cm)',
      'Merino wool roving (terracotta & sage)',
      'Sharp fabric shears & wooden comb',
    ],
    steps: [
      { stepNumber: '01', title: 'Mount Cords', description: 'Attach 16 equal cords to your driftwood dowel using lark’s head knots.' },
      { stepNumber: '02', title: 'Knot Diamond Lattice', description: 'Work alternating square knots and double half-hitch diagonals.' },
      { stepNumber: '03', title: 'Weave Wool Roving', description: 'Loop soft wool roving through the open lattice for organic sculptural texture.' },
      { stepNumber: '04', title: 'Comb & Trim Fringe', description: 'Unravel lower cords, comb lightly, and trim into a clean V-shaped fringe.' },
    ],
    featuredOnHome: false,
    isDefaultPreview: false,
  },
  {
    slug: 'resin-art-projects',
    title: 'Resin Art Projects',
    previewTitle: 'Botanical Gold-Leaf Resin Coasters',
    level: 'intermediate',
    duration: '2.5 hours',
    materialsCount: 9,
    shortSummary: 'Learn bubble-free pouring, pigment swirling, and botanical embedding.',
    introduction:
      'Cast crystal-clear epoxy coasters embedded with dried chamomile blossoms and shimmering gold leaf flakes without trapped micro-bubbles.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD9BY9Dcor0QMxjq0mT0gB3JU4SreV3vfSm7llmxqqHY-hkBKN3sONSW0wn1KF8khtRJIAASW0bisaQRDEcIB3XFhFZPlRJbqy8NYumWLjO7sG2g1bj9Mg3XUQaUwu8uwTCnyg6OD8VFALgVuwWNP_N35H0KKetbJgfryWIMgyA0b85VGzEY7ozlN3HO3nUMBPXpO_0UUbp8cA38vnTIW28Swf8sT1pa6bumVK2L6s',
    imageAlt: 'Translucent resin coasters embedded with pressed chamomile flowers and gold flakes.',
    videoPreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCBxLqk4HbP0x1tAIvmTnq_x4PhWd_RThiiY1u0tn1ZwzjQ3_Wpjl_BrXkINqM26T6bVm5qkI61aM3FmI0f_zxdAT3Ib8QdADWwnLJmsPTrRr0QVL5lBWvD_fsQ8IBFgUeTV_vn-6EXX8RFauP7JC-QftyvtlJbfowHa3Hrj_szEffneaBYCG4PaH2gVplirgGYRkcJPHVdw6jTcNSswJQjml3NRKwgWu3GkJ5qkRo',
    videoDuration: '15:10',
    finalProjectImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD9BY9Dcor0QMxjq0mT0gB3JU4SreV3vfSm7llmxqqHY-hkBKN3sONSW0wn1KF8khtRJIAASW0bisaQRDEcIB3XFhFZPlRJbqy8NYumWLjO7sG2g1bj9Mg3XUQaUwu8uwTCnyg6OD8VFALgVuwWNP_N35H0KKetbJgfryWIMgyA0b85VGzEY7ozlN3HO3nUMBPXpO_0UUbp8cA38vnTIW28Swf8sT1pa6bumVK2L6s',
    requiredMaterials: [
      '2:1 crystal-clear casting resin & hardener',
      'Silicone coaster molds (set of 4)',
      'Pressed chamomile & gold leaf flakes',
      'Nitrile gloves, mixing cups & wooden stirrers',
      'Heat gun or lighter for popping surface bubbles',
    ],
    steps: [
      { stepNumber: '01', title: 'Measure & Mix Slowly', description: 'Stir resin and hardener gently for 3 full minutes, scraping cup sides.' },
      { stepNumber: '02', title: 'Pour Base Layer', description: 'Pour a 3mm clear base layer and place dried blooms face-down.' },
      { stepNumber: '03', title: 'Add Gold Flakes & Top Coat', description: 'Wait 4 hours until tacky, add gold leaf, and pour the final clear coat.' },
      { stepNumber: '04', title: 'Cure & Demold', description: 'Cover to protect from dust and cure 24 hours before demolding.' },
    ],
    featuredOnHome: true,
    isDefaultPreview: false,
  },

  // Advanced Level (4)
  {
    slug: 'advanced-resin-art',
    title: 'Advanced Resin Art',
    previewTitle: 'Multi-Layered Geode Resin Serving Tray',
    level: 'advanced',
    duration: '4 hours',
    materialsCount: 12,
    shortSummary: 'Build mineral depth with mica pigments, cell lacing, and metallic bronze rims.',
    introduction:
      'Master multi-stage geode resin pouring using opaque mineral pigments, translucent amber veins, and hand-gilded metallic edges.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBv_Dcc7wJ2e1PrgLVJ1cwxjxhz9CPtAzvy7WM6mLcT2xOVfadKBfEqpik2Dof6vPqMqCM3brO5ys4eMZlO8LnhS9Ee_evUSrEMmPxeYTTRHKVfavAHENK7szuUcgj7RPZFT8pbNBYY9FfEptMrXidDNfrTrMOOn0yDTq2VCT17rUhtZV94LMhz-EiSMZ8DDONIfDYWedUN9H494iXpyMfn4ZINI0O9598bylSppx4',
    imageAlt: 'Multi-layered geode resin serving tray with terracotta, ivory, and sage pigments.',
    videoPreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBv_Dcc7wJ2e1PrgLVJ1cwxjxhz9CPtAzvy7WM6mLcT2xOVfadKBfEqpik2Dof6vPqMqCM3brO5ys4eMZlO8LnhS9Ee_evUSrEMmPxeYTTRHKVfavAHENK7szuUcgj7RPZFT8pbNBYY9FfEptMrXidDNfrTrMOOn0yDTq2VCT17rUhtZV94LMhz-EiSMZ8DDONIfDYWedUN9H494iXpyMfn4ZINI0O9598bylSppx4',
    videoDuration: '24:10',
    finalProjectImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBv_Dcc7wJ2e1PrgLVJ1cwxjxhz9CPtAzvy7WM6mLcT2xOVfadKBfEqpik2Dof6vPqMqCM3brO5ys4eMZlO8LnhS9Ee_evUSrEMmPxeYTTRHKVfavAHENK7szuUcgj7RPZFT8pbNBYY9FfEptMrXidDNfrTrMOOn0yDTq2VCT17rUhtZV94LMhz-EiSMZ8DDONIfDYWedUN9H494iXpyMfn4ZINI0O9598bylSppx4',
    requiredMaterials: [
      'Deep-pour & tabletop epoxy resin',
      'Large silicone geode tray mold',
      'Terracotta, sage & pearl mica powders',
      'Metallic bronze paint pen & brass handles',
      'Respirator mask & digital gram scale',
    ],
    steps: [
      { stepNumber: '01', title: 'Pigment Separation', description: 'Divide mixed resin into four cups and blend terracotta, sage, ivory, and clear.' },
      { stepNumber: '02', title: 'Concentric Swirl Pour', description: 'Pour alternating rings from the rim inward, sweeping lightly with a heat gun.' },
      { stepNumber: '03', title: 'Flood Coat', description: 'Once set for 12 hours, pour a crystal flood coat for glass-like depth.' },
      { stepNumber: '04', title: 'Gild & Mount Handles', description: 'Trace the organic edges with metallic bronze and cure 48 hours.' },
    ],
    featuredOnHome: false,
    isDefaultPreview: false,
  },
  {
    slug: 'professional-candle-making',
    title: 'Professional Candle Making',
    previewTitle: 'Small-Batch Apothecary Candle Formulation',
    level: 'advanced',
    duration: '3 hours',
    materialsCount: 11,
    shortSummary: 'Calculate fragrance loads, test wick sizing, and achieve glass-smooth tops.',
    introduction:
      'Go beyond basic pouring: calculate exact 8–10% essential oil fragrance loads by weight, match wooden wick thickness to vessel diameter, and master curing chemistry.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDIcFRSDgp2RMKqp_BFiWBTvtZF0R6NqZE_Xr-ehKoTUQaQHwYG7nSYVs5rL_Qsan2GgvViIZ22OHF01yHpLXFVMI7cvk9bW89xKJPKZYCM8oSoBmj2a0THGcPOfiZJ5N17TCWGNt3gQ8_CI00H2u7tSJ_WYcPjCa3B8xKpuJZE950aqbCL8ArTpQJtT6Daji9RYopxFUIHktaB3cqPUGszL-B3TfRzGpSKkiWxmJc',
    imageAlt: 'Artisanal ceramic vessel candles with pouring pitcher and thermometer setup.',
    videoPreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDIcFRSDgp2RMKqp_BFiWBTvtZF0R6NqZE_Xr-ehKoTUQaQHwYG7nSYVs5rL_Qsan2GgvViIZ22OHF01yHpLXFVMI7cvk9bW89xKJPKZYCM8oSoBmj2a0THGcPOfiZJ5N17TCWGNt3gQ8_CI00H2u7tSJ_WYcPjCa3B8xKpuJZE950aqbCL8ArTpQJtT6Daji9RYopxFUIHktaB3cqPUGszL-B3TfRzGpSKkiWxmJc',
    videoDuration: '21:15',
    finalProjectImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDIcFRSDgp2RMKqp_BFiWBTvtZF0R6NqZE_Xr-ehKoTUQaQHwYG7nSYVs5rL_Qsan2GgvViIZ22OHF01yHpLXFVMI7cvk9bW89xKJPKZYCM8oSoBmj2a0THGcPOfiZJ5N17TCWGNt3gQ8_CI00H2u7tSJ_WYcPjCa3B8xKpuJZE950aqbCL8ArTpQJtT6Daji9RYopxFUIHktaB3cqPUGszL-B3TfRzGpSKkiWxmJc',
    requiredMaterials: [
      '464 Soy Wax & Coconut Apricot blend',
      'Digital thermometer & precision scale',
      'Crackling wooden wicks & ceramic jars',
      'Top, heart & base note essential oils',
    ],
    steps: [
      { stepNumber: '01', title: 'Pre-Heat Jars', description: 'Warm ceramic jars slightly to prevent wax pull-away and frosting.' },
      { stepNumber: '02', title: 'Heat to 85°C', description: 'Melt wax completely to 85°C, then blend fragrance oils smoothly for 2 minutes.' },
      { stepNumber: '03', title: 'Pour at 60°C', description: 'Allow wax to cool to 60°C before pouring slowly around centered wooden wicks.' },
      { stepNumber: '04', title: 'Two-Week Cure', description: 'Cure covered for 14 days for maximum scent throw and even burn pool.' },
    ],
    featuredOnHome: false,
    isDefaultPreview: false,
  },
  {
    slug: 'detailed-canvas-painting',
    title: 'Detailed Canvas Painting',
    previewTitle: 'Botanical Impasto & Palette Knife Canvas',
    level: 'advanced',
    duration: '5 hours',
    materialsCount: 14,
    shortSummary: 'Explore palette knife layering, color harmony, and expressive brushwork.',
    introduction:
      'Build rich dimensional florals and warm earthy landscapes on linen canvas using heavy-body acrylics, modeling paste, and offset palette knives.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDvWBCDCIH74Zx1kxnEkLCLczJxIqZcYm0XUK_-w6M3xGx_coZOJv2RK7tdIUOpHobJbFbKJ_9I-ukWt_CkIS-5xjvJ_jDRcpu15b2c55_pVTTs0peVlQn65DICdiBzcAWp3PVnK8CtSML26MclEEy1sboSl1Z5J9FNcF5bY65oRQpf--e31yrxQA8z0HeSva0b9BwT33AJ3IwKcaMQZOuxsGWpdNuQKdeMWnLxFmM',
    imageAlt: 'Textured botanical impasto painting on linen canvas with warm terracotta florals.',
    videoPreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCqf-AF6yJ1CuEotyYZCTixmUzdZcPJSZyUly0QgWzrzMEAsGfiQaEH3o13b8Fn3ppqz4u1Ri5xYRZF2gHF35TpzxGgt5V1Re3Wd5IqgjNu1Qbc7TRAvmvl7qrOzthSBiOObAweHhjazsjlz7FiDhD29ZOhOsg3FBGiTSIgnEtvEg-_31zeFEsRgHh0qZEvtOKAYndC52wIavFOt8vk1m9gIgOPFUHsOe5gTb7C5jo',
    videoDuration: '28:00',
    finalProjectImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDvWBCDCIH74Zx1kxnEkLCLczJxIqZcYm0XUK_-w6M3xGx_coZOJv2RK7tdIUOpHobJbFbKJ_9I-ukWt_CkIS-5xjvJ_jDRcpu15b2c55_pVTTs0peVlQn65DICdiBzcAWp3PVnK8CtSML26MclEEy1sboSl1Z5J9FNcF5bY65oRQpf--e31yrxQA8z0HeSva0b9BwT33AJ3IwKcaMQZOuxsGWpdNuQKdeMWnLxFmM',
    requiredMaterials: [
      'Stretched linen canvas (16×20 inch)',
      'Heavy-body acrylics (terracotta, burnt sienna, sage, titanium buff)',
      'Impasto modeling paste & 3 palette knives',
      'Filbert & liner brushes + matte varnish',
    ],
    steps: [
      { stepNumber: '01', title: 'Warm Underpainting', description: 'Wash the linen canvas with diluted raw umber and warm cream tones.' },
      { stepNumber: '02', title: 'Build Impasto Paste', description: 'Mix acrylics 1:1 with modeling paste for sculptural petal ridges.' },
      { stepNumber: '03', title: 'Knife Layering', description: 'Load the belly of a teardrop knife and pull crisp petals across the wet canvas.' },
      { stepNumber: '04', title: 'Fine Highlights & Seal', description: 'Add delicate stems with a liner brush and seal once dry with matte UV varnish.' },
    ],
    featuredOnHome: true,
    isDefaultPreview: false,
  },
  {
    slug: 'complex-handmade-accessories',
    title: 'Complex Handmade Accessories',
    previewTitle: 'Hand-Stitched Vegetable-Tanned Leather Satchel',
    level: 'advanced',
    duration: '6 hours',
    materialsCount: 15,
    shortSummary: 'Master pattern cutting, saddle stitching, edge burnishing, and brass hardware.',
    introduction:
      'Craft an heirloom vegetable-tanned crossbody satchel with hand-waxed linen thread, hand-burnished edges, and solid antique brass buckles.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDV9qWysg5v3nAvkjWXAFuDqWsFnfdHN7NB15CpZcn0TB7wY1mj4U3d-h3RV5dYxTh3WgVMKmPslS8AyZnKRiWXO057ccHMaGVxD7r1kd0jyqL-GH30o1JyxMIt19jhTLz5MvWjLOwzvX7ZgU0QsS5yhlkklAr5YcmYQoiHiVyZiIM5Z7EZqVWd2-87T8YrHjzAv_MkZ1A_BkVEZkvzZN2Im1vlXrH9KhDkgkzGXkE',
    imageAlt: 'Hand-stitched vegetable-tanned leather crossbody bag with brass hardware.',
    videoPreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDV9qWysg5v3nAvkjWXAFuDqWsFnfdHN7NB15CpZcn0TB7wY1mj4U3d-h3RV5dYxTh3WgVMKmPslS8AyZnKRiWXO057ccHMaGVxD7r1kd0jyqL-GH30o1JyxMIt19jhTLz5MvWjLOwzvX7ZgU0QsS5yhlkklAr5YcmYQoiHiVyZiIM5Z7EZqVWd2-87T8YrHjzAv_MkZ1A_BkVEZkvzZN2Im1vlXrH9KhDkgkzGXkE',
    videoDuration: '32:50',
    finalProjectImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDV9qWysg5v3nAvkjWXAFuDqWsFnfdHN7NB15CpZcn0TB7wY1mj4U3d-h3RV5dYxTh3WgVMKmPslS8AyZnKRiWXO057ccHMaGVxD7r1kd0jyqL-GH30o1JyxMIt19jhTLz5MvWjLOwzvX7ZgU0QsS5yhlkklAr5YcmYQoiHiVyZiIM5Z7EZqVWd2-87T8YrHjzAv_MkZ1A_BkVEZkvzZN2Im1vlXrH9KhDkgkzGXkE',
    requiredMaterials: [
      '2mm vegetable-tanned leather hide & linen lining',
      '4mm diamond stitching chisels & rawhide mallet',
      'Waxed linen thread & harness needles',
      'Solid brass buckles, D-rings & edge slicker',
    ],
    steps: [
      { stepNumber: '01', title: 'Pattern & Cut', description: 'Trace template panels onto leather and cut cleanly with a sharp rotary knife.' },
      { stepNumber: '02', title: 'Punch & Groove', description: 'Mark stitch lines with a wing divider and punch evenly spaced chisel holes.' },
      { stepNumber: '03', title: 'Two-Needle Saddle Stitch', description: 'Lock every stitch securely using the classic figure-eight saddle stitch.' },
      { stepNumber: '04', title: 'Burnish Edges', description: 'Apply natural gum tragacanth and buff edges with a wooden slicker until glossy.' },
    ],
    featuredOnHome: false,
    isDefaultPreview: false,
  },
];

const WORKSHOPS_DATA = [
  // 6 Workshops on Workshops & Events Page
  {
    slug: 'candle-making-workshop',
    title: 'Candle Making Workshop',
    format: 'offline',
    locationBadge: 'Offline',
    locationDetail: 'Offline — Bengaluru Studio',
    dateLabel: 'Sat, 18 May • 4:00 PM',
    price: 999,
    seatsTotal: 14,
    seatsLeft: 6,
    perks: 'Materials included',
    description:
      'Pour your own scented soy wax candles in handmade ceramic vessels with dried lavender and custom essential oil blends.',
    instructor: 'Tara Sen',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuClxQOfLGYbOO5NBjA5jNyxuOSBpuW_lOEyJKBOvUvyUgWckPkfWvtB_gYgXZcVfsfe85gzQIyfGQp_irIPn7MR9xA1z2bUj-w3-wLH4T-aJrpuhXQI-vwVen0AurolqwzLT61CRV5LqmmLGTGyaiTWUF9HDUVKEGgwQjaohRfVGef3EUfyjGFl6mssHS_7B5C7zEJLWM6KDNOeAya1pY8i0Hs_5wNcs3pAXaOvPTE',
    imageAlt: 'Candle Making Workshop',
    featuredOnHome: false,
    showOnWorkshopsPage: true,
  },
  {
    slug: 'jewellery-making-workshop',
    title: 'Jewellery Making Workshop',
    format: 'online',
    locationBadge: 'Online',
    locationDetail: 'Online Live',
    dateLabel: 'Sun, 19 May • 11:00 AM',
    price: 799,
    seatsTotal: 20,
    seatsLeft: 12,
    perks: 'Kit ships prior',
    description:
      'Craft custom polymer clay and brass wire earrings live with our studio designer. Pre-portioned kit ships prior to session.',
    instructor: 'Kavya Menon',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDx7yiyyH-4cd7b5dGU8LRaT_TRZHV0b-Eqyf1Ctm6rfVFToAGBYSESMw18bMAQ-EUEW8zYgRotxUtjiNWY-ZPAiZuL_TqfQuMZC3vpn6HYjxoW3qo_RsbScqLKZLSIKILXyCzhV_8On_Phkl13MJxTISsuP9xcUSy28LFg-N1GOG4Y02OkcnKfGLV3_wUYgc6u9Sjf2qNjlbfTcYTMsvZAjZk7Xisricrc5KZU0sI',
    imageAlt: 'Jewellery Making Workshop',
    featuredOnHome: false,
    showOnWorkshopsPage: true,
  },
  {
    slug: 'painting-canvas-art-workshop',
    title: 'Painting & Canvas Art Workshop',
    format: 'offline',
    locationBadge: 'Offline',
    locationDetail: 'Offline — Mumbai Studio',
    dateLabel: 'Sat, 25 May • 3:00 PM',
    price: 1299,
    seatsTotal: 12,
    seatsLeft: 4,
    perks: 'Canvas & paints included',
    description:
      'Spend an unhurried afternoon exploring textured palette-knife florals on stretched linen canvas.',
    instructor: 'Siddharth Joshi',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB2PFVq6EBIy6tlvKLYDQ8zBl1c3fKirhQ6e6PHt4UnSzejvH3xbEnC1cXpq77ZV8FfpyRV_yhaLnPpOpRE5OsI7c88P1KiBqTXs3Jp5d5RUEvLVba6g7AOoTJJJxBPIJ1BTjsoFjQXd6EbvYu_wgzaKc4t2bR02vEfqHpC5rG95s1RmBdNju-OsClL6uQ6bSMLbqjyHQsS-5KYhff3qx9RDb6KJH0lqmU71WmSbns',
    imageAlt: 'Painting & Canvas Art Workshop',
    featuredOnHome: false,
    showOnWorkshopsPage: true,
  },
  {
    slug: 'resin-art-workshop',
    title: 'Resin Art Workshop',
    format: 'offline',
    locationBadge: 'Offline',
    locationDetail: 'Offline — Delhi Studio',
    dateLabel: 'Sun, 26 May • 2:00 PM',
    price: 1499,
    seatsTotal: 12,
    seatsLeft: 5,
    perks: 'Safety gear provided',
    description:
      'Swirl mineral pigments, gold leaf, and pressed botanicals into glossy custom resin coasters.',
    instructor: 'Isha Kapoor',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA5rzCo8cF4GKWsOOXfY6f3HH4EsUOu239bPY2hi9Y41KCbJMOJXqbSvNxhZQm-VH6fWnuXT8u2rJr7n04MLE4HS0JrPyMz2wIlXH4LPhZL5S7iPphTU4Og-xmafxyjSGmBxwzSR_WmjmTikaL9yPLAddmr5zv3oHsw_zeKZDwxJDEotpcrBGi9U_b1ofc9b7lQKc3gb1QFHfaPw_zvqO42KdoabVH-wnRO23oL7uw',
    imageAlt: 'Resin Art Workshop',
    featuredOnHome: false,
    showOnWorkshopsPage: true,
  },
  {
    slug: 'diy-home-decoration-workshop',
    title: 'DIY Home Decoration Workshop',
    format: 'online',
    locationBadge: 'Online',
    locationDetail: 'Online Live',
    dateLabel: 'Sat, 1 June • 5:00 PM',
    price: 899,
    seatsTotal: 25,
    seatsLeft: 15,
    perks: 'PDF guide included',
    description:
      'Learn foundational macramé knotting and natural decor styling to brighten your living space.',
    instructor: 'Aarohi Verma',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtCmMpwVFnKte4Zw3PvXPenAyUBOqgp70b6-WHXi0f2SxsPDoB3bFsg3pa3xHZYNTZOErp0MaqgYrhv55ga3t-KKUWdHpNPCsU5_qhL5hQD0f0WaEiSazOjIl3DDTirEqbd-sAb3JgPAWLiAihgB2ah6QSx4GGwAWVjr4MG2IWvc3hBne9eizglOuhmjx924X0Rg2sxaVfCsN5EKvpR3i0tpmPrYhtYl1YN-S_rOM',
    imageAlt: 'DIY Home Decoration Workshop',
    featuredOnHome: false,
    showOnWorkshopsPage: true,
  },
  {
    slug: 'kids-creative-art-workshop',
    title: 'Kids Creative Art Workshop',
    format: 'offline',
    locationBadge: 'Offline',
    locationDetail: 'Offline — Bengaluru Studio',
    dateLabel: 'Sun, 2 June • 10:30 AM',
    price: 599,
    seatsTotal: 16,
    seatsLeft: 8,
    perks: 'Ages 6–12',
    description:
      'Playful weekend studio session featuring clay figurines, woodblock stamping, and non-toxic tempera painting.',
    instructor: 'Riya Chatterjee',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBmSQznnVcEHVPc9A55yCTEKPsms-K5f2t5B0ng9Q6oZePse-9iy5fjkx1NsFYN2qeDcM9EVrLTIkG5qPVxYrxR8eT0MRjKgllWXezbEb-OdV7sq8rXf-7_RsisoW5HY9C_eljhqJs9bGkjbuQCyt8UQEdxrVCU0LpXVdN1ycr9R2VcvPk1C-g7WQ5bh6AuhWeWRQczTXPCuiJwhuR57QGHlxcIiFSbcAmfCFn3-PA',
    imageAlt: 'Kids Creative Art Workshop',
    featuredOnHome: false,
    showOnWorkshopsPage: true,
  },

  // 3 Upcoming Workshops on Home Page
  {
    slug: 'wheel-throwing-for-beginners',
    title: 'Wheel Throwing for Beginners',
    format: 'offline',
    locationBadge: 'Offline • Bengaluru',
    locationDetail: 'Offline — Bengaluru Studio',
    dateLabel: 'Sat, 18 Oct • 11:00 AM – 2:00 PM',
    price: 1800,
    seatsTotal: 10,
    seatsLeft: 5,
    perks: 'Clay & kiln firing included',
    description:
      'Get your hands muddy and throw your first stoneware bowl with clay artist Meera Rao.',
    instructor: 'Meera Rao',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCqxHZduB2RLtmw-gW6kVlOfAOIEz2br30c_6tK0puttxpT1dDaBO658hZdahUNAJn8IZIP_A30oOjjWFPt9PNYgf3-61kt8C2f7jjpJrwzOvNtvI3gXJIoABkiuhzVmgUSxglzsj03q6E_uPxwxj3CIDfFhvYHSASodRmgH5RVGq-tdr5lBJx5MGM1Zkg3IBPhxhwiZsC3jLNuYPq1upE35svesP1L9ErBFY4zpUA',
    imageAlt: 'Wheel Throwing for Beginners',
    featuredOnHome: true,
    showOnWorkshopsPage: false,
  },
  {
    slug: 'modern-brush-calligraphy',
    title: 'Modern Brush Calligraphy',
    format: 'online',
    locationBadge: 'Online • Live Zoom',
    locationDetail: 'Online Live Zoom',
    dateLabel: 'Sun, 19 Oct • 4:00 PM – 6:00 PM',
    price: 750,
    seatsTotal: 25,
    seatsLeft: 14,
    perks: 'Practice sheets included',
    description:
      'Learn fluid letterforms, bounce lettering, and composition from the comfort of home.',
    instructor: 'Riya Chatterjee',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBZBMMLOSjE-_clGE0mk3i3-CktCnh7sKkht7DHRcuD23wNTyWhz_4hD9ro0Ke_ZtBsRnZPbxTr1idpqDo03V-ijTM4WfuQIyEEglvV_ES3DTVheDCr614qJOlMaclbsGSab3bDgiKw8FUcH7H9S4MXDGSnRDgd83jnlpCKR8sAp480wYiCB-KFo_tZnNd2w_iiQ3H2AcLqN_lyhz0dOLovHfl1BxvPM2YuBhCGhlE',
    imageAlt: 'Modern Brush Calligraphy',
    featuredOnHome: true,
    showOnWorkshopsPage: false,
  },
  {
    slug: 'natural-indigo-dyeing',
    title: 'Natural Indigo Dyeing',
    format: 'offline',
    locationBadge: 'Offline • Mumbai',
    locationDetail: 'Offline — Mumbai Studio',
    dateLabel: 'Sat, 25 Oct • 10:30 AM – 1:30 PM',
    price: 1400,
    seatsTotal: 12,
    seatsLeft: 7,
    perks: 'Linen scarf included',
    description:
      'Explore traditional shibori folding and organic indigo vats to dye your own linen scarf.',
    instructor: 'Aarohi Verma',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCvoTS5d0jpXdU8W-OUu7iCaL8PPxuN47ttAZNF4D___JpzLJWBznkVrBNWBL1jzUE5EnNJwQViCBsyOdWTbh-peXu143dVXn60pBM6ucHqaxP398B0r5jni7hZ8Aolvn1Xq3-1-vt7nUPHqTKtAmn4wbl3n_vTUHBsanrGQ2Zp9kSF1sbnsb1Y30rYxhrdIpmydZyS1RA9vQ7CoAY5TmoG3VSCWmZZGbn2kg7LBMc',
    imageAlt: 'Natural Indigo Dyeing',
    featuredOnHome: true,
    showOnWorkshopsPage: false,
  },
];

async function seedDatabaseIfEmpty({ force = false } = {}) {
  const existingProducts = await Product.countDocuments();
  const existingKits = await CraftKit.countDocuments();
  const existingTutorials = await Tutorial.countDocuments();
  const existingWorkshops = await Workshop.countDocuments();

  if (force) {
    await Promise.all([
      Product.deleteMany({}),
      CraftKit.deleteMany({}),
      Tutorial.deleteMany({}),
      Workshop.deleteMany({}),
    ]);
  }

  if (force || existingProducts === 0) {
    await Product.insertMany(PRODUCTS_DATA);
    console.log(`[Seed] Inserted ${PRODUCTS_DATA.length} products`);
  }

  if (force || existingKits === 0) {
    await CraftKit.insertMany(CRAFT_KITS_DATA);
    console.log(`[Seed] Inserted ${CRAFT_KITS_DATA.length} craft kits`);
  }

  if (force || existingTutorials === 0) {
    await Tutorial.insertMany(TUTORIALS_DATA);
    console.log(`[Seed] Inserted ${TUTORIALS_DATA.length} DIY tutorials`);
  }

  if (force || existingWorkshops === 0) {
    await Workshop.insertMany(WORKSHOPS_DATA);
    console.log(`[Seed] Inserted ${WORKSHOPS_DATA.length} workshops`);
  }

  // Ensure demo studio maker account exists
  const demoEmail = 'ananya@craftopia.in';
  const existingDemo = await User.findOne({ email: demoEmail });
  if (!existingDemo) {
    const passwordHash = await bcrypt.hash('Craftopia@2026', 10);
    await User.create({
      name: 'Ananya Sharma',
      email: demoEmail,
      phone: '+91 98765 43210',
      passwordHash,
      role: 'customer',
    });
    console.log(`[Seed] Created demo account (${demoEmail})`);
  }
}

module.exports = {
  PRODUCTS_DATA,
  CRAFT_KITS_DATA,
  TUTORIALS_DATA,
  WORKSHOPS_DATA,
  seedDatabaseIfEmpty,
};
