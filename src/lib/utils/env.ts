/**
 * サイトを公開する税体のビルドモードになっているかどうか?
 *
 * サイトは production mode でビルドしても, robots.txt でクローリングを拒否すれば検索にヒットしなくなることを, この環境変数によって制御する.
 */
export const IS_PUBLIC = process.env.SITE_IS_PUBLIC === "true";

/**
 * 本番モードかどうか?
 */
export const IS_PRODUCTION = process.env.NODE_ENV === "production";

/**
 * Google Tag Manager の ID
 */
export const GTM_ID = process.env.GTM_ID;

/**
 * モックデータを利用するかどうか?
 */
export const USE_MOCK = process.env.MOCK !== "false";

/**
 * Content データ取得時に Astro data store のキャッシュを利用するかどうか?
 */
export const USE_CACHE = process.env.FETCH_CONTENT_FORCE !== "true";

/**
 * CONTENTS の API キー
 */
export const CONTENTS_API_KEY = process.env.CONTENTS_API_KEY;

/**
 * CONTENTS のサービス ID
 */
export const CONTENTS_SERVICE_ID = process.env.CONTENTS_SERVICE_ID;

/**
 * EmDash (cms-client) の接続先。
 *
 * 設定されている場合、コンテンツは cms-client 経由で EmDash から取得する。
 * 設定されていない場合は、従来どおり CONTENTS_SERVICE_ID / CONTENTS_API_KEY の CMS から取得する。
 * 読み取り用トークンは cms-client が環境変数 CMS_READ_TOKEN から直接読む。
 */
export const CMS_PUBLIC_URL = process.env.CMS_PUBLIC_URL || undefined;

/**
 * コンテンツを cms-client 経由で取得するかどうか?
 */
export const USE_CMS_CLIENT = CMS_PUBLIC_URL !== undefined;
