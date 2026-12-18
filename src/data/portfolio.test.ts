import { describe, it, expect } from "vitest";
import {
  CASE_STUDIES,
  IMPACT_SERIES_BY_TIMEFRAME,
  SKILL_BREAKDOWN,
  REGION_DISTRIBUTION,
  TIMEFRAME_OPTIONS,
  type CaseStudyItem,
  type Timeframe,
} from "@/data/portfolio";

describe("portfolio data", () => {
  it("has 4 case studies", () => {
    expect(CASE_STUDIES).toHaveLength(4);
  });

  it("each case study has required fields", () => {
    CASE_STUDIES.forEach((study: CaseStudyItem) => {
      expect(study.id).toBeTruthy();
      expect(study.title).toBeTruthy();
      expect(study.role).toBeTruthy();
      expect(study.year).toBeTruthy();
      expect(["Produk SaaS", "Aplikasi Mobile", "Creative Tech"]).toContain(
        study.category
      );
      expect(["Selesai", "Aktif", "Studi Kasus"]).toContain(study.status);
      expect(["indigo", "lime", "lavender", "sky"]).toContain(study.accentColor);
      expect(study.tools).toBeInstanceOf(Array);
      expect(study.tools.length).toBeGreaterThan(0);
      expect(study.previewHighlights).toBeInstanceOf(Array);
      expect(study.previewHighlights.length).toBeGreaterThan(0);
    });
  });

  it("has impact series for all timeframes", () => {
    TIMEFRAME_OPTIONS.forEach((tf: Timeframe) => {
      expect(IMPACT_SERIES_BY_TIMEFRAME[tf]).toBeDefined();
      expect(IMPACT_SERIES_BY_TIMEFRAME[tf].length).toBeGreaterThan(0);
      IMPACT_SERIES_BY_TIMEFRAME[tf].forEach((point) => {
        expect(typeof point.month).toBe("string");
        expect(typeof point.impactScore).toBe("number");
        expect(typeof point.shippedCount).toBe("number");
        expect(typeof point.engagementLift).toBe("number");
      });
    });
  });

  it("skill breakdown has 3 items with valid percentages", () => {
    expect(SKILL_BREAKDOWN).toHaveLength(3);
    SKILL_BREAKDOWN.forEach((skill) => {
      expect(skill.percentage).toBeGreaterThan(0);
      expect(skill.percentage).toBeLessThanOrEqual(100);
      expect(typeof skill.delta).toBe("string");
      expect(typeof skill.positive).toBe("boolean");
    });
    const total = SKILL_BREAKDOWN.reduce((sum, s) => sum + s.percentage, 0);
    expect(total).toBe(100);
  });

  it("region distribution has 4 countries", () => {
    expect(REGION_DISTRIBUTION).toHaveLength(4);
    REGION_DISTRIBUTION.forEach((region) => {
      expect(region.country).toBeTruthy();
      expect(region.flag).toBeTruthy();
      expect(typeof region.projects).toBe("number");
      expect(typeof region.share).toBe("number");
      expect(region.projects).toBeGreaterThan(0);
      expect(region.share).toBeGreaterThan(0);
    });
  });

  it("timeframe options match impact series keys", () => {
    expect(TIMEFRAME_OPTIONS).toEqual([
      "Tahun Ini",
      "Kuartal Ini",
      "30 Hari",
    ]);
    TIMEFRAME_OPTIONS.forEach((tf) => {
      expect(IMPACT_SERIES_BY_TIMEFRAME[tf]).toBeDefined();
    });
  });
});