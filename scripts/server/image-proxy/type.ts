/**
 * Astro Integration [Image Proxy] のオプション
 */
export interface ImageProxyOptions {
  /**
   * @default 3
   */
  retry?: number;

  /**
   * @default 30000
   */
  timeout?: number;

  /**
   * cms-client が配信する画像の origin (例: `https://cms.example.com`).
   *
   * CMS は画像の取得に認証を要求する. この origin への画像の取得は, cms-client の
   * `fetchImage` に任せる. 未設定の場合は扱わない.
   */
  cmsOrigin?: string | undefined;
}

/**
 * Astro Integration [Image Proxy] のオプションを固定化したもの (内部利用用)
 */
export type FixedImageProxyOptions = Required<
  Omit<ImageProxyOptions, "cmsOrigin">
> &
  Pick<ImageProxyOptions, "cmsOrigin">;

/**
 * デフォルトのリトライ回数
 */
const DEFAULT_RETRY = 3;

/**
 * デフォルトのタイムアウト時間 (ms)
 */
const DEFAULT_TIMEOUT = 5 * 60 * 1000; // 5 min

/**
 * デフォルトのオプション
 */
export const defaultOption = Object.freeze({
  retry: DEFAULT_RETRY,
  timeout: DEFAULT_TIMEOUT,
} satisfies FixedImageProxyOptions);

/**
 * 処理中に自明なエラーが発生している場合に投げるエラー.
 * レスポンスで 400 系のステータスを返すべきかどうかの判断として利用する.
 */
export class ClientError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = "ClientError";
  }
}
