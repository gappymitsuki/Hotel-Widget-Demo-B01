/**
 * Mock Activities Database and Filtering Logic
 * モックアクティビティデータベースとフィルタリングロジック
 *
 * In production, this would be replaced by API calls to Gappy backend
 * 本番環境では、GappyバックエンドへのAPI呼び出しに置き換えられます
 */

import type { MockActivity, FilterParams } from '../types';

/**
 * Mock activities database - realistic Shibuya/Shinjuku area activities
 * モックアクティビティデータベース - 渋谷/新宿エリアのリアルなアクティビティ
 */
export const MOCK_ACTIVITIES: MockActivity[] = [
  {
    id: 'act-001',
    title: 'Shibuya Crossing Photo Experience',
    description: 'Capture the iconic scramble crossing from the best viewpoint at Starbucks. Perfect for Instagram-worthy shots.',
    lat: 35.6595,
    lng: 139.7004,
    minDurationMinutes: 20,
    maxDurationMinutes: 45,
    category: 'Culture',
    recommendedTimeOfDay: 'Afternoon'
  },
  {
    id: 'act-002',
    title: 'Nonbei Yokocho Bar Alley',
    description: 'Explore tiny traditional bars in this atmospheric alleyway. Experience authentic Tokyo nightlife.',
    lat: 35.6580,
    lng: 139.7016,
    minDurationMinutes: 45,
    maxDurationMinutes: 90,
    category: 'Nightlife',
    recommendedTimeOfDay: 'Evening'
  },
  {
    id: 'act-003',
    title: 'Meiji Shrine Morning Walk',
    description: 'Peaceful stroll through sacred forest grounds. Witness traditional Shinto ceremonies.',
    lat: 35.6764,
    lng: 139.6993,
    minDurationMinutes: 30,
    maxDurationMinutes: 60,
    category: 'Culture',
    recommendedTimeOfDay: 'Morning'
  },
  {
    id: 'act-004',
    title: 'Ichiran Ramen Quick Meal',
    description: 'Famous solo-dining ramen experience. Perfect for a quick, delicious meal between activities.',
    lat: 35.6617,
    lng: 139.7006,
    minDurationMinutes: 25,
    maxDurationMinutes: 40,
    category: 'Food',
    recommendedTimeOfDay: 'Afternoon'
  },
  {
    id: 'act-005',
    title: 'Takeshita Street Shopping',
    description: 'Colorful Harajuku fashion street with unique boutiques, crepes, and youth culture.',
    lat: 35.6702,
    lng: 139.7027,
    minDurationMinutes: 40,
    maxDurationMinutes: 90,
    category: 'Shopping',
    recommendedTimeOfDay: 'Afternoon'
  },
  {
    id: 'act-006',
    title: 'Golden Gai Night Tour',
    description: 'Tiny bar-hopping in Shinjuku\'s most atmospheric district. 200+ micro-bars in narrow alleys.',
    lat: 35.6938,
    lng: 139.7044,
    minDurationMinutes: 60,
    maxDurationMinutes: 120,
    category: 'Nightlife',
    recommendedTimeOfDay: 'LateNight'
  },
  {
    id: 'act-007',
    title: 'Cat Cafe Relaxation',
    description: 'Unwind with friendly cats in a cozy atmosphere. Drinks included, perfect for animal lovers.',
    lat: 35.6627,
    lng: 139.7010,
    minDurationMinutes: 30,
    maxDurationMinutes: 60,
    category: 'Relax',
    recommendedTimeOfDay: 'Afternoon'
  },
  {
    id: 'act-008',
    title: 'Omoide Yokocho Food Alley',
    description: 'Post-war era yakitori alley with authentic grilled skewers and local atmosphere.',
    lat: 35.6917,
    lng: 139.7009,
    minDurationMinutes: 35,
    maxDurationMinutes: 60,
    category: 'Food',
    recommendedTimeOfDay: 'Evening'
  },
  {
    id: 'act-009',
    title: 'Yoyogi Park Picnic',
    description: 'Spacious urban park perfect for relaxing. Often features street performers and events.',
    lat: 35.6719,
    lng: 139.6961,
    minDurationMinutes: 30,
    maxDurationMinutes: 90,
    category: 'Relax',
    recommendedTimeOfDay: 'Morning'
  },
  {
    id: 'act-010',
    title: 'Shimokitazawa Vintage Shops',
    description: 'Hidden gem neighborhood with vintage clothing, indie cafes, and bohemian vibes.',
    lat: 35.6614,
    lng: 139.6680,
    minDurationMinutes: 50,
    maxDurationMinutes: 120,
    category: 'HiddenGem',
    recommendedTimeOfDay: 'Afternoon'
  },
  {
    id: 'act-011',
    title: 'Tokyo Metropolitan Building Observatory',
    description: 'Free observation deck with panoramic city views. See Mt. Fuji on clear days.',
    lat: 35.6896,
    lng: 139.6917,
    minDurationMinutes: 25,
    maxDurationMinutes: 50,
    category: 'Culture',
    recommendedTimeOfDay: 'Evening'
  },
  {
    id: 'act-012',
    title: 'Don Quijote Night Shopping',
    description: 'Multi-floor discount store with everything imaginable. Open 24/7, uniquely Japanese experience.',
    lat: 35.6591,
    lng: 139.7005,
    minDurationMinutes: 30,
    maxDurationMinutes: 75,
    category: 'Shopping',
    recommendedTimeOfDay: 'LateNight'
  }
];

/**
 * Calculate approximate distance using simple lat/lng difference
 * シンプルな緯度経度差分を使用した近似距離計算
 *
 * Note: This is a simplified calculation for demo purposes
 * In production, use proper Haversine formula or real distance API
 * 注：これはデモ目的の簡略化された計算です
 */
function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  // Rough approximation: 1 degree ≈ 111km at Tokyo latitude
  // At 35°N latitude, 1 degree longitude ≈ 91km
  const latDiff = Math.abs(lat1 - lat2) * 111;
  const lngDiff = Math.abs(lng1 - lng2) * 91;
  return Math.sqrt(latDiff * latDiff + lngDiff * lngDiff);
}

/**
 * Convert distance to human-readable format with walk time estimate
 * 距離を徒歩時間推定を含む人間が読める形式に変換
 */
export function formatDistance(distanceKm: number): string {
  if (distanceKm < 0.5) {
    const walkMinutes = Math.ceil(distanceKm * 15); // ~4km/h walking speed
    return `${Math.round(distanceKm * 1000)}m • ${walkMinutes} min walk`;
  } else if (distanceKm < 2) {
    const walkMinutes = Math.ceil(distanceKm * 15);
    return `${distanceKm.toFixed(1)}km • ${walkMinutes} min walk`;
  } else {
    return `${distanceKm.toFixed(1)}km • train recommended`;
  }
}

/**
 * Filter and sort activities based on gap-time parameters
 * ギャップタイムパラメータに基づいてアクティビティをフィルタリングおよびソート
 *
 * @param params - Filtering parameters
 * @returns Sorted array of matching activities
 */
export function findGapTimeActivities(params: FilterParams): MockActivity[] {
  const {
    hotelLat,
    hotelLng,
    gapMinutes,
    timeOfDay,
    maxActivities = 6
  } = params;

  // Step 1: Filter activities that fit the time window
  // ステップ1: 時間枠に合うアクティビティをフィルタリング
  // Allow some flexibility: activity should fit within gapMinutes ± 15 min margin
  let filtered = MOCK_ACTIVITIES.filter(activity => {
    const fitsTimeWindow =
      activity.minDurationMinutes <= gapMinutes + 15 &&
      activity.maxDurationMinutes >= gapMinutes - 15;

    return fitsTimeWindow;
  });

  // Step 2: Filter by time of day if specified
  // ステップ2: 時間帯が指定されている場合はフィルタリング
  if (timeOfDay) {
    filtered = filtered.filter(
      activity => activity.recommendedTimeOfDay === timeOfDay
    );
  }

  // Step 3: Calculate distances and add to results
  // ステップ3: 距離を計算して結果に追加
  const withDistances = filtered.map(activity => ({
    activity,
    distance: calculateDistance(
      hotelLat,
      hotelLng,
      activity.lat,
      activity.lng
    )
  }));

  // Step 4: Sort by distance (nearest first)
  // ステップ4: 距離でソート（最も近いものを最初に）
  withDistances.sort((a, b) => a.distance - b.distance);

  // Step 5: Return top N activities
  // ステップ5: 上位N件のアクティビティを返す
  return withDistances
    .slice(0, maxActivities)
    .map(item => item.activity);
}

/**
 * Get formatted distance for an activity from hotel location
 * ホテル所在地からのアクティビティの整形済み距離を取得
 */
export function getActivityDistance(
  activity: MockActivity,
  hotelLat: number,
  hotelLng: number
): string {
  const distance = calculateDistance(
    hotelLat,
    hotelLng,
    activity.lat,
    activity.lng
  );
  return formatDistance(distance);
}
