import { Link } from 'react-router-dom';

export default function AboutUsPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero / Story Section */}
      <section className="relative w-full overflow-hidden bg-surface-container-low py-space-xl lg:py-20">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-6 space-y-space-lg relative z-10">
              <div className="inline-flex items-center gap-space-sm px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed">
                <span className="material-symbols-outlined material-symbols-filled text-[16px]">
                  auto_awesome
                </span>
                <span className="font-label-md text-label-md uppercase tracking-wider">
                  01 / Our Story
                </span>
              </div>
              <h1 className="font-display-lg text-display-lg text-on-surface">
                Our Story – The Heart of Craftopia
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                Craftopia is a creative platform built for people who love art, handmade products and imagination. Our mission is to encourage creativity by bringing together handmade shopping, DIY learning and craft communities in one place. We believe every handmade creation tells a story. Whether you are a beginner learning your first DIY project or an artist selling your creations, Craftopia gives you a space to explore, create and grow.
              </p>
              <div className="flex flex-wrap items-center gap-space-md pt-space-sm">
                <Link
                  className="inline-flex items-center gap-space-sm px-6 py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg shadow-sm hover:bg-primary-container hover:text-on-primary-container transition-all duration-200 hover:-translate-y-0.5"
                  to="/craft-shop"
                >
                  <span>Explore Handmade</span>
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  className="inline-flex items-center gap-space-sm px-6 py-3 rounded-lg bg-secondary-container text-on-secondary-container font-label-lg text-label-lg hover:bg-secondary-fixed transition-all duration-200"
                  to="/workshops"
                >
                  <span>Join a Workshop</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative rounded-xl overflow-hidden shadow-xl aspect-[4/3] bg-surface-container">
                <img
                  alt="Sunlit artisanal craft studio with warm morning light streaming across a wooden workbench"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2sxNOSEZXPBg-2L-RxywGLRuNLDibYlAb1presBA0tWeImP9XzZZ4hnEk69eEBWCaaV7ruy17ERlwLfitpBc0keega3C5203PdOiq8N9Jg4dvUBth39PBI2SLO0Zs1THyMpDJAOG3GyIGHFuO4fR0LVZ3ejkm7kh-sCYakaqYYBNzt7MNHYCENzDxxPgN67ryNy4o5LI847tWGWHMznLo3NIAAx8lf5OoYR_UIEw"
                />
              </div>
              <div className="hidden sm:flex items-center gap-space-md bg-surface-container-lowest p-space-md rounded-xl shadow-md -mt-12 -ml-6 relative z-20 max-w-xs">
                <div className="w-12 h-12 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined material-symbols-filled">
                    palette
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-title-md text-title-md text-on-surface truncate">
                    12,400+ Makers
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Creating &amp; sharing daily
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Our Vision */}
      <section className="w-full py-space-xl lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
            <div className="space-y-space-xs">
              <span className="font-label-md text-label-md text-primary uppercase tracking-widest">
                02 / Purpose &amp; Direction
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Guided by Craft &amp; Imagination
              </h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              Every stitch, glaze, and brushstroke connects us to a slower, more intentional way of making.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <div className="bg-surface-container rounded-xl p-space-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-space-lg">
              <div className="space-y-space-md">
                <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined material-symbols-filled">
                    volunteer_activism
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  Our Mission
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  To empower makers of every skill level by uniting curated handmade goods, accessible step-by-step DIY education, and a supportive creative community under one sunlit digital roof.
                </p>
              </div>
              <Link
                to="/diy-tutorials"
                className="flex items-center gap-space-sm text-primary font-label-lg text-label-lg"
              >
                <span>Cultivating everyday creativity</span>
                <span className="material-symbols-outlined text-[18px]">east</span>
              </Link>
            </div>

            <div className="bg-secondary-container rounded-xl p-space-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-space-lg">
              <div className="space-y-space-md">
                <div className="w-12 h-12 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined material-symbols-filled">
                    visibility
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-secondary-container">
                  Our Vision
                </h3>
                <p className="font-body-md text-body-md text-on-secondary-container/90 leading-relaxed">
                  A world where handmade artistry thrives alongside modern life—where independent artists build sustainable livelihoods and every home holds the warmth of something crafted by hand.
                </p>
              </div>
              <Link
                to="/workshops"
                className="flex items-center gap-space-sm text-on-secondary-container font-label-lg text-label-lg"
              >
                <span>Building a global maker sanctuary</span>
                <span className="material-symbols-outlined text-[18px]">east</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Craftopia? */}
      <section className="w-full py-space-xl lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="text-center max-w-2xl mx-auto space-y-space-sm mb-space-xl">
            <span className="font-label-md text-label-md text-primary uppercase tracking-widest">
              03 / The Craftopia Difference
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Why Choose Craftopia?
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Thoughtfully designed for curious beginners, seasoned artisans, and lovers of authentic handmade objects.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col gap-space-md">
              <div className="w-12 h-12 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined material-symbols-filled">
                  verified
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Curated Handmade Quality
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Every piece in our shop is crafted in small batches by independent artisans using sustainable, tactile materials.
              </p>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col gap-space-md">
              <div className="w-12 h-12 rounded-lg bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined material-symbols-filled">
                  menu_book
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Step-by-Step DIY Learning
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Clear, unhurried video and photo tutorials designed to guide you from your very first stitch or pinch pot to mastery.
              </p>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col gap-space-md">
              <div className="w-12 h-12 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined material-symbols-filled">
                  inventory_2
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                All-in-One Craft Kits
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Everything you need—pre-measured fibers, custom tools, and printed guides—delivered straight to your doorstep.
              </p>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col gap-space-md">
              <div className="w-12 h-12 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined material-symbols-filled">
                  groups
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Vibrant Creative Community
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Connect with fellow makers, share works-in-progress, and join live sunlit studio workshops every week.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Creativity & Community Gallery */}
      <section className="w-full py-space-xl lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
            <div className="space-y-space-xs">
              <span className="font-label-md text-label-md text-primary uppercase tracking-widest">
                04 / Studio &amp; Community
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Creativity &amp; Community
              </h2>
            </div>
            <Link
              className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors"
              to="/diy-tutorials"
            >
              <span>Explore DIY Tutorials</span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            <div className="md:col-span-7 relative rounded-xl overflow-hidden shadow-md group h-80 md:h-96 bg-surface-container">
              <img
                alt="Hand-Built Ceramics & Tea"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqxHZduB2RLtmw-gW6kVlOfAOIEz2br30c_6tK0puttxpT1dDaBO658hZdahUNAJn8IZIP_A30oOjjWFPt9PNYgf3-61kt8C2f7jjpJrwzOvNtvI3gXJIoABkiuhzVmgUSxglzsj03q6E_uPxwxj3CIDfFhvYHSASodRmgH5RVGq-tdr5lBJx5MGM1Zkg3IBPhxhwiZsC3jLNuYPq1upE35svesP1L9ErBFY4zpUA"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/70 via-transparent to-transparent flex flex-col justify-end p-space-lg">
                <span className="inline-block w-fit px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm mb-space-xs">
                  Weekend Workshop
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-primary">
                  Hand-Built Ceramics &amp; Tea
                </h3>
              </div>
            </div>

            <div className="md:col-span-5 relative rounded-xl overflow-hidden shadow-md group h-80 md:h-96 bg-surface-container">
              <img
                alt="Botanical Linen Embroidery"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvoTS5d0jpXdU8W-OUu7iCaL8PPxuN47ttAZNF4D___JpzLJWBznkVrBNWBL1jzUE5EnNJwQViCBsyOdWTbh-peXu143dVXn60pBM6ucHqaxP398B0r5jni7hZ8Aolvn1Xq3-1-vt7nUPHqTKtAmn4wbl3n_vTUHBsanrGQ2Zp9kSF1sbnsb1Y30rYxhrdIpmydZyS1RA9vQ7CoAY5TmoG3VSCWmZZGbn2kg7LBMc"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/70 via-transparent to-transparent flex flex-col justify-end p-space-lg">
                <span className="inline-block w-fit px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm mb-space-xs">
                  DIY Kit
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-primary">
                  Botanical Linen Embroidery
                </h3>
              </div>
            </div>

            <div className="md:col-span-4 relative rounded-xl overflow-hidden shadow-sm group h-64 bg-surface-container">
              <img
                alt="Sunlit home craft studio"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYVILxDpqwzO5BAIdqLmmLM1BQeRgeNzhtZ1AHzo5656_Oo5MaSPnRKV00L5LuOobBDmzH2c4W41IpyYhGjNw9OB9iZT3v38RsAvKyyGsmhNDLWj0-PfWXBSEQGYtP4sYjHBApW-n_HddLAutcVUC8q7X9_GyMnlI_XfhJNITf89sPTsTQWT8inn3odhLihZmkGjep9YDwWbMLJiPFiAfsLkfkH3jI_iHVjNZbZVw"
              />
            </div>

            <div className="md:col-span-4 relative rounded-xl overflow-hidden shadow-sm group h-64 bg-surface-container">
              <img
                alt="Artisan macrame wall hanging"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIzaBzOP1dYEgy9Cb5h9S2vuYzYJMNcNUh5GSXwuvMFDCHJjq6_8Vnijlrz6Twi9YkYBPIXAMzq1bRvs8crwm4gBb4AV6wpiNAC5-EZUQAef-YXQm-kWcbJuyFBPjFUdgOjwpGgvb7FqkDMQZgKxzaNuZbzps2vskpDH5Vs2YDekir9I5FFGZRPq8l_VotaLUyv2N8eqZqvTMS2Y8KvLaGt0ry3pVlJZCXqBmDWIU"
              />
            </div>

            <div className="md:col-span-4 bg-surface-container-high rounded-xl p-space-lg flex flex-col justify-between h-64 shadow-sm">
              <div className="space-y-space-sm">
                <span className="material-symbols-outlined material-symbols-filled text-primary text-[28px]">
                  spark
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Ready to start your next project?
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Browse our curated craft kits or reserve a seat at our next live studio session.
                </p>
              </div>
              <Link
                className="inline-flex items-center justify-center gap-space-sm px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors w-full"
                to="/craft-kits"
              >
                <span>Browse Craft Kits</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
