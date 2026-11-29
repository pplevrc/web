import type { ListQuery, PaginatedResponse } from "@pplevrc/cms-client/v1";

/**
 * 1 回のリクエストで取得する件数
 */
const PER_PAGE = 100;

/**
 * 一覧取得の fetcher を最後のページまで呼び出し、全件を返す.
 *
 * サイトのビルドは全件を必要とするため, ページネーションをここで畳み込む.
 * @param fetchPage - cms-client の一覧取得 fetcher
 * @returns 全件
 */
export async function fetchAll<T>(
  fetchPage: (query: ListQuery) => Promise<PaginatedResponse<T>>,
): Promise<T[]> {
  const items: T[] = [];
  for (let page = 1; ; page++) {
    const result = await fetchPage({ page, perPage: PER_PAGE });
    items.push(...result.items);
    if (page >= result.totalPages) {
      return items;
    }
  }
}
