"use client";

import { useLiveQuery } from "dexie-react-hooks";
import {
  listItems,
  listFavorites,
  searchItems,
  recentItems,
  continueItems,
  countsBySection,
} from "@/lib/repositories/dentalRepository";
import { reviewMap } from "@/lib/repositories/dentalReviewRepository";
import { db } from "@/lib/db/database";
import type { DentalCardReview, DentalItem, DentalSection } from "@/lib/db/types";

/** Items of one library, reactive. */
export const useDentalItems = (section: DentalSection): DentalItem[] | undefined =>
  useLiveQuery(() => listItems(section), [section]);

/** A single item by id, reactive (for the editor / detail). */
export const useDentalItem = (id: string | null): DentalItem | undefined =>
  useLiveQuery(() => (id ? db.dentalItems.get(id) : undefined), [id]);

/** Favorites across every library, reactive. */
export const useDentalFavorites = (): DentalItem[] | undefined =>
  useLiveQuery(() => listFavorites(), []);

/** Free-text search results, reactive to both the query and the data. */
export const useDentalSearch = (query: string): DentalItem[] | undefined =>
  useLiveQuery(() => searchItems(query), [query]);

/** Most recently added items, reactive. */
export const useDentalRecent = (limit = 8): DentalItem[] | undefined =>
  useLiveQuery(() => recentItems(limit), [limit]);

/** Most recently opened items, reactive. */
export const useDentalContinue = (limit = 4): DentalItem[] | undefined =>
  useLiveQuery(() => continueItems(limit), [limit]);

/** Per-library counts (plus `favorites`), reactive. */
export const useDentalCounts = (): Record<string, number> | undefined =>
  useLiveQuery(() => countsBySection(), []);

/** Spaced-repetition review state (itemId → review), reactive. */
export const useDentalReviews = (): Map<string, DentalCardReview> | undefined =>
  useLiveQuery(() => reviewMap(), []);
