/**
 * Core type definitions for Gappy Hotel Widget
 * ギャッピーホテルウィジェットのコア型定義
 */

// Activity category types / アクティビティカテゴリタイプ
export type ActivityCategory =
  | "Food"
  | "Nightlife"
  | "Culture"
  | "Shopping"
  | "Relax"
  | "HiddenGem";

// Time of day classification / 時間帯分類
export type TimeOfDay = "Morning" | "Afternoon" | "Evening" | "LateNight";

// Theme options / テーマオプション
export type WidgetTheme = "light" | "dark";

// Language options / 言語オプション
export type WidgetLanguage = "en" | "ja";

/**
 * Activity data structure
 * アクティビティデータ構造
 */
export interface MockActivity {
  id: string;
  title: string;
  description: string;
  lat: number;
  lng: number;
  minDurationMinutes: number;
  maxDurationMinutes: number;
  category: ActivityCategory;
  recommendedTimeOfDay: TimeOfDay;
}

/**
 * Widget mount configuration options
 * ウィジェットマウント設定オプション
 */
export interface GappyHotelWidgetMountOptions {
  /** Hotel identifier (optional) / ホテル識別子（オプション） */
  hotelId?: string;

  /** Hotel latitude / ホテルの緯度 */
  lat?: number;

  /** Hotel longitude / ホテルの経度 */
  lng?: number;

  /** Gap-time start time (ISO8601 or "now") / ギャップタイム開始時刻 */
  startTime?: string;

  /** Available gap time in minutes / 利用可能なギャップタイム（分） */
  gapMinutes?: number;

  /** Widget theme / ウィジェットテーマ */
  theme?: WidgetTheme;

  /** Maximum number of activities to display / 表示する最大アクティビティ数 */
  maxActivities?: number;

  /** Widget language / ウィジェット言語 */
  lang?: WidgetLanguage;
}

/**
 * Parameters for filtering activities
 * アクティビティフィルタリングパラメータ
 */
export interface FilterParams {
  hotelLat: number;
  hotelLng: number;
  gapMinutes: number;
  timeOfDay?: TimeOfDay;
  maxActivities?: number;
}

/**
 * Widget API exposed globally
 * グローバルに公開されるウィジェットAPI
 */
export interface GappyHotelWidgetApi {
  /**
   * Mount the widget to a DOM element
   * ウィジェットをDOM要素にマウント
   *
   * @param selectorOrElement - CSS selector string or HTMLElement
   * @param options - Configuration options
   */
  mount(
    selectorOrElement: string | HTMLElement,
    options?: GappyHotelWidgetMountOptions
  ): void;
}

/**
 * Global window interface extension
 * グローバルwindowインターフェース拡張
 */
declare global {
  interface Window {
    GappyHotelWidget: GappyHotelWidgetApi;
  }
}

export {};
