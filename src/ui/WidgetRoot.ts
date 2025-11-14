/**
 * Widget Root - Vanilla DOM rendering logic
 * ウィジェットルート - バニラDOM描画ロジック
 *
 * This uses pure DOM APIs (no framework required on host page)
 * これは純粋なDOM APIを使用します（ホストページにフレームワークは不要）
 */

import type {
  GappyHotelWidgetMountOptions,
  MockActivity,
  TimeOfDay
} from '../types';
import {
  findGapTimeActivities,
  getActivityDistance
} from '../api/mockActivities';

/**
 * Category icon/emoji mapping
 * カテゴリアイコン/絵文字マッピング
 */
const CATEGORY_ICONS: Record<string, string> = {
  Food: '🍜',
  Nightlife: '🍻',
  Culture: '⛩️',
  Shopping: '🛍️',
  Relax: '🧘',
  HiddenGem: '💎'
};

/**
 * Translations for UI elements
 * UI要素の翻訳
 */
const TRANSLATIONS = {
  en: {
    header: 'Gap-time Activities Near You',
    subheader: 'Perfect for the next',
    minutes: 'minutes',
    timeWindowLabel: 'Time available:',
    timeOfDayLabel: 'When:',
    noResults: 'No activities found',
    noResultsDesc: 'Try adjusting your time window or check back later.',
    poweredBy: 'Powered by Gappy',
    errorTitle: 'Configuration Error',
    errorMissingCoords: 'Hotel coordinates (lat/lng) are required to show activities.',
    duration: 'Duration',
    timeWindows: {
      30: '30 min',
      60: '1 hour',
      90: '90 min',
      120: '2 hours'
    },
    timeOfDay: {
      all: 'Any time',
      Morning: 'Morning',
      Afternoon: 'Afternoon',
      Evening: 'Evening',
      LateNight: 'Late night'
    }
  },
  ja: {
    header: '近くのギャップタイムアクティビティ',
    subheader: '次の',
    minutes: '分に最適',
    timeWindowLabel: '利用可能時間：',
    timeOfDayLabel: '時間帯：',
    noResults: 'アクティビティが見つかりません',
    noResultsDesc: '時間帯を調整するか、後でもう一度確認してください。',
    poweredBy: 'Powered by Gappy',
    errorTitle: '設定エラー',
    errorMissingCoords: 'アクティビティを表示するにはホテルの座標（lat/lng）が必要です。',
    duration: '所要時間',
    timeWindows: {
      30: '30分',
      60: '1時間',
      90: '90分',
      120: '2時間'
    },
    timeOfDay: {
      all: 'いつでも',
      Morning: '朝',
      Afternoon: '午後',
      Evening: '夕方',
      LateNight: '夜'
    }
  }
};

/**
 * Main widget rendering function
 * メインウィジェット描画関数
 *
 * @param container - Target DOM element
 * @param options - Widget configuration
 */
export function renderHotelWidget(
  container: HTMLElement,
  options: GappyHotelWidgetMountOptions
): void {
  // Clear container / コンテナをクリア
  container.innerHTML = '';

  // Set default options / デフォルトオプションを設定
  const config = {
    hotelId: options.hotelId || 'demo-hotel',
    lat: options.lat,
    lng: options.lng,
    gapMinutes: options.gapMinutes || 60,
    theme: options.theme || 'light',
    maxActivities: options.maxActivities || 6,
    lang: options.lang || 'en'
  };

  const t = TRANSLATIONS[config.lang];

  // Create root widget element / ルートウィジェット要素を作成
  const root = document.createElement('div');
  root.className = `gappy-hotel-widget gappy-theme-${config.theme}`;

  // Check for required coordinates / 必須座標をチェック
  if (config.lat === undefined || config.lng === undefined) {
    root.innerHTML = `
      <div class="gappy-error">
        <div class="gappy-error-icon">⚠️</div>
        <div class="gappy-error-title">${t.errorTitle}</div>
        <div class="gappy-error-message">${t.errorMissingCoords}</div>
      </div>
    `;
    container.appendChild(root);
    return;
  }

  // Widget state / ウィジェット状態
  let currentGapMinutes = config.gapMinutes;
  let currentTimeOfDay: TimeOfDay | undefined = undefined;

  // Render function / 描画関数
  const render = () => {
    // Find matching activities / マッチするアクティビティを検索
    const activities = findGapTimeActivities({
      hotelLat: config.lat!,
      hotelLng: config.lng!,
      gapMinutes: currentGapMinutes,
      timeOfDay: currentTimeOfDay,
      maxActivities: config.maxActivities
    });

    // Build widget HTML / ウィジェットHTMLを構築
    root.innerHTML = `
      <div class="gappy-header">
        <div class="gappy-header-title">${t.header}</div>
        <div class="gappy-header-subtitle">
          ${t.subheader} ${currentGapMinutes} ${t.minutes}
        </div>
      </div>

      <div class="gappy-filters">
        <div class="gappy-filter-group">
          <label class="gappy-filter-label">${t.timeWindowLabel}</label>
          <div class="gappy-filter-chips" data-filter="time">
            ${[30, 60, 90, 120]
              .map(
                minutes => `
              <button
                class="gappy-chip ${currentGapMinutes === minutes ? 'gappy-chip-active' : ''}"
                data-value="${minutes}"
              >
                ${t.timeWindows[minutes as keyof typeof t.timeWindows]}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="gappy-filter-group">
          <label class="gappy-filter-label">${t.timeOfDayLabel}</label>
          <div class="gappy-filter-chips" data-filter="timeOfDay">
            ${['all', 'Morning', 'Afternoon', 'Evening', 'LateNight']
              .map(
                time => `
              <button
                class="gappy-chip ${
                  (time === 'all' && !currentTimeOfDay) ||
                  currentTimeOfDay === time
                    ? 'gappy-chip-active'
                    : ''
                }"
                data-value="${time}"
              >
                ${t.timeOfDay[time as keyof typeof t.timeOfDay]}
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </div>

      <div class="gappy-activities">
        ${
          activities.length === 0
            ? `
          <div class="gappy-no-results">
            <div class="gappy-no-results-icon">🔍</div>
            <div class="gappy-no-results-title">${t.noResults}</div>
            <div class="gappy-no-results-desc">${t.noResultsDesc}</div>
          </div>
        `
            : activities.map(activity => createActivityCard(activity, config.lat!, config.lng!)).join('')
        }
      </div>

      <div class="gappy-footer">
        <span class="gappy-footer-text">${t.poweredBy}</span>
        <span class="gappy-footer-badge">DEMO</span>
      </div>
    `;

    // Attach event listeners to filter chips / フィルタチップにイベントリスナーを追加
    attachFilterListeners(root, render);
  };

  // Attach filter event listeners / フィルタイベントリスナーを追加
  const attachFilterListeners = (
    root: HTMLElement,
    renderFn: () => void
  ) => {
    // Time window filter / 時間枠フィルタ
    const timeChips = root.querySelector('[data-filter="time"]');
    if (timeChips) {
      timeChips.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        if (target.classList.contains('gappy-chip')) {
          const value = target.getAttribute('data-value');
          if (value) {
            currentGapMinutes = parseInt(value, 10);
            renderFn();
          }
        }
      });
    }

    // Time of day filter / 時間帯フィルタ
    const timeOfDayChips = root.querySelector('[data-filter="timeOfDay"]');
    if (timeOfDayChips) {
      timeOfDayChips.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        if (target.classList.contains('gappy-chip')) {
          const value = target.getAttribute('data-value');
          if (value === 'all') {
            currentTimeOfDay = undefined;
          } else {
            currentTimeOfDay = value as TimeOfDay;
          }
          renderFn();
        }
      });
    }
  };

  // Initial render / 初期描画
  render();

  // Append to container / コンテナに追加
  container.appendChild(root);
}

/**
 * Create activity card HTML
 * アクティビティカードHTMLを作成
 */
function createActivityCard(
  activity: MockActivity,
  hotelLat: number,
  hotelLng: number
): string {
  const distance = getActivityDistance(activity, hotelLat, hotelLng);
  const icon = CATEGORY_ICONS[activity.category] || '📍';
  const durationText =
    activity.minDurationMinutes === activity.maxDurationMinutes
      ? `${activity.minDurationMinutes} min`
      : `${activity.minDurationMinutes}-${activity.maxDurationMinutes} min`;

  return `
    <div class="gappy-activity-card">
      <div class="gappy-activity-header">
        <span class="gappy-activity-icon">${icon}</span>
        <span class="gappy-activity-category">${activity.category}</span>
      </div>
      <div class="gappy-activity-title">${activity.title}</div>
      <div class="gappy-activity-description">${activity.description}</div>
      <div class="gappy-activity-meta">
        <span class="gappy-activity-duration">
          ⏱️ ${durationText}
        </span>
        <span class="gappy-activity-distance">
          📍 ${distance}
        </span>
      </div>
    </div>
  `;
}
