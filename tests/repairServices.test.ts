import { describe, expect, it } from 'vitest';
import {
  PRIMARY_SERVICE_GROUPS,
  REPAIR_SERVICE_GROUP,
  REPAIR_SUBCATEGORIES,
  SERVICES,
  getPublishedPrimaryServiceGroups,
  getPublishedRepairServices,
  getPublishedRepairSubcategories,
  getRepairInquiryOptions,
  isServicePublished,
} from '../src/data/services';

const repairItems = REPAIR_SUBCATEGORIES.flatMap((subcategory) => subcategory.items);
const publishedItems = getPublishedRepairServices();

describe('repair service catalog', () => {
  it('preserves all 26 canonical services and seven unique primary-group mappings', () => {
    expect(SERVICES).toHaveLength(26);
    expect(PRIMARY_SERVICE_GROUPS).toHaveLength(7);

    const mappedIds = PRIMARY_SERVICE_GROUPS.flatMap((group) => group.serviceIds);
    expect(new Set(mappedIds).size).toBe(mappedIds.length);
    expect([...mappedIds].sort()).toEqual(SERVICES.map((service) => service.id).sort());
    expect(getPublishedPrimaryServiceGroups()).toHaveLength(7);
  });

  it('preserves all 67 records while publishing only ten confirmed general repair items', () => {
    expect(repairItems).toHaveLength(67);
    expect(
      REPAIR_SUBCATEGORIES.map((subcategory) => [subcategory.id, subcategory.items.length]),
    ).toEqual([
      ['rcc-structural-frame-repair', 18],
      ['civil-general-building-repair', 16],
      ['waterproofing-leakage-repair', 10],
      ['interior-exterior-restoration', 13],
      ['complete-building-renovation-rehabilitation', 10],
    ]);
    expect(new Set(repairItems.map((item) => item.id)).size).toBe(67);
    expect(publishedItems).toHaveLength(10);
    expect(repairItems.filter((item) => !isServicePublished(item))).toHaveLength(57);

    expect(publishedItems.map((item) => item.id)).toEqual([
      'repair-rcc-01',
      'repair-civil-01',
      'repair-civil-07',
      'repair-civil-08',
      'repair-waterproofing-01',
      'repair-restoration-01',
      'repair-restoration-02',
      'repair-renovation-01',
      'repair-renovation-02',
      'repair-renovation-10',
    ]);

    for (const item of repairItems) {
      if (isServicePublished(item)) {
        expect(item.ownerConfirmed).toBe(true);
        expect(item.publicationStatus).toBe('published');
        expect(item.summary?.length).toBeGreaterThan(20);
      } else {
        expect(item.ownerConfirmed).toBe(false);
        expect(item.publicationStatus).toBe('draft');
      }
    }

    expect(publishedItems.map((item) => item.title)).not.toContain('Column Strengthening');
    expect(publishedItems.map((item) => item.title)).not.toContain('Structural Retrofitting');
    expect(publishedItems.map((item) => item.title)).not.toContain('Electrical Repair Coordination');
    expect(publishedItems.map((item) => item.title)).not.toContain('Plumbing Repair Coordination');
  });

  it('keeps five non-empty public subcategories and filters repair group children', () => {
    const subcategories = getPublishedRepairSubcategories();
    expect(subcategories).toHaveLength(5);
    for (const subcategory of subcategories) {
      expect(subcategory.items.length).toBeGreaterThan(0);
      for (const item of subcategory.items) expect(isServicePublished(item)).toBe(true);
    }

    const repairGroup = getPublishedPrimaryServiceGroups().find(
      (group) => group.id === REPAIR_SERVICE_GROUP.id,
    );
    expect(repairGroup).toBeDefined();
    expect(repairGroup?.subcategories.flatMap((subcategory) => subcategory.items)).toHaveLength(10);
  });

  it('marks structural strengthening, foundation and retrofitting for engineer review', () => {
    const itemsByTitle = new Map(repairItems.map((item) => [item.title, item]));
    const engineerGatedTitles = [
      'Column Strengthening',
      'Beam Strengthening',
      'Slab Strengthening',
      'Structural Rehabilitation',
      'Structural Retrofitting',
      'Foundation Repair',
      'Damaged Structural Member Restoration',
    ];

    for (const title of engineerGatedTitles) {
      expect(itemsByTitle.get(title)?.requiresEngineerAssessment).toBe(true);
    }
  });

  it('uses professional repair copy and keeps every image and 3D reference absent', () => {
    expect(REPAIR_SERVICE_GROUP.shortTitle).toBe('Building Repair & Restoration');
    expect(REPAIR_SERVICE_GROUP.tagline).toBe('Restore. Repair. Rebuild.');
    expect(REPAIR_SERVICE_GROUP.detailedDescription).toContain('Latur');
    expect(REPAIR_SERVICE_GROUP.detailedDescription).toContain('qualified engineering assessment');
    expect(REPAIR_SERVICE_GROUP.imageReference).toBeUndefined();
    expect(REPAIR_SERVICE_GROUP.threeGroupId).toBeUndefined();

    for (const item of repairItems) {
      expect(item.imageReference).toBeUndefined();
      expect(item.threeGroupId).toBeUndefined();
    }
  });

  it('exposes only the repair group and confirmed items to the inquiry combobox', () => {
    const options = getRepairInquiryOptions();
    expect(options).toHaveLength(11);
    expect(new Set(options.map((option) => option.id)).size).toBe(options.length);
    expect(new Set(options.map((option) => option.number)).size).toBe(options.length);
    expect(options[0]).toMatchObject({
      title: 'Building Repair & Restoration',
      category: 'repair',
    });
    expect(options.every((option) => option.category === 'repair')).toBe(true);
    expect(options.map((option) => option.title)).not.toContain('Column Strengthening');
    expect(options.map((option) => option.title)).not.toContain('Electrical Repair Coordination');
  });
});
