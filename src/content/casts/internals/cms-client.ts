import { fetchAll } from "@lib/utils/cms-client";
import { fetchCasts } from "@pplevrc/cms-client/v1";
import type { Cast } from "../types";

/**
 * cms-client から公開中のキャストをすべて取得する.
 *
 * ローダーはニックネームを id にするため, CMS 上の識別子 (contentId) は持たない.
 */
export async function fetchCastsFromCmsClient(): Promise<Cast[]> {
  const casts = await fetchAll((query) => fetchCasts(query));
  return casts.map(({ contentId: _contentId, ...cast }) => cast);
}
