import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { useStore } from '../context/StoreContext';

const LEVEL_META = [
  {
    level: 'beginner',
    sectionNumber: '01 / Foundation',
    heading: 'Beginner Level',
    subtitle: 'Gentle introductions with everyday tools and minimal prep.',
    accentClass: 'text-secondary',
    badgeClass: 'bg-secondary-container text-on-secondary-container',
    label: 'Beginner',
  },
  {
    level: 'intermediate',
    sectionNumber: '02 / Craftsmanship',
    heading: 'Intermediate Level',
    subtitle: 'Build tactile skills with multi-step assembly and finishing.',
    accentClass: 'text-primary',
    badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    label: 'Intermediate',
  },
  {
    level: 'advanced',
    sectionNumber: '03 / Mastery',
    heading: 'Advanced Level',
    subtitle: 'Deep-dive studio projects for experienced makers.',
    accentClass: 'text-tertiary',
    badgeClass: 'bg-primary-fixed text-on-primary-fixed',
    label: 'Advanced',
  },
];

export default function DiyTutorialsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { toggleWishlist, isInWishlist, showToast } = useStore();
  const previewRef = useRef(null);

  const [tutorials, setTutorials] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTutorial, setSelectedTutorial] = useState(null);
  const [checkedMaterials, setCheckedMaterials] = useState({});
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    let active = true;
    const loadTutorials = async () => {
      try {
        const res = await api.getTutorials();
        if (!active) return;
        const list = res.tutorials || [];
        setTutorials(list);

        const requestedSlug = searchParams.get('tutorial');
        const matched =
          (requestedSlug && list.find((t) => t.slug === requestedSlug)) ||
          list.find((t) => t.isDefaultPreview) ||
          list[0] ||
          null;
        setSelectedTutorial(matched);
      } catch (err) {
        console.error('Failed to load tutorials:', err);
      }
    };
    loadTutorials();
    return () => {
      active = false;
    };
  }, [searchParams]);

  const groupedSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEVEL_META.map((meta) => {
      if (activeFilter !== 'all' && activeFilter !== meta.level) {
        return { ...meta, items: [] };
      }
      const items = tutorials.filter(
        (t) =>
          t.level === meta.level &&
          (!q ||
            t.title.toLowerCase().includes(q) ||
            t.previewTitle.toLowerCase().includes(q))
      );
      return { ...meta, items };
    }).filter((sec) => sec.items.length > 0);
  }, [tutorials, activeFilter, searchQuery]);

  const handleSelectTutorial = (tut) => {
    setSelectedTutorial(tut);
    setCheckedMaterials({});
    setVideoPlaying(false);
    setSearchParams({ tutorial: tut.slug }, { replace: true });
    if (previewRef.current) {
      previewRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownloadGuide = () => {
    if (!selectedTutorial) return;
    window.open(api.getTutorialDownloadUrl(selectedTutorial.slug), '_blank');
    showToast(`Downloading ${selectedTutorial.previewTitle} guide`);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Header & Filter Bar */}
      <section className="w-full max-w-7xl mx-auto px-margin pt-space-xl pb-space-lg">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter">
          <div className="space-y-space-sm max-w-2xl">
            <p className="font-label-md text-label-md uppercase tracking-widest text-primary">
              Studio Library • 12 Curated Guides
            </p>
            <h1 className="font-display-lg text-display-lg text-on-surface">
              DIY Tutorials — Learn &amp; Create at Your Own Pace
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Step-by-step visual guides crafted in our sunlit studio. Filter by skill level or search for your next weekend project.
            </p>
          </div>
          <div className="w-full lg:w-80 shrink-0">
            <div className="relative flex items-center bg-surface-container-lowest rounded-lg shadow-sm px-space-md py-space-sm">
              <span className="material-symbols-outlined text-on-surface-variant mr-space-sm">
                search
              </span>
              <input
                className="w-full bg-transparent font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none"
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tutorials..."
                type="text"
                value={searchQuery}
              />
            </div>
          </div>
        </div>

        <div
          aria-label="Tutorial difficulty levels"
          className="flex flex-wrap items-center gap-space-sm mt-space-lg"
          role="tablist"
        >
          {[
            { key: 'all', label: 'All Levels' },
            { key: 'beginner', label: 'Beginner' },
            { key: 'intermediate', label: 'Intermediate' },
            { key: 'advanced', label: 'Advanced' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={
                activeFilter === tab.key
                  ? 'px-space-md py-space-sm rounded-full font-label-lg text-label-lg bg-primary text-on-primary shadow-sm transition-all'
                  : 'px-space-md py-space-sm rounded-full font-label-lg text-label-lg bg-surface-container text-on-surface-variant hover:bg-surface-container-high transition-all'
              }
              type="button"
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Catalog by Level */}
      <section className="w-full max-w-7xl mx-auto px-margin space-y-space-xl pb-space-xl">
        {groupedSections.length === 0 ? (
          <div className="py-space-xl text-center bg-surface-container-low rounded-xl space-y-space-sm">
            <p className="font-headline-sm text-headline-sm text-on-surface">
              No tutorials found
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Try clearing your search or switching skill levels.
            </p>
          </div>
        ) : (
          groupedSections.map((section) => (
            <div key={section.level} className="space-y-space-lg">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-sm">
                <div>
                  <span
                    className={`font-label-md text-label-md uppercase tracking-widest ${section.accentClass}`}
                  >
                    {section.sectionNumber}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">
                    {section.heading}
                  </h2>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {section.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
                {section.items.map((tut) => {
                  const isFav = isInWishlist('tutorial', tut._id || tut.slug);
                  return (
                    <article
                      key={tut._id}
                      className="bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 overflow-hidden flex flex-col"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container">
                        <img
                          alt={tut.imageAlt || tut.title}
                          className="w-full h-full object-cover"
                          src={tut.image}
                        />
                        <span
                          className={`absolute top-3 left-3 px-3 py-1 rounded-full font-label-sm text-label-sm ${section.badgeClass}`}
                        >
                          {section.label}
                        </span>
                        <button
                          aria-label="Save to Favourites"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist({
                              itemType: 'tutorial',
                              itemId: tut._id || tut.slug,
                            });
                          }}
                          className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-surface/90 backdrop-blur-sm flex items-center justify-center hover:text-primary transition-colors shadow-sm ${
                            isFav ? 'text-primary' : 'text-on-surface-variant'
                          }`}
                          type="button"
                        >
                          <span
                            className={`material-symbols-outlined text-[20px] ${
                              isFav ? 'material-symbols-filled' : ''
                            }`}
                          >
                            favorite
                          </span>
                        </button>
                      </div>

                      <div className="p-space-md flex flex-col flex-1 justify-between gap-space-md">
                        <div className="space-y-space-xs">
                          <h3 className="font-headline-sm text-headline-sm text-on-surface">
                            {tut.title}
                          </h3>
                          <div className="flex items-center gap-space-md font-body-sm text-body-sm text-on-surface-variant">
                            <span className="inline-flex items-center gap-1">
                              <span className="material-symbols-outlined text-[16px]">
                                schedule
                              </span>
                              {tut.duration}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <span className="material-symbols-outlined text-[16px]">
                                inventory_2
                              </span>
                              {tut.materialsCount} materials
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleSelectTutorial(tut)}
                          className="w-full py-space-sm px-space-md rounded-lg bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-primary hover:text-on-primary transition-colors"
                          type="button"
                        >
                          View Tutorial
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </section>

      {/* Featured Tutorial Detail Preview */}
      {selectedTutorial && (
        <section
          ref={previewRef}
          className="w-full bg-surface-container-low py-space-xl"
          id="featured-tutorial-preview"
        >
          <div className="max-w-7xl mx-auto px-margin space-y-space-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter">
              <div className="space-y-space-xs">
                <span className="font-label-md text-label-md uppercase tracking-widest text-primary">
                  Featured Tutorial Detail Preview
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  {selectedTutorial.previewTitle || selectedTutorial.title}
                </h2>
              </div>
              <button
                onClick={handleDownloadGuide}
                className="inline-flex items-center gap-space-sm px-space-lg py-space-sm rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors shadow-sm self-start md:self-auto"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">
                  picture_as_pdf
                </span>
                Downloadable PDF Instructions
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
              <div className="lg:col-span-7 space-y-space-lg">
                <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Project Introduction
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {selectedTutorial.introduction}
                  </p>
                </div>

                <div
                  onClick={() => setVideoPlaying((prev) => !prev)}
                  className="relative aspect-video w-full rounded-xl overflow-hidden bg-inverse-surface shadow-md group cursor-pointer"
                >
                  <img
                    alt={`${selectedTutorial.previewTitle} video demonstration`}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                    src={selectedTutorial.videoPreviewImage}
                  />
                  <div className="absolute inset-0 bg-on-surface/20 flex flex-col items-center justify-center gap-space-sm">
                    <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined material-symbols-filled text-[32px]">
                        {videoPlaying ? 'pause' : 'play_arrow'}
                      </span>
                    </div>
                    <span className="px-space-md py-space-xs rounded-full bg-surface/90 text-on-surface font-label-md text-label-md">
                      {videoPlaying
                        ? `Playing Studio Walkthrough • ${selectedTutorial.videoDuration}`
                        : `Video Demonstration • ${selectedTutorial.videoDuration}`}
                    </span>
                  </div>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-md">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Final Project
                  </h3>
                  <div className="aspect-[16/9] w-full rounded-lg overflow-hidden bg-surface-container">
                    <img
                      alt={`${selectedTutorial.previewTitle} final result`}
                      className="w-full h-full object-cover"
                      src={selectedTutorial.finalProjectImage}
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-space-lg">
                <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-md">
                  <div className="flex items-center justify-between">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Required Materials
                    </h3>
                    <span className="font-label-sm text-label-sm text-secondary bg-secondary-container px-space-sm py-space-xs rounded-full">
                      {selectedTutorial.materialsCount} Items
                    </span>
                  </div>
                  <ul className="space-y-space-sm">
                    {selectedTutorial.requiredMaterials.map((mat, idx) => {
                      const matId = `mat-${selectedTutorial.slug}-${idx}`;
                      return (
                        <li key={matId} className="flex items-center gap-space-sm">
                          <input
                            checked={Boolean(checkedMaterials[matId])}
                            className="w-4 h-4 accent-primary rounded cursor-pointer"
                            id={matId}
                            onChange={() =>
                              setCheckedMaterials((prev) => ({
                                ...prev,
                                [matId]: !prev[matId],
                              }))
                            }
                            type="checkbox"
                          />
                          <label
                            className={`font-body-sm text-body-sm cursor-pointer ${
                              checkedMaterials[matId]
                                ? 'line-through text-on-surface-variant'
                                : 'text-on-surface'
                            }`}
                            htmlFor={matId}
                          >
                            {mat}
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-md">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Step-by-Step Instructions
                  </h3>
                  <ol className="space-y-space-md">
                    {selectedTutorial.steps.map((step) => (
                      <li key={step.stepNumber} className="flex gap-space-md">
                        <span className="w-7 h-7 rounded-full bg-primary-fixed text-on-primary-fixed font-label-lg text-label-lg flex items-center justify-center shrink-0">
                          {step.stepNumber}
                        </span>
                        <div className="space-y-space-xs">
                          <h4 className="font-title-md text-title-md text-on-surface">
                            {step.title}
                          </h4>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
