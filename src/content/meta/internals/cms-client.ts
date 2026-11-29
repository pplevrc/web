import { fetchMeta } from "@pplevrc/cms-client/v1";
import type { Meta } from "../types";

/**
 * cms-client からサイト全体のメタ情報を取得する.
 *
 * メタ情報はサイトの全ページが使うため, 公開されていない場合はビルドを止める.
 */
export async function fetchMetaFromCmsClient(): Promise<Meta> {
  const meta = await fetchMeta();
  if (!meta) {
    throw new Error("Site meta is not published in the CMS");
  }
  return meta;
}
