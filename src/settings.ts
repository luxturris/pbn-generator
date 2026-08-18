import { RGB } from "./common";

export enum ClusteringColorSpace {
  RGB = 0,
  HSL = 1,
  LAB = 2,
}

export class Settings {
  public kMeansNrOfClusters: number = 16;
  public kMeansMinDeltaDifference: number = 1;
  public kMeansClusteringColorSpace: ClusteringColorSpace =
    ClusteringColorSpace.RGB;

  public kMeansColorRestrictions: Array<RGB | string> = [];

  public colorAliases: { [key: string]: RGB } = {};

  public narrowPixelStripCleanupRuns: number = 3; // 3 seems like a good compromise between removing enough narrow pixel strips to convergence. This fixes e.g. https://i.imgur.com/dz4ANz1.png

  public removeFacetsSmallerThanNrOfPoints: number = 20;

  /**
   * Also remove facets THINNER than this, in pixels, however large their area.
   *
   * Area alone is the wrong measure of whether a region can be tapped. A
   * printed border around a poster, or a long thin streak, can have thousands
   * of pixels of area and still be ~10px across: it sails past
   * removeFacetsSmallerThanNrOfPoints and is impossible to hit or even find.
   * Raising the area threshold does not help — it destroys good regions while
   * leaving the sliver untouched, because the sliver is not small, it is thin.
   *
   * Thickness is estimated as 2 * area / perimeter, which is the exact width
   * for a long rectangle and near enough for everything else. 0 disables this,
   * which is the old behaviour.
   */
  public removeFacetsThinnerThanNrOfPixels: number = 0;
  public removeFacetsFromLargeToSmall: boolean = true;
  public maximumNumberOfFacets: number = Number.MAX_VALUE;

  public nrOfTimesToHalveBorderSegments: number = 2;

  public resizeImageIfTooLarge: boolean = true;
  public resizeImageWidth: number = 1024;
  public resizeImageHeight: number = 1024;

  public sortPaletteByLuminance: boolean = false;

  public randomSeed: number = new Date().getTime();
}
