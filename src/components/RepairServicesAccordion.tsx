import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, ChevronDown, Plus } from 'lucide-react';
import { MOTION_EASE } from '../animations/motionTokens';
import { createLineMaskReveal } from '../animations/textReveal';
import {
  getRepairWhatsAppMessage,
  getWhatsAppHref,
} from '../data/businessInfo';
import {
  REPAIR_SERVICE_GROUP,
  getPublishedRepairSubcategories,
  type RepairServiceItem,
} from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';

interface RepairServicesAccordionProps {
  reducedMotion: boolean;
  onInquireService: (serviceTitle: string) => void;
  /** False while the parent keeps this panel hidden for the default services view. */
  active?: boolean;
  id?: string;
}

interface AccordionPanelProps {
  id: string;
  labelledBy: string;
  open: boolean;
  children: React.ReactNode;
  className?: string;
}

const AccordionPanel: React.FC<AccordionPanelProps> = ({
  id,
  labelledBy,
  open,
  children,
  className = '',
}) => (
  <div
    id={id}
    role="region"
    aria-labelledby={labelledBy}
    aria-hidden={!open}
    inert={!open ? true : undefined}
    data-repair-panel=""
    data-open={open ? 'true' : 'false'}
    className={`kc-repair-panel ${className}`}
  >
    <div className="min-h-0 overflow-hidden">{children}</div>
  </div>
);

const renderMaskedWords = (text: string) => {
  const words = text.split(/\s+/).filter(Boolean);
  return words.map((word, index) => (
    <React.Fragment key={`${word}-${index}`}>
      <span className="kc-repair-word-mask">
        <span data-repair-word className="inline-block">
          {word}
        </span>
      </span>
      {index < words.length - 1 ? ' ' : null}
    </React.Fragment>
  ));
};

interface RepairGroupIntroProps {
  active: boolean;
  reducedMotion: boolean;
  headingId: string;
}

const RepairGroupIntro: React.FC<RepairGroupIntroProps> = ({
  active,
  reducedMotion,
  headingId,
}) => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const paragraphs = (REPAIR_SERVICE_GROUP.detailedDescription ?? '').split('\n\n');

  useEffect(() => {
    if (!active || reducedMotion || !headingRef.current) return;

    const words = Array.from(
      headingRef.current.querySelectorAll<HTMLElement>('[data-repair-word]'),
    );
    const headingTween =
      words.length > 0
        ? gsap.fromTo(
            words,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.66,
              stagger: 0.035,
              ease: MOTION_EASE.primary,
              clearProps: 'transform,opacity',
            },
          )
        : null;
    const cleanupDescription = descriptionRef.current
      ? createLineMaskReveal(descriptionRef.current, {
          trigger: null,
          immediate: true,
          duration: 0.5,
          stagger: 0.04,
          ease: MOTION_EASE.primary,
        })
      : undefined;

    return () => {
      headingTween?.kill();
      if (words.length > 0) gsap.set(words, { clearProps: 'transform,opacity' });
      cleanupDescription?.();
    };
  }, [active, reducedMotion]);

  return (
    <div>
      <h3
        ref={headingRef}
        id={headingId}
        className="kc-font-display max-w-[760px] text-[clamp(1.45rem,3vw,2.15rem)] font-bold leading-[1.14] tracking-[-0.02em] text-[#F4F1EB]"
      >
        {renderMaskedWords(REPAIR_SERVICE_GROUP.title)}
      </h3>
      <div className="mt-4 max-w-[760px] space-y-3">
        {paragraphs.map((paragraph, index) => (
          <p
            key={paragraph}
            ref={index === 0 ? descriptionRef : undefined}
            className="text-[14px] leading-[1.72] text-[#A5A7AD] sm:text-[14.5px]"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
};

interface RepairItemDetailsProps {
  item: RepairServiceItem;
  subcategoryTitle: string;
  active: boolean;
  reducedMotion: boolean;
  onInquireService: (serviceTitle: string) => void;
}

const RepairItemDetails: React.FC<RepairItemDetailsProps> = ({
  item,
  subcategoryTitle,
  active,
  reducedMotion,
  onInquireService,
}) => {
  const descriptionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!active || reducedMotion || !descriptionRef.current) return;
    return createLineMaskReveal(descriptionRef.current, {
      trigger: null,
      immediate: true,
      duration: 0.5,
      stagger: 0.04,
      ease: MOTION_EASE.primary,
    });
  }, [active, item.id, reducedMotion]);

  const whatsappHref = getWhatsAppHref(
    getRepairWhatsAppMessage(subcategoryTitle, item.title),
  );

  return (
    <div className="px-4 pb-5 pt-1 sm:px-5">
      <p
        ref={descriptionRef}
        className="max-w-[720px] text-[13.5px] leading-[1.7] text-[#A5A7AD]"
      >
        {item.summary}
      </p>
      {item.requiresEngineerAssessment && (
        <p className="mt-3 max-w-[720px] text-[12.5px] leading-relaxed text-[#C9A66B]">
          Qualified engineering assessment and approved specifications are required where
          applicable.
        </p>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/[0.08] pt-4">
        <a
          href="#contact"
          onClick={(event) => {
            event.preventDefault();
            onInquireService(item.title);
          }}
          className="kc-link-underline inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] font-semibold text-[#E4C58F] transition-colors hover:text-[#F4F1EB] focus-visible:outline-none"
        >
          <span>Request Inquiry</span>
          <ArrowUpRight className="kc-btn-arrow h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp inquiry for ${item.title}`}
          className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#B0B3BA] transition-colors hover:text-[#F4F1EB] focus-visible:outline-none"
        >
          <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
};

export const RepairServicesAccordion: React.FC<RepairServicesAccordionProps> = ({
  reducedMotion,
  onInquireService,
  active = true,
  id,
}) => {
  const generatedId = useId().replace(/:/g, '');
  const panelId = id ?? `${generatedId}-repair-panel`;
  const groupPanelId = `${panelId}-group`;
  const groupHeadingId = `${panelId}-heading`;
  const rootRef = useRef<HTMLDivElement>(null);
  const subcategories = useMemo(() => getPublishedRepairSubcategories(), []);
  const [groupOpen, setGroupOpen] = useState(true);
  const [openSubcategoryId, setOpenSubcategoryId] = useState<string | null>(
    () => subcategories[0]?.id ?? null,
  );
  const [openItemId, setOpenItemId] = useState<string | null>(null);

  useEffect(() => {
    if (
      !active ||
      reducedMotion ||
      !groupOpen ||
      !openSubcategoryId ||
      !rootRef.current
    ) {
      return;
    }

    const panel = rootRef.current.querySelector<HTMLElement>(
      `[data-repair-subcategory="${openSubcategoryId}"] [data-repair-panel][data-open="true"]`,
    );
    const items = panel
      ? Array.from(panel.querySelectorAll<HTMLElement>('[data-repair-item-trigger]'))
      : [];
    if (items.length === 0) return;

    const tween = gsap.fromTo(
      items,
      { opacity: 0, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.035,
        ease: MOTION_EASE.primary,
        clearProps: 'transform,opacity',
      },
    );
    return () => {
      tween.kill();
      gsap.set(items, { clearProps: 'transform,opacity' });
    };
  }, [active, groupOpen, openSubcategoryId, reducedMotion, subcategories]);

  if (subcategories.length === 0) return null;

  const shortTitle = REPAIR_SERVICE_GROUP.shortTitle ?? REPAIR_SERVICE_GROUP.title;
  const groupWhatsAppHref = getWhatsAppHref(getRepairWhatsAppMessage(shortTitle));

  return (
    <div
      ref={rootRef}
      id={panelId}
      role="tabpanel"
      aria-label={`${shortTitle} services`}
      className="kc-repair-root mx-auto max-w-[1180px] px-4 pb-20 pt-8 sm:px-6 md:pb-24 lg:px-10 lg:pb-28"
    >
      <div className="overflow-hidden rounded-[6px] border border-[#C9A66B]/35 bg-[#15171C] shadow-[0_20px_50px_-30px_rgba(0,0,0,0.85)]">
        <button
          type="button"
          aria-expanded={groupOpen}
          aria-controls={groupPanelId}
          aria-label={`${groupOpen ? 'Collapse' : 'Expand'} ${shortTitle}`}
          onClick={() => setGroupOpen((open) => !open)}
          className="flex w-full cursor-pointer items-center gap-4 p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E4C58F] sm:p-6"
        >
          <span className="kc-font-display inline-flex shrink-0 items-center rounded-[3px] border border-[#C9A66B]/45 px-2.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#E4C58F]">
            {REPAIR_SERVICE_GROUP.number}
          </span>
          <span className="min-w-0 flex-1">
            <span className="kc-font-display block text-[18px] font-bold leading-[1.25] text-[#F4F1EB] sm:text-[21px]">
              {shortTitle}
            </span>
            <span className="mt-1 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#C9A66B]">
              {REPAIR_SERVICE_GROUP.tagline}
            </span>
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`h-5 w-5 shrink-0 text-[#C9A66B] transition-transform duration-300 ${groupOpen ? 'rotate-180' : 'rotate-0'}`}
          />
        </button>

        <AccordionPanel
          id={groupPanelId}
          labelledBy={groupHeadingId}
          open={groupOpen}
          className="border-t border-white/[0.08]"
        >
          <div className="p-5 sm:p-6 lg:p-8">
            <RepairGroupIntro
              active={active && groupOpen}
              reducedMotion={reducedMotion}
              headingId={groupHeadingId}
            />

            <div className="mt-8 space-y-3">
              {subcategories.map((subcategory, subcategoryIndex) => {
                const subcategoryOpen = openSubcategoryId === subcategory.id;
                const subcategoryButtonId = `${panelId}-subcategory-${subcategory.id}`;
                const subcategoryPanelId = `${panelId}-subcategory-panel-${subcategory.id}`;
                return (
                  <section
                    key={subcategory.id}
                    data-repair-subcategory={subcategory.id}
                    className="overflow-hidden rounded-[4px] border border-white/[0.09] bg-[#111317]"
                  >
                    <div className="flex items-start gap-3 p-4 sm:items-center sm:p-5">
                      <span className="kc-font-display mt-0.5 shrink-0 text-[11px] font-semibold tracking-[0.16em] text-[#C9A66B] sm:mt-0">
                        {String(subcategoryIndex + 1).padStart(2, '0')}
                      </span>
                      <h4 className="min-w-0 flex-1">
                        <button
                          id={subcategoryButtonId}
                          type="button"
                          aria-expanded={subcategoryOpen}
                          aria-controls={subcategoryPanelId}
                          onClick={() => {
                            setOpenSubcategoryId((current) =>
                              current === subcategory.id ? null : subcategory.id,
                            );
                            setOpenItemId(null);
                          }}
                          className="flex w-full cursor-pointer items-center justify-between gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C58F]"
                        >
                          <span className="min-w-0">
                            <span className="kc-font-display block text-[15px] font-semibold leading-snug text-[#F4F1EB] sm:text-[16px]">
                              {subcategory.title}
                            </span>
                            <span className="mt-1 block text-[10.5px] uppercase tracking-[0.14em] text-[#A5A7AD]">
                              {subcategory.items.length} confirmed {subcategory.items.length === 1 ? 'service' : 'services'}
                            </span>
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-4 w-4 shrink-0 text-[#C9A66B] transition-transform duration-300 ${subcategoryOpen ? 'rotate-180' : 'rotate-0'}`}
                          />
                        </button>
                      </h4>
                    </div>

                    <AccordionPanel
                      id={subcategoryPanelId}
                      labelledBy={subcategoryButtonId}
                      open={subcategoryOpen}
                      className="border-t border-white/[0.08]"
                    >
                      <div className="px-4 py-2 sm:px-5">
                        {subcategory.items.map((item) => {
                          const itemOpen = openItemId === item.id;
                          const itemButtonId = `${panelId}-item-${item.id}`;
                          const itemPanelId = `${panelId}-item-panel-${item.id}`;
                          return (
                            <div
                              key={item.id}
                              className="border-t border-white/[0.07] first:border-t-0"
                            >
                              <h5>
                                <button
                                  id={itemButtonId}
                                  type="button"
                                  data-repair-item-trigger=""
                                  aria-expanded={itemOpen}
                                  aria-controls={itemPanelId}
                                  onClick={() =>
                                    setOpenItemId((current) =>
                                      current === item.id ? null : item.id,
                                    )
                                  }
                                  className="flex w-full cursor-pointer items-center justify-between gap-3 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C58F]"
                                >
                                  <span className="min-w-0 break-words text-[13.5px] font-medium leading-snug text-[#E4C58F]">
                                    {item.title}
                                  </span>
                                  <Plus
                                    aria-hidden="true"
                                    className={`h-4 w-4 shrink-0 text-[#C9A66B] transition-transform duration-300 ${itemOpen ? 'rotate-45' : 'rotate-0'}`}
                                  />
                                </button>
                              </h5>
                              <AccordionPanel
                                id={itemPanelId}
                                labelledBy={itemButtonId}
                                open={itemOpen}
                              >
                                <RepairItemDetails
                                  item={item}
                                  subcategoryTitle={subcategory.title}
                                  active={active && groupOpen && subcategoryOpen && itemOpen}
                                  reducedMotion={reducedMotion}
                                  onInquireService={onInquireService}
                                />
                              </AccordionPanel>
                            </div>
                          );
                        })}
                      </div>
                    </AccordionPanel>
                  </section>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.09] pt-6 sm:flex-row sm:items-center">
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  onInquireService(shortTitle);
                }}
                className="kc-btn-primary inline-flex items-center justify-center gap-2 rounded-[2px] px-5 py-3 text-[13.5px] font-semibold"
              >
                <span>Discuss Your Repair Project</span>
                <ArrowUpRight className="kc-btn-arrow h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={groupWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="kc-btn-outline inline-flex items-center justify-center gap-2 rounded-[2px] px-5 py-3 text-[13px] font-medium"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
            <p className="mt-5 text-[12px] leading-relaxed text-[#A5A7AD]/75">
              Text-focused repair guidance. No repair project photograph or before/after
              comparison is implied.
            </p>
          </div>
        </AccordionPanel>
      </div>
    </div>
  );
};
