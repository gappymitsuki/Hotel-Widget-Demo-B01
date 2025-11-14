/**
 * Gappy Hotel Widget - Main Entry Point
 * ギャッピーホテルウィジェット - メインエントリーポイント
 *
 * This file exposes the global `window.GappyHotelWidget` API
 * that hotel websites can use to embed the widget.
 *
 * このファイルは、ホテルウェブサイトがウィジェットを埋め込むために
 * 使用できるグローバル`window.GappyHotelWidget` APIを公開します。
 *
 * Usage / 使用方法:
 * ```html
 * <script src="gappy-hotel-widget.js"></script>
 * <script>
 *   GappyHotelWidget.mount('#container', {
 *     lat: 35.6591,
 *     lng: 139.7004,
 *     gapMinutes: 60
 *   });
 * </script>
 * ```
 */

import type {
  GappyHotelWidgetApi,
  GappyHotelWidgetMountOptions
} from './types';
import { renderHotelWidget } from './ui/WidgetRoot';

// Import styles (will be bundled by Vite)
// スタイルをインポート（Viteによってバンドルされます）
import './ui/styles.css';

/**
 * Main widget API implementation
 * メインウィジェットAPI実装
 */
const GappyHotelWidget: GappyHotelWidgetApi = {
  /**
   * Mount the widget to a DOM element
   * ウィジェットをDOM要素にマウント
   *
   * @param selectorOrElement - CSS selector string or HTMLElement
   * @param options - Widget configuration options
   */
  mount(
    selectorOrElement: string | HTMLElement,
    options: GappyHotelWidgetMountOptions = {}
  ): void {
    // Resolve the target container element
    // ターゲットコンテナ要素を解決
    let container: HTMLElement | null;

    if (typeof selectorOrElement === 'string') {
      container = document.querySelector<HTMLElement>(selectorOrElement);
      if (!container) {
        console.error(
          `[GappyHotelWidget] Element not found: ${selectorOrElement}`
        );
        return;
      }
    } else if (selectorOrElement instanceof HTMLElement) {
      container = selectorOrElement;
    } else {
      console.error(
        '[GappyHotelWidget] Invalid container: must be a CSS selector or HTMLElement'
      );
      return;
    }

    // Render the widget
    // ウィジェットを描画
    try {
      renderHotelWidget(container, options);
    } catch (error) {
      console.error('[GappyHotelWidget] Failed to mount widget:', error);
      container.innerHTML = `
        <div style="
          padding: 24px;
          text-align: center;
          color: #dc3545;
          border: 2px solid #dc3545;
          border-radius: 8px;
          font-family: sans-serif;
        ">
          <strong>Widget Error</strong><br>
          Failed to load Gappy Hotel Widget. Check console for details.
        </div>
      `;
    }
  }
};

// Expose API to global window object
// グローバルwindowオブジェクトにAPIを公開
if (typeof window !== 'undefined') {
  window.GappyHotelWidget = GappyHotelWidget;
}

// Also export for potential module usage
// モジュール使用の可能性のためにエクスポート
export default GappyHotelWidget;
export { renderHotelWidget };
export type * from './types';
