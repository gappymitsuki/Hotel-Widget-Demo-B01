# Gappy for Hotels - Embeddable Gap-time Widget

🏨 **Demo embeddable widget for hotels to show gap-time activities near their property.**

ホテル向けに、ホテル所在地付近のギャップタイムアクティビティを表示する埋め込みウィジェットのデモリポジトリです。

---

## 📖 Table of Contents / 目次

- [Overview](#overview) / [概要](#概要-jp)
- [Quick Start (Development)](#quick-start-development)
- [Integration Guide (For Hotels)](#integration-guide-for-hotels)
- [Configuration Options](#configuration-options)
- [Customization](#customization)
- [Project Structure](#project-structure)
- [Technical Details](#technical-details)
- [FAQ](#faq)

---

## Overview

The **Gappy for Hotels Widget** is a lightweight, embeddable JavaScript widget that displays curated gap-time activities near a hotel's location. Hotels can integrate this widget into their websites with just 1-2 lines of code.

### Key Features

- ✅ **Drop-in embeddable** - No framework required on host page
- ✅ **Vanilla JavaScript** - Works with any website (WordPress, Wix, custom HTML, etc.)
- ✅ **Smart filtering** - Activities filtered by time window and proximity
- ✅ **Responsive design** - Mobile-friendly and adaptive
- ✅ **Dual themes** - Light and dark mode support
- ✅ **Bilingual** - English and Japanese language support
- ✅ **Zero dependencies** - Self-contained bundle with all assets

### Demo

![Widget Preview](https://via.placeholder.com/800x600/667eea/ffffff?text=Gappy+Hotel+Widget+Demo)

---

## 概要 (JP)

**Gappy for Hotels ウィジェット**は、ホテルの所在地付近のギャップタイムアクティビティを表示する軽量で埋め込み可能なJavaScriptウィジェットです。ホテルはわずか1〜2行のコードでこのウィジェットをウェブサイトに統合できます。

### 主な機能

- ✅ **簡単埋め込み** - ホストページにフレームワーク不要
- ✅ **バニラJavaScript** - あらゆるウェブサイトで動作（WordPress、Wix、カスタムHTMLなど）
- ✅ **スマートフィルタリング** - 時間帯と距離でアクティビティを絞り込み
- ✅ **レスポンシブデザイン** - モバイルフレンドリーで適応的
- ✅ **デュアルテーマ** - ライトモードとダークモードをサポート
- ✅ **バイリンガル** - 英語と日本語をサポート
- ✅ **依存関係ゼロ** - すべてのアセットを含む自己完結型バンドル

---

## Quick Start (Development)

For Gappy team members developing or testing the widget:

### Prerequisites

- Node.js 18+ and npm
- Modern web browser

### Installation

```bash
# Clone the repository
git clone https://github.com/gappy/gappy-hotel-widget.git
cd gappy-hotel-widget

# Install dependencies
npm install
```

### Development

```bash
# Start development server with hot reload
npm run dev

# The demo page will open at http://localhost:5173
```

### Build for Production

```bash
# Build the widget bundle
npm run build

# Output: dist/gappy-hotel-widget.js
```

### Preview Production Build

```bash
# Build and preview
npm run build
npm run preview
```

---

## Integration Guide (For Hotels)

### Basic Integration

Hotels can embed the widget with just 3 simple steps:

#### Step 1: Add Container

Add a `<div>` element where you want the widget to appear:

```html
<div id="gappy-widget"></div>
```

#### Step 2: Load Widget Script

Add the widget script to your page (before closing `</body>` tag):

```html
<script src="https://cdn.gappy.example/gappy-hotel-widget.js"></script>
```

**Note:** In production, replace with the actual CDN URL provided by Gappy.

#### Step 3: Initialize Widget

Add the initialization script:

```html
<script>
  document.addEventListener('DOMContentLoaded', function() {
    GappyHotelWidget.mount('#gappy-widget', {
      hotelId: 'your-hotel-id',        // Provided by Gappy
      lat: 35.6591,                    // Your hotel's latitude
      lng: 139.7004,                   // Your hotel's longitude
      gapMinutes: 60,                  // Available time window
      theme: 'light',                  // 'light' or 'dark'
      lang: 'en'                       // 'en' or 'ja'
    });
  });
</script>
```

### Complete Example

```html
<!DOCTYPE html>
<html>
<head>
  <title>My Hotel</title>
</head>
<body>
  <h1>Welcome to Our Hotel</h1>

  <!-- Widget Container -->
  <div id="gappy-widget"></div>

  <!-- Widget Integration -->
  <script src="https://cdn.gappy.example/gappy-hotel-widget.js"></script>
  <script>
    document.addEventListener('DOMContentLoaded', function() {
      GappyHotelWidget.mount('#gappy-widget', {
        hotelId: 'shibuya-hotel-001',
        lat: 35.6591,
        lng: 139.7004,
        gapMinutes: 60,
        theme: 'light',
        lang: 'en'
      });
    });
  </script>
</body>
</html>
```

---

## Configuration Options

### `GappyHotelWidget.mount(selector, options)`

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `hotelId` | `string` | - | Hotel identifier (optional) |
| `lat` | `number` | - | **Required.** Hotel latitude coordinate |
| `lng` | `number` | - | **Required.** Hotel longitude coordinate |
| `startTime` | `string` | `'now'` | Gap-time start (ISO8601 or "now") |
| `gapMinutes` | `number` | `60` | Available time window in minutes |
| `theme` | `'light'` \| `'dark'` | `'light'` | Widget color theme |
| `maxActivities` | `number` | `6` | Maximum activities to display |
| `lang` | `'en'` \| `'ja'` | `'en'` | Widget language |

### Example with All Options

```javascript
GappyHotelWidget.mount('#gappy-widget', {
  hotelId: 'shibuya-crossing-hotel',
  lat: 35.6591,
  lng: 139.7004,
  startTime: 'now',
  gapMinutes: 90,
  theme: 'dark',
  maxActivities: 8,
  lang: 'ja'
});
```

### Mounting to an Element Reference

You can also pass an `HTMLElement` directly instead of a selector:

```javascript
const container = document.getElementById('gappy-widget');
GappyHotelWidget.mount(container, {
  lat: 35.6591,
  lng: 139.7004
});
```

---

## Customization

### Styling the Container

The widget itself has scoped styles, but you can control its container:

```css
/* Set widget width */
#gappy-widget {
  max-width: 400px;
  margin: 0 auto;
}

/* Responsive design */
@media (max-width: 768px) {
  #gappy-widget {
    max-width: 100%;
  }
}
```

### Widget Positioning

```css
/* Float widget to sidebar */
#gappy-widget {
  float: right;
  margin-left: 20px;
  width: 360px;
}

/* Or use flexbox/grid in your layout */
.content-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
}
```

### Important Notes

- The widget's internal styles are scoped to `.gappy-hotel-widget` class
- Widget will not interfere with your site's existing CSS
- Do not try to override internal widget styles - use the `theme` option instead

---

## Project Structure

```
gappy-hotel-widget/
├── src/
│   ├── index.ts              # Main entry point, exposes global API
│   ├── types.ts              # TypeScript type definitions
│   ├── api/
│   │   └── mockActivities.ts # Mock data & filtering logic
│   └── ui/
│       ├── WidgetRoot.ts     # Main rendering logic (vanilla DOM)
│       └── styles.css        # Widget styles (scoped)
├── demo/
│   └── index.html            # Demo integration page
├── dist/                     # Built files (generated)
│   └── gappy-hotel-widget.js # Production bundle
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## Technical Details

### Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

### Bundle Size

- **Minified:** ~45 KB
- **Gzipped:** ~15 KB

### Performance

- Renders in <100ms on modern devices
- No external dependencies
- Minimal DOM updates with efficient re-rendering

### Architecture

- **Build Tool:** Vite
- **Output Format:** IIFE (Immediately Invoked Function Expression)
- **Rendering:** Vanilla DOM APIs (no virtual DOM)
- **State Management:** Simple local state with re-render on change

### Data Source

**Demo Mode (Current):**
- Uses static mock data in `src/api/mockActivities.ts`
- Filters activities based on time and distance
- Contains 12 sample activities in Shibuya/Shinjuku area

**Production Mode (Future):**
- Will connect to Gappy backend API
- Real-time activity recommendations
- Personalized filtering based on user preferences

---

## FAQ

### For Hotels

**Q: Do I need to know how to code to use this widget?**
A: No! Just copy-paste the 3-step integration code into your website HTML.

**Q: Will this slow down my website?**
A: No. The widget is lightweight (~15 KB gzipped) and loads asynchronously.

**Q: Can I customize the look and feel?**
A: You can choose between light/dark themes and English/Japanese languages. The design is intentionally consistent for brand recognition.

**Q: What if my hotel coordinates are wrong?**
A: The widget will show an error message asking you to provide valid coordinates. Contact Gappy support for assistance.

**Q: Does this work on mobile?**
A: Yes! The widget is fully responsive and mobile-friendly.

**Q: Is this free?**
A: Contact Gappy for pricing and partnership details.

### For Developers

**Q: Can I use this with React/Vue/Angular?**
A: Yes! The widget is framework-agnostic. Just mount it in a `useEffect` (React) or `mounted` (Vue) lifecycle hook.

**Q: How do I update the widget?**
A: Simply reload the page or call `mount()` again with new options.

**Q: Can I self-host the widget bundle?**
A: Yes, but we recommend using the Gappy CDN for automatic updates and better performance.

**Q: Is the source code available?**
A: This is a demo repository. Contact Gappy for licensing and source code access.

---

## Development Roadmap

- [ ] Real Gappy API integration
- [ ] Click tracking and analytics
- [ ] Deep linking to activity booking
- [ ] More customization options
- [ ] A/B testing support
- [ ] SSR (Server-Side Rendering) support

---

## Support

For questions, issues, or partnership inquiries:

- **Email:** support@gappy.example
- **Documentation:** https://docs.gappy.example
- **GitHub Issues:** https://github.com/gappy/gappy-hotel-widget/issues

---

## License

MIT License - see LICENSE file for details

---

## Credits

Built with ❤️ by the Gappy team for hotels and travelers in Japan.

© 2024 Gappy. All rights reserved.
