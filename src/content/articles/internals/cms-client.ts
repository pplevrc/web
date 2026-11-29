import { fetchAll } from "@lib/utils/cms-client";
import { fetchArticles } from "@pplevrc/cms-client/v1";
import type { Article } from "../types";

/**
 * cms-client から公開中の記事をすべて取得する.
 *
 * cms-client が返す値は, このサイトの Article から id を除いた形そのものである.
 * id はローダーが付ける.
 */
export async function fetchArticlesFromCmsClient(): Promise<
  Omit<Article, "id">[]
> {
  return fetchAll((query) => fetchArticles(query));
}
