import { describe, expect, it } from 'vitest';
import {
  PRIMARY_SERVICE_GROUPS,
  REPAIR_SERVICE_GROUP,
  REPAIR_SUBCATEGORIES,
  SERVICES,
  getPublishedPrimaryServiceGroups,
  getPublishedRepairServices,
  getPublishedRepairSubcategories,
  isServicePublished,
} from '../src/data/services';

const repairItems = REPAIR_SUBCATEGORIES.flatMap((subcategory) => subcategory.items);

describe('repair service catalog', () => {
  it('defines seven primary groups without losing or duplicating existing services', () => {
    expect(PRIMARY_SERVICE_GROUPS).toHaveLength(7);

    const mappedIds = PRIMARY_SERVICE_GROUPS.flatMap((group) => group.serviceIds);
    expect(new Set(mappedIds).size).toBe(mappedIds.length);
    expect([...mappedIds].sort()).toEqual(SERVICES.map((service) => service.id).sort());
  });

  it('keeps all 67 proposed repair services unconfirmed and unpublished', () => {
    expect(repairItems).toHaveLength(67);
    expect(new Set(repairItems.map((item) => item.id)).size).toBe(67);

    for (const item of repairItems) {
      expect(item.ownerConfirmed).toBe(false);
      expect(item.publicationStatus).toBe('draft');
    }

    expect(getPublishedRepairServices()).toEqual([]);
    expect(getPublishedRepairSubcategories()).toEqual([]);
    expect(getPublishedPrimaryServiceGroups()).toEqual([]);
    expect(isServicePublished({ ownerConfirmed: true, publicationStatus: 'published' })).toBe(
      true,
    );
    expect(isServicePublished({ ownerConfirmed: true, publicationStatus: 'draft' })).toBe(
      false,
    );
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

  it('keeps repair copy centralized and adds no image or 3D asset reference', () => {
    expect(REPAIR_SERVICE_GROUP.shortTitle).toBe('Building Repair & Restoration');
    expect(REPAIR_SERVICE_GROUP.tagline).toBe('Restore. Strengthen. Rebuild.');
    expect(REPAIR_SERVICE_GROUP.ownerConfirmed).toBe(false);
    expect(REPAIR_SERVICE_GROUP.publicationStatus).toBe('draft');
    expect(REPAIR_SERVICE_GROUP.imageReference).toBeUndefined();
    expect(REPAIR_SERVICE_GROUP.threeGroupId).toBeUndefined();

    for (const item of repairItems) {
      expect(item.imageReference).toBeUndefined();
      expect(item.threeGroupId).toBeUndefined();
    }
  });
});
