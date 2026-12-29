import type { LucideIcon } from 'lucide-react';
import {
  BrickWall,
  Building2,
  Calculator,
  CalendarClock,
  ClipboardCheck,
  Compass,
  Droplets,
  Eye,
  FileCheck2,
  Grid2x2,
  Hammer,
  HardHat,
  Home,
  KeyRound,
  Layers,
  PackageCheck,
  PaintBucket,
  Paintbrush,
  Ruler,
  ShieldCheck,
  Shovel,
  Sparkles,
  Store,
  UserCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { assetUrl } from '../lib/assetUrl';

export type ServiceCategory =
  | 'all'
  | 'structure'
  | 'finishing'
  | 'planning'
  | 'management';

export type ServiceImageSource = 'owner-archive' | 'ai-generated';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  summary: string;
  icon: LucideIcon;
  /** Optimized 960x540 WebP card image resolved via Vite base path. */
  image: string;
  /** Higher-resolution WebP shown uncropped in the fullscreen lightbox. */
  lightboxImage: string;
  /** Descriptive alt text reflecting visible content honestly. */
  imageAlt: string;
  /** Documents whether image is an authentic owner photo or illustrative visual. */
  imageSource: ServiceImageSource;
  /** True when the image illustrates scope rather than a completed Khan Constructions project. */
  isIllustrative: boolean;
}

export const SERVICE_CATEGORIES: readonly {
  id: ServiceCategory;
  label: string;
  count: number;
}[] = [
  { id: 'all', label: 'All Services', count: 26 },
  { id: 'structure', label: 'Structural & Building', count: 7 },
  { id: 'finishing', label: 'Finishing & Interiors', count: 7 },
  { id: 'planning', label: 'Planning & Estimation', count: 5 },
  { id: 'management', label: 'Site & Quality Control', count: 7 },
];

export const SERVICE_CATEGORY_LABELS: Record<
  Exclude<ServiceCategory, 'all'>,
  string
> = {
  structure: 'Structural & Building',
  finishing: 'Finishing & Interiors',
  planning: 'Planning & Estimation',
  management: 'Site & Quality Control',
};

/**
 * Owner-provided capabilities for Khan Constructions organized into 4 scannable disciplines.
 * Zero invented pricing, warranties, or certifications.
 * Asset provenance is documented in docs/SERVICES_ASSET_MANIFEST.md.
 */
export const SERVICES: readonly ServiceItem[] = [
  // Structural & Building Works (7)
  {
    id: 'complete-residential-construction',
    number: '01',
    title: 'Complete Residential Construction',
    category: 'structure',
    summary:
      'Execution of individual homes, duplexes, and multi-storey residential buildings built for long-term durability.',
    icon: Home,
    image: assetUrl('images/services/01-residential-construction.webp'),
    lightboxImage: assetUrl('images/services/hd/01-residential-construction.webp'),
    imageAlt:
      'Illustrative architectural photograph of a contemporary multi-storey residential home exterior in warm evening light',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'commercial-construction',
    number: '02',
    title: 'Commercial Construction',
    category: 'structure',
    summary:
      'Shops, offices, and commercial building structures delivered with disciplined scheduling and structural accuracy.',
    icon: Store,
    image: assetUrl('images/services/02-commercial-construction.webp'),
    lightboxImage: assetUrl('images/services/hd/02-commercial-construction.webp'),
    imageAlt:
      'Illustrative architectural photograph of a modern mid-rise commercial building with glass and concrete framing',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'turnkey-lock-and-key-construction',
    number: '03',
    title: 'Turnkey / Lock and Key Construction',
    category: 'structure',
    summary:
      'Single-point construction delivery from excavation and procurement through finishing and ready-to-occupy handover.',
    icon: KeyRound,
    image: assetUrl('images/services/03-turnkey-construction.webp'),
    lightboxImage: assetUrl('images/services/hd/03-turnkey-construction.webp'),
    imageAlt:
      'Illustrative architectural photograph of a finished turnkey modern house entrance and landscaped frontage',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'excavation-and-foundation',
    number: '04',
    title: 'Excavation and Foundation',
    category: 'structure',
    summary:
      'Site excavation, footing layout, PCC beds, plinth beams, and foundation execution aligned to soil and structural drawings.',
    icon: Shovel,
    image: assetUrl('images/services/04-excavation-foundation.webp'),
    lightboxImage: assetUrl('images/services/hd/04-excavation-foundation.webp'),
    imageAlt:
      'Illustrative construction photograph of foundation excavation trenches, footing layout, and reinforcement preparation',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'rcc-structural-construction',
    number: '05',
    title: 'RCC Structural Construction',
    category: 'structure',
    summary:
      'Columns, beams, slabs, and staircases cast with accurate alignment, concrete compaction, and proper curing.',
    icon: Layers,
    image: assetUrl('images/services/05-rcc-structural.webp'),
    lightboxImage: assetUrl('images/services/hd/05-rcc-structural.webp'),
    imageAlt:
      'Illustrative construction photograph of a reinforced concrete column, beam, and slab structural frame',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'reinforcement-and-shuttering',
    number: '06',
    title: 'Reinforcement and Shuttering',
    category: 'structure',
    summary:
      'Steel bar bending, tying, cover discipline, and level formwork shuttering executed strictly to structural drawings.',
    icon: Hammer,
    image: assetUrl('images/services/06-reinforcement-shuttering.webp'),
    lightboxImage: assetUrl('images/services/hd/06-reinforcement-shuttering.webp'),
    imageAlt:
      'Illustrative construction photograph of steel rebar tying and slab formwork shuttering assembly',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'brickwork-and-masonry',
    number: '07',
    title: 'Brickwork and Masonry',
    category: 'structure',
    summary:
      'Plumb, properly bonded external envelopes and interior partition walls across every floor.',
    icon: BrickWall,
    image: assetUrl('images/services/07-brickwork-masonry.webp'),
    lightboxImage: assetUrl('images/services/hd/07-brickwork-masonry.webp'),
    imageAlt:
      'Illustrative construction photograph of aligned red clay brick masonry wall construction with fresh mortar joints',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },

  // Finishing & Interiors (7)
  {
    id: 'cement-plastering',
    number: '08',
    title: 'Cement Plastering',
    category: 'finishing',
    summary:
      'Smooth, true-level internal and external cement plaster coats prepared for durable painting and cladding.',
    icon: PaintBucket,
    image: assetUrl('images/services/08-cement-plastering.webp'),
    lightboxImage: assetUrl('images/services/hd/08-cement-plastering.webp'),
    imageAlt:
      'Illustrative construction photograph of skilled masonry plastering creating a smooth leveled interior cement wall',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'pop-and-false-ceiling',
    number: '09',
    title: 'POP and False Ceiling Work',
    category: 'finishing',
    summary:
      'Interior POP punning and false ceiling framing designed for balanced lighting and clean ceiling planes.',
    icon: Sparkles,
    image: assetUrl('images/services/09-pop-false-ceiling.webp'),
    lightboxImage: assetUrl('images/services/hd/09-pop-false-ceiling.webp'),
    imageAlt:
      'Illustrative interior photograph of a refined POP false ceiling with clean recessed warm cove lighting',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'flooring-and-tiling',
    number: '10',
    title: 'Flooring and Tiling',
    category: 'finishing',
    summary:
      'Accurate floor leveling, tile alignment, and clean grouting across living areas, balconies, kitchens, and baths.',
    icon: Grid2x2,
    image: assetUrl('images/services/10-flooring-tiling.webp'),
    lightboxImage: assetUrl('images/services/hd/10-flooring-tiling.webp'),
    imageAlt:
      'Illustrative interior photograph of large-format warm beige floor tiles being laid with precision leveling',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'waterproofing',
    number: '11',
    title: 'Waterproofing',
    category: 'finishing',
    summary:
      'Preventive waterproofing execution for roofs, terraces, wet areas, and basements to guard against seepage.',
    icon: Droplets,
    image: assetUrl('images/services/11-waterproofing.webp'),
    lightboxImage: assetUrl('images/services/hd/11-waterproofing.webp'),
    imageAlt:
      'Khan Constructions site photograph showing brick-bat coba rooftop terrace waterproofing under execution',
    imageSource: 'owner-archive',
    isIllustrative: false,
  },
  {
    id: 'plumbing-and-electrical-coordination',
    number: '12',
    title: 'Plumbing and Electrical Coordination',
    category: 'finishing',
    summary:
      'Stage-wise routing and concealment coordination with plumbing and electrical teams ahead of plastering and tiling.',
    icon: Wrench,
    image: assetUrl('images/services/12-plumbing-electrical.webp'),
    lightboxImage: assetUrl('images/services/hd/12-plumbing-electrical.webp'),
    imageAlt:
      'Illustrative construction photograph of technicians inspecting chased brick walls with electrical conduits and CPVC plumbing lines',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'painting-and-finishing',
    number: '13',
    title: 'Painting and Finishing',
    category: 'finishing',
    summary:
      'Surface preparation, primer coats, and interior/exterior painting for clean, weather-resistant finishes.',
    icon: Paintbrush,
    image: assetUrl('images/services/13-painting-finishing.webp'),
    lightboxImage: assetUrl('images/services/hd/13-painting-finishing.webp'),
    imageAlt:
      'Illustrative interior photograph of a painter applying smooth warm ivory matte paint to a prepared wall',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'interior-finishing',
    number: '14',
    title: 'Interior Finishing',
    category: 'finishing',
    summary:
      'Coordinated finishing of walls, ceilings, flooring, trims, and detailing before final walkthrough.',
    icon: Building2,
    image: assetUrl('images/services/14-interior-finishing.webp'),
    lightboxImage: assetUrl('images/services/hd/14-interior-finishing.webp'),
    imageAlt:
      'Illustrative interior photograph of a completed modern living and dining space with marble-look tiling, POP ceiling, and walnut trim',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },

  // Planning & Estimation (5)
  {
    id: 'construction-cost-estimation',
    number: '15',
    title: 'Construction Cost Estimation',
    category: 'planning',
    summary:
      'Structured pre-construction cost estimates helping property owners plan realistic budgets before mobilization.',
    icon: Calculator,
    image: assetUrl('images/services/15-cost-estimation.webp'),
    lightboxImage: assetUrl('images/services/hd/15-cost-estimation.webp'),
    imageAlt:
      'Illustrative photograph of architectural floor plans, scale ruler, calculator, and budget estimation sheets on a desk',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'material-quantity-estimation',
    number: '16',
    title: 'Material Quantity Estimation',
    category: 'planning',
    summary:
      'Practical take-offs for cement, steel, sand, aggregate, bricks, and finishing quantities.',
    icon: Ruler,
    image: assetUrl('images/services/16-material-estimation.webp'),
    lightboxImage: assetUrl('images/services/hd/16-material-estimation.webp'),
    imageAlt:
      'Illustrative photograph of an engineer measuring rebar, brick, and concrete samples alongside structural drawings',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'engineer-and-architect-coordination',
    number: '17',
    title: 'Engineer and Architect Coordination',
    category: 'planning',
    summary:
      'Direct on-site coordination with project architects and structural engineers to resolve technical details cleanly.',
    icon: Compass,
    image: assetUrl('images/services/17-engineer-architect-coordination.webp'),
    lightboxImage: assetUrl('images/services/hd/17-engineer-architect-coordination.webp'),
    imageAlt:
      'Illustrative construction photograph of a civil engineer, architect, and contractor reviewing blueprints together on site',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'construction-approved-drawings',
    number: '18',
    title: 'Construction According to Approved Drawings',
    category: 'planning',
    summary:
      'Strict adherence to approved architectural and structural blueprints across layout, reinforcement, and elevations.',
    icon: FileCheck2,
    image: assetUrl('images/services/18-approved-drawings.webp'),
    lightboxImage: assetUrl('images/services/hd/18-approved-drawings.webp'),
    imageAlt:
      'Illustrative construction photograph of a site supervisor checking unfolded structural drawings against cast concrete columns',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'project-scheduling',
    number: '19',
    title: 'Project Scheduling',
    category: 'planning',
    summary:
      'Stage-wise scheduling covering excavation, slab cycles, masonry, MEP coordination, finishing, and handover.',
    icon: CalendarClock,
    image: assetUrl('images/services/19-project-scheduling.webp'),
    lightboxImage: assetUrl('images/services/hd/19-project-scheduling.webp'),
    imageAlt:
      'Illustrative photograph of a construction project manager reviewing a schedule on a laptop overlooking an active building site',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },

  // Site & Quality Management (7)
  {
    id: 'labour-management',
    number: '20',
    title: 'Labour Management',
    category: 'management',
    summary:
      'Daily deployment and coordination of skilled masons, bar benders, carpenters, plasterers, and helpers.',
    icon: Users,
    image: assetUrl('images/services/20-labour-management.webp'),
    lightboxImage: assetUrl('images/services/hd/20-labour-management.webp'),
    imageAlt:
      'Khan Constructions site photograph showing coordinated workers on bamboo scaffolding and upper parapet slab',
    imageSource: 'owner-archive',
    isIllustrative: false,
  },
  {
    id: 'site-supervision',
    number: '21',
    title: 'Site Supervision',
    category: 'management',
    summary:
      'Hands-on daily monitoring of site execution, dimensions, levels, curing, and construction progress.',
    icon: Eye,
    image: assetUrl('images/services/21-site-supervision.webp'),
    lightboxImage: assetUrl('images/services/hd/21-site-supervision.webp'),
    imageAlt:
      'Khan Constructions site photograph showing active supervision atop upper-storey brickwork and slab shuttering',
    imageSource: 'owner-archive',
    isIllustrative: false,
  },
  {
    id: 'material-procurement',
    number: '22',
    title: 'Material Procurement',
    category: 'management',
    summary:
      'Timely sourcing, verification, and on-site staging of construction materials aligned with active stages.',
    icon: PackageCheck,
    image: assetUrl('images/services/22-material-procurement.webp'),
    lightboxImage: assetUrl('images/services/hd/22-material-procurement.webp'),
    imageAlt:
      'Khan Constructions site photograph showing delivered red clay bricks, sand, aggregate, and cement bags staged on site',
    imageSource: 'owner-archive',
    isIllustrative: false,
  },
  {
    id: 'subcontractor-management',
    number: '23',
    title: 'Subcontractor Management',
    category: 'management',
    summary:
      'Coordinated scheduling of allied trades across site phases to prevent sequencing clashes and rework.',
    icon: UserCheck,
    image: assetUrl('images/services/23-subcontractor-management.webp'),
    lightboxImage: assetUrl('images/services/hd/23-subcontractor-management.webp'),
    imageAlt:
      'Illustrative construction photograph of a lead contractor coordinating electrical, plumbing, and finishing foremen inside an active shell',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'quality-control',
    number: '24',
    title: 'Quality Control',
    category: 'management',
    summary:
      'Consistent checks on concrete workmanship, reinforcement spacing, masonry plumb, plaster levels, and curing.',
    icon: ClipboardCheck,
    image: assetUrl('images/services/24-quality-control.webp'),
    lightboxImage: assetUrl('images/services/hd/24-quality-control.webp'),
    imageAlt:
      'Illustrative construction photograph of a quality inspector checking a cast RCC column face with a spirit level and tape measure',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'site-safety-management',
    number: '25',
    title: 'Site Safety Management',
    category: 'management',
    summary:
      'Practical site discipline covering scaffolding stability, tidy work areas, and crew safety awareness.',
    icon: ShieldCheck,
    image: assetUrl('images/services/25-site-safety-management.webp'),
    lightboxImage: assetUrl('images/services/hd/25-site-safety-management.webp'),
    imageAlt:
      'Illustrative construction photograph of an organized site with steel scaffolding, orange safety barricades, and helmeted workers',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
  {
    id: 'final-project-handover',
    number: '26',
    title: 'Final Project Handover',
    category: 'management',
    summary:
      'Detailed walkthrough, finishing touch-ups, and clean site readiness before transferring keys to the owner.',
    icon: HardHat,
    image: assetUrl('images/services/26-final-project-handover.webp'),
    lightboxImage: assetUrl('images/services/hd/26-final-project-handover.webp'),
    imageAlt:
      'Illustrative architectural photograph of a contractor handing over house keys to homeowners inside a sunlit completed residence',
    imageSource: 'ai-generated',
    isIllustrative: true,
  },
];

// ---------------------------------------------------------------------------
// Repair & Structural Rehabilitation catalog
// ---------------------------------------------------------------------------
// Existing SERVICES above remains the canonical public catalog. Primary-group
// mappings are published explicitly; unverified repair specialists stay draft.

export type ServicePublicationStatus = 'draft' | 'published' | 'hidden';

export interface ServiceSeoMetadata {
  title?: string;
  description?: string;
  keywords: readonly string[];
}

export interface ServiceImageReference {
  card: string;
  lightbox?: string;
  alt: string;
  source: ServiceImageSource;
  isIllustrative: boolean;
}

export interface RepairServiceItem {
  id: string;
  title: string;
  /** Concise public scope copy for confirmed repair services. */
  summary?: string;
  /** Required per individual service; unverified specialist items default to false. */
  ownerConfirmed: boolean;
  publicationStatus: ServicePublicationStatus;
  /** Structural work may need a qualified engineer even when this is false. */
  requiresEngineerAssessment: boolean;
  /** Canonical existing services to reference instead of duplicating content. */
  relatedExistingServiceIds?: readonly string[];
  seoMetadata?: ServiceSeoMetadata;
  inquiryCategory?: string;
  imageReference?: ServiceImageReference;
  /** Metadata only; no 3D model or asset is implied. */
  threeGroupId?: string;
}

export interface RepairInquiryOption {
  id: string;
  number: string;
  title: string;
  summary: string;
  category: 'repair';
  repairCategory: string;
}

export interface RepairSubcategory {
  id: string;
  title: string;
  items: readonly RepairServiceItem[];
}

export interface PrimaryServiceGroup {
  id: string;
  number: string;
  title: string;
  shortTitle?: string;
  tagline?: string;
  shortDescription?: string;
  detailedDescription?: string;
  /** Existing canonical service IDs; repair-only groups use an empty array. */
  serviceIds: readonly string[];
  subcategories: readonly RepairSubcategory[];
  ownerConfirmed: boolean;
  publicationStatus: ServicePublicationStatus;
  imageReference?: ServiceImageReference;
  imageAlt?: string;
  seoMetadata?: ServiceSeoMetadata;
  inquiryCategory?: string;
  /** Metadata only; no 3D model or asset is implied. */
  threeGroupId?: string;
}

const draftRepairService = (
  id: string,
  title: string,
  requiresEngineerAssessment = false,
  relatedExistingServiceIds?: readonly string[],
): RepairServiceItem => ({
  id,
  title,
  ownerConfirmed: false,
  publicationStatus: 'draft',
  requiresEngineerAssessment,
  relatedExistingServiceIds,
});

/**
 * Explicitly confirmed general repair capabilities. Specialist structural,
 * electrical and plumbing repairs intentionally continue to use the draft
 * helper above so they are preserved internally without public claims.
 */
const confirmedRepairService = (
  id: string,
  title: string,
  summary: string,
  requiresEngineerAssessment = false,
  relatedExistingServiceIds?: readonly string[],
): RepairServiceItem => ({
  ...draftRepairService(id, title, requiresEngineerAssessment, relatedExistingServiceIds),
  ownerConfirmed: true,
  publicationStatus: 'published',
  summary,
});

export const REPAIR_SUBCATEGORIES: readonly RepairSubcategory[] = [
  {
    id: 'rcc-structural-frame-repair',
    title: 'RCC Structural & Frame Repair',
    items: [
      confirmedRepairService(
        'repair-rcc-01',
        'RCC Frame Repair',
        'Repair of damaged building frames and associated civil work, planned around the visible condition of the property and its approved requirements.',
      ),
      draftRepairService('repair-rcc-02', 'RCC Column Repair'),
      draftRepairService('repair-rcc-03', 'RCC Beam Repair'),
      draftRepairService('repair-rcc-04', 'RCC Slab Repair'),
      draftRepairService('repair-rcc-05', 'Structural Crack Repair'),
      draftRepairService('repair-rcc-06', 'Damaged Concrete Restoration'),
      draftRepairService('repair-rcc-07', 'Concrete Spalling Repair'),
      draftRepairService('repair-rcc-08', 'Reinforcement Corrosion Repair'),
      draftRepairService('repair-rcc-09', 'Exposed Reinforcement Restoration'),
      draftRepairService('repair-rcc-10', 'Column Strengthening', true),
      draftRepairService('repair-rcc-11', 'Beam Strengthening', true),
      draftRepairService('repair-rcc-12', 'Slab Strengthening', true),
      draftRepairService('repair-rcc-13', 'Structural Rehabilitation', true),
      draftRepairService('repair-rcc-14', 'Structural Retrofitting', true),
      draftRepairService('repair-rcc-15', 'Foundation Repair', true),
      draftRepairService('repair-rcc-16', 'RCC Staircase Repair'),
      draftRepairService('repair-rcc-17', 'Balcony Structural Repair'),
      draftRepairService('repair-rcc-18', 'Damaged Structural Member Restoration', true),
    ],
  },
  {
    id: 'civil-general-building-repair',
    title: 'Civil & General Building Repair',
    items: [
      confirmedRepairService(
        'repair-civil-01',
        'Brickwork Repair',
        'Repair and reconstruction of damaged brick masonry, including replacement of deteriorated sections and clean finishing of affected wall areas.',
        false,
        ['brickwork-and-masonry'],
      ),
      draftRepairService('repair-civil-02', 'Blockwork Repair'),
      draftRepairService('repair-civil-03', 'Masonry Restoration', false, [
        'brickwork-and-masonry',
      ]),
      draftRepairService('repair-civil-04', 'Internal Wall Crack Repair'),
      draftRepairService('repair-civil-05', 'External Wall Crack Repair'),
      draftRepairService('repair-civil-06', 'Damaged Wall Reconstruction'),
      confirmedRepairService(
        'repair-civil-07',
        'Internal Plaster Repair',
        'Repair of damaged internal cement plaster, including removal of loose material and preparation of affected wall surfaces for a clean finish.',
        false,
        ['cement-plastering'],
      ),
      confirmedRepairService(
        'repair-civil-08',
        'External Plaster Repair',
        'Repair of weathered external plaster and affected wall surfaces, with preparation for suitable exterior finishing.',
        false,
        ['cement-plastering'],
      ),
      draftRepairService('repair-civil-09', 'Ceiling Plaster Repair', false, [
        'cement-plastering',
      ]),
      draftRepairService('repair-civil-10', 'Flooring Repair', false, [
        'flooring-and-tiling',
      ]),
      draftRepairService('repair-civil-11', 'Tile Replacement and Repair', false, [
        'flooring-and-tiling',
      ]),
      draftRepairService('repair-civil-12', 'Staircase Repair'),
      draftRepairService('repair-civil-13', 'Balcony Repair'),
      draftRepairService('repair-civil-14', 'Parapet Wall Repair'),
      draftRepairService('repair-civil-15', 'Compound Wall Repair'),
      draftRepairService('repair-civil-16', 'Damaged Cement Surface Restoration', false, [
        'cement-plastering',
      ]),
    ],
  },
  {
    id: 'waterproofing-leakage-repair',
    title: 'Waterproofing & Leakage Repair',
    items: [
      confirmedRepairService(
        'repair-waterproofing-01',
        'Terrace Waterproofing',
        'Waterproofing treatment for terrace surfaces as part of a property-specific repair assessment, using the existing waterproofing capability.',
        false,
        ['waterproofing'],
      ),
      draftRepairService('repair-waterproofing-02', 'Roof Leakage Repair', false, [
        'waterproofing',
      ]),
      draftRepairService('repair-waterproofing-03', 'Bathroom Waterproofing', false, [
        'waterproofing',
      ]),
      draftRepairService('repair-waterproofing-04', 'External Wall Waterproofing', false, [
        'waterproofing',
      ]),
      draftRepairService('repair-waterproofing-05', 'Wall Seepage Repair', false, [
        'waterproofing',
      ]),
      draftRepairService('repair-waterproofing-06', 'Dampness Treatment', false, [
        'waterproofing',
      ]),
      draftRepairService('repair-waterproofing-07', 'Water Tank Waterproofing', false, [
        'waterproofing',
      ]),
      draftRepairService('repair-waterproofing-08', 'Balcony Waterproofing', false, [
        'waterproofing',
      ]),
      draftRepairService('repair-waterproofing-09', 'Roof Crack Sealing', false, [
        'waterproofing',
      ]),
      draftRepairService('repair-waterproofing-10', 'Water Leakage Restoration', false, [
        'waterproofing',
      ]),
    ],
  },
  {
    id: 'interior-exterior-restoration',
    title: 'Interior & Exterior Restoration',
    items: [
      confirmedRepairService(
        'repair-restoration-01',
        'Interior Surface Restoration',
        'Restoration of interior wall and ceiling surfaces, including cleaning, repair and preparation for repainting or finishing.',
      ),
      confirmedRepairService(
        'repair-restoration-02',
        'Exterior Surface Restoration',
        'Restoration of weathered exterior wall surfaces and affected finishes, with work planned around the existing building condition.',
      ),
      draftRepairService('repair-restoration-03', 'POP Repair', false, [
        'pop-and-false-ceiling',
      ]),
      draftRepairService('repair-restoration-04', 'False Ceiling Repair', false, [
        'pop-and-false-ceiling',
      ]),
      draftRepairService('repair-restoration-05', 'Wall Putty Restoration', false, [
        'painting-and-finishing',
      ]),
      draftRepairService('repair-restoration-06', 'Interior Repainting', false, [
        'painting-and-finishing',
      ]),
      draftRepairService('repair-restoration-07', 'Exterior Repainting', false, [
        'painting-and-finishing',
      ]),
      draftRepairService('repair-restoration-08', 'Building Facade Restoration'),
      draftRepairService('repair-restoration-09', 'Exterior Cladding Repair'),
      draftRepairService('repair-restoration-10', 'Door Frame Repair'),
      draftRepairService('repair-restoration-11', 'Window Frame Repair'),
      draftRepairService('repair-restoration-12', 'Damaged Finishing Restoration', false, [
        'interior-finishing',
      ]),
      draftRepairService('repair-restoration-13', 'Decorative Surface Restoration'),
    ],
  },
  {
    id: 'complete-building-renovation-rehabilitation',
    title: 'Complete Building Renovation & Rehabilitation',
    items: [
      confirmedRepairService(
        'repair-renovation-01',
        'Old Building Restoration',
        'Restoration of older residential or commercial properties, focusing on general repair, surface renewal and practical renovation requirements.',
      ),
      confirmedRepairService(
        'repair-renovation-02',
        'Complete House Repair',
        'General repair work for houses, including civil repairs, plaster, finishing and coordinated renovation work based on site condition.',
      ),
      draftRepairService('repair-renovation-03', 'Residential Building Rehabilitation'),
      draftRepairService('repair-renovation-04', 'Commercial Building Repair'),
      draftRepairService('repair-renovation-05', 'Complete Interior Renovation'),
      draftRepairService('repair-renovation-06', 'Complete Exterior Renovation'),
      draftRepairService('repair-renovation-07', 'Electrical Repair Coordination', false, [
        'plumbing-and-electrical-coordination',
      ]),
      draftRepairService('repair-renovation-08', 'Plumbing Repair Coordination', false, [
        'plumbing-and-electrical-coordination',
      ]),
      draftRepairService('repair-renovation-09', 'Partial Building Reconstruction'),
      confirmedRepairService(
        'repair-renovation-10',
        'Complete Turnkey Renovation',
        'Coordinated renovation of a property, bringing general repair, civil work, finishing and turnkey execution together under one project plan.',
      ),
    ],
  },
];

export const REPAIR_SERVICE_GROUP: PrimaryServiceGroup = {
  id: 'complete-building-repair-structural-rehabilitation',
  number: '03',
  title: 'Complete Building Repair & Structural Rehabilitation',
  shortTitle: 'Building Repair & Restoration',
  tagline: 'Restore. Repair. Rebuild.',
  shortDescription:
    'General building repair, restoration and frame repair for existing properties in Latur, planned around the condition and requirements of each property.',
  detailedDescription:
    'Khan Constructions provides comprehensive building repair and restoration services for existing properties in Latur. Our work includes general building repairs, restoration and frame repair, with project-specific execution based on the condition and requirements of the property.\n\nFor specialized structural work, qualified engineering assessment and approved specifications are required where applicable.',
  serviceIds: [],
  subcategories: REPAIR_SUBCATEGORIES,
  ownerConfirmed: true,
  publicationStatus: 'published',
  inquiryCategory: 'Building Repair & Restoration',
  seoMetadata: {
    title: 'Building Repair & Restoration in Latur | Khan Constructions',
    description:
      'General building repair, restoration and frame repair in Latur by Khan Constructions, with qualified engineering assessment for specialized structural work where applicable.',
    keywords: [
      'Building Repair Contractor in Latur',
      'Building Restoration Services in Latur',
      'House Renovation in Latur',
    ],
  },
};

/**
 * Proposed seven-group mapping only. Existing SERVICES above is unchanged and
 * remains the public catalog. All new group records are draft until the owner
 * approves both the grouping and the UI migration.
 */
export const PRIMARY_SERVICE_GROUPS: readonly PrimaryServiceGroup[] = [
  {
    id: 'complete-building-construction',
    number: '01',
    title: 'Complete Building Construction',
    serviceIds: [
      'complete-residential-construction',
      'commercial-construction',
      'turnkey-lock-and-key-construction',
    ],
    subcategories: [],
    ownerConfirmed: true,
    publicationStatus: 'published',
  },
  {
    id: 'civil-structural-work',
    number: '02',
    title: 'Civil & Structural Work',
    serviceIds: [
      'excavation-and-foundation',
      'rcc-structural-construction',
      'reinforcement-and-shuttering',
      'brickwork-and-masonry',
    ],
    subcategories: [],
    ownerConfirmed: true,
    publicationStatus: 'published',
  },
  REPAIR_SERVICE_GROUP,
  {
    id: 'interior-finishing-work',
    number: '04',
    title: 'Interior & Finishing Work',
    serviceIds: [
      'cement-plastering',
      'pop-and-false-ceiling',
      'flooring-and-tiling',
      'interior-finishing',
    ],
    subcategories: [],
    ownerConfirmed: true,
    publicationStatus: 'published',
  },
  {
    id: 'electrical-plumbing-coordination',
    number: '05',
    title: 'Electrical & Plumbing Coordination',
    serviceIds: ['plumbing-and-electrical-coordination'],
    subcategories: [],
    ownerConfirmed: true,
    publicationStatus: 'published',
  },
  {
    id: 'renovation-exterior-work',
    number: '06',
    title: 'Renovation & Exterior Work',
    serviceIds: ['waterproofing', 'painting-and-finishing'],
    subcategories: [],
    ownerConfirmed: true,
    publicationStatus: 'published',
  },
  {
    id: 'construction-management',
    number: '07',
    title: 'Construction Management',
    serviceIds: [
      'construction-cost-estimation',
      'material-quantity-estimation',
      'engineer-and-architect-coordination',
      'construction-approved-drawings',
      'project-scheduling',
      'labour-management',
      'site-supervision',
      'material-procurement',
      'subcontractor-management',
      'quality-control',
      'site-safety-management',
      'final-project-handover',
    ],
    subcategories: [],
    ownerConfirmed: true,
    publicationStatus: 'published',
  },
];

export const isServicePublished = (
  service: Pick<RepairServiceItem, 'ownerConfirmed' | 'publicationStatus'>,
): boolean =>
  service.ownerConfirmed && service.publicationStatus === 'published';

export const getPublishedRepairSubcategories = (): readonly RepairSubcategory[] =>
  REPAIR_SUBCATEGORIES.map((subcategory) => ({
    ...subcategory,
    items: subcategory.items.filter(isServicePublished),
  })).filter((subcategory) => subcategory.items.length > 0);

export const getPublishedRepairServices = (): readonly RepairServiceItem[] =>
  REPAIR_SUBCATEGORIES.flatMap((subcategory) =>
    subcategory.items.filter(isServicePublished),
  );

export const getPublishedPrimaryServiceGroups = (): readonly PrimaryServiceGroup[] =>
  PRIMARY_SERVICE_GROUPS.filter(isServicePublished).map((group) =>
    group.id === REPAIR_SERVICE_GROUP.id
      ? { ...group, subcategories: getPublishedRepairSubcategories() }
      : group,
  );

/**
 * Contact options include the general repair group and only its confirmed
 * public items. Draft specialist records never enter the inquiry combobox.
 */
export const getRepairInquiryOptions = (): RepairInquiryOption[] => {
  const groupTitle = REPAIR_SERVICE_GROUP.shortTitle ?? REPAIR_SERVICE_GROUP.title;
  const publishedItems = REPAIR_SUBCATEGORIES.flatMap((subcategory) =>
    subcategory.items
      .filter(isServicePublished)
      .map((item) => ({ item, subcategoryTitle: subcategory.title })),
  );

  return [
    {
      id: REPAIR_SERVICE_GROUP.id,
      number: REPAIR_SERVICE_GROUP.number,
      title: groupTitle,
      summary: REPAIR_SERVICE_GROUP.shortDescription ?? '',
      category: 'repair',
      repairCategory: groupTitle,
    },
    ...publishedItems.map(({ item, subcategoryTitle }, index) => ({
      id: item.id,
      number: `${REPAIR_SERVICE_GROUP.number}.${String(index + 1).padStart(2, '0')}`,
      title: item.title,
      summary: item.summary ?? '',
      category: 'repair' as const,
      repairCategory: subcategoryTitle,
    })),
  ];
};
