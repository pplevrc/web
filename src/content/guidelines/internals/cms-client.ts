import { fetchAll } from "@lib/utils/cms-client";
import { fetchGuidelines } from "@pplevrc/cms-client/v1";
import type { Guideline } from "../types";

/**
 * cms-client から公開中のガイドラインをすべて取得する.
 *
 * id はローダーが付けるため, CMS 上の識別子 (contentId) は持たない.
 */
export async function fetchGuidelinesFromCmsClient(): Promise<
  Omit<Guideline, "id">[]
> {
  const guidelines = await fetchAll((query) => fetchGuidelines(query));
  return guidelines.map(({ contentId: _contentId, ...guideline }) => guideline);
}
