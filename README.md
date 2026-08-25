# Canadian Live IPTV Player 🍁

A modern, fully-featured IPTV player for Canadian English specialty TV networks with integrated EPG guide, legal stream support, and comprehensive filtering capabilities.

## Features

- **Live TV Streaming**: 100% legal Canadian English specialty TV networks
- **EPG Guide**: Full Electronic Program Guide with timeline view
- **Year-Based Filtering**: Browse EPG data from 2005 to 2013
- **iptv-org Integration**: Real-time stream URLs from iptv-org database
- **Advanced Search**: Filter channels by genre, language, and availability
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Dark/Light Mode**: Toggle between dark and light themes
- **Favorites**: Save and organize favorite channels
- **Channel Quality**: Stream quality selection (adaptive bitrate available)

## Supported Canadian Networks

- Specialty TV (Bell Media, Shaw Media, Rogers Media)
- CTV Networks
- Global Network
- CBC/Radio-Canada
- Corus Entertainment
- Documentary channels
- Sports channels
- Entertainment channels
- And more...

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS + Shadcn UI
- **Video Player**: HLS.js + Video.js
- **EPG Data**: XML-based EPG with filtering
- **Backend**: Node.js + Express (Optional API)
- **Database**: SQLite (local EPG cache)

## Project Structure

```
canadian-iptv-player/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Player/
│   │   │   ├── VideoPlayer.tsx
│   │   │   ├── Controls.tsx
│   │   │   └── QualitySelector.tsx
│   │   ├── EPG/
│   │   │   ├── EPGGuide.tsx
│   │   │   ├── EPGTimeline.tsx
│   │   │   ├── EPGFilter.tsx
│   │   │   └── EventCard.tsx
│   │   ├── Sidebar/
│   │   │   ├── ChannelList.tsx
│   │   │   ├── ChannelSearch.tsx
│   │   │   └── FavoritesPanel.tsx
│   │   ├── Header/
│   │   │   ├── Navigation.tsx
│   │   │   └── ThemeToggle.tsx
│   │   └── Layout/
│   │       └── MainLayout.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Player.tsx
│   │   ├── EPGGuide.tsx
│   │   └── Settings.tsx
│   ├── store/
│   │   ├── slices/
│   │   │   ├── channelSlice.ts
│   │   │   ├── epgSlice.ts
│   │   │   ├── playerSlice.ts
│   │   │   └── uiSlice.ts
│   │   └── index.ts
│   ├── services/
│   │   ├── iptvOrgService.ts
│   │   ├── epgService.ts
│   │   ├── channelService.ts
│   │   └── streamService.ts
│   ├── utils/
│   │   ├── parseM3U.ts
│   │   ├── parseXML.ts
│   │   ├── dateUtils.ts
│   │   └── filterUtils.ts
│   ├── hooks/
│   │   ├── useChannel.ts
│   │   ├── useEPG.ts
│   │   └── usePlayer.ts
│   ├── types/
│   │   ├── channel.ts
│   │   ├── epg.ts
│   │   ├── stream.ts
│   │   └── index.ts
│   ├── styles/
│   │   ├── globals.css
│   │   └── theme.css
│   ├── App.tsx
│   └── index.tsx
├── server/
│   ├── routes/
│   │   ├── channels.ts
│   │   ├── epg.ts
│   │   └── streams.ts
│   ├── controllers/
│   │   ├── channelController.ts
│   │   ├── epgController.ts
│   │   └── streamController.ts
│   ├── middleware/
│   │   ├── auth.ts
│   │   └── errorHandler.ts
│   ├── database/
│   │   ├── schema.sql
│   │   └── db.ts
│   └── index.ts
├── public/
│   └── epg/
│       ├── ca_epg_2005.xml
│       ├── ca_epg_2006.xml
│       ├── ...
│       └── ca_epg_2013.xml
├── data/
│   ├── canadian_networks.json
│   └── iptv_org_feeds.json
├── tests/
│   ├── components/
│   ├── services/
│   ├── utils/
│   └── setup.ts
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## Installation

### Prerequisites

- Node.js 16+ 
- npm or yarn
- Git

### Setup

```bash
# Clone the repository
git clone https://github.com/papicef463-afk/canadian-iptv-player.git
cd canadian-iptv-player

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

## Environment Variables

```env
VITE_API_URL=http://localhost:3001
VITE_IPTV_ORG_API=https://iptv-org.github.io/api
VITE_ENABLE_LOCAL_STREAMS=true
NODE_ENV=development
```

## Usage

### Basic Navigation

1. **Home Page**: Browse all Canadian TV channels
2. **Live Player**: Click on a channel to watch live
3. **EPG Guide**: View program schedules and filter by date/year
4. **Favorites**: Save channels for quick access

### EPG Filtering

- Filter by year (2005-2013)
- Filter by date range
- Filter by channel
- Search by program name
- Filter by genre/category

### Stream Quality

- Auto (adaptive bitrate)
- HD (1080p)
- Full HD (720p)
- SD (480p)
- Mobile (360p)

## API Integration

### iptv-org Integration

The application integrates with the official iptv-org project:

- **Channel Database**: Real-time channel list with metadata
- **Stream URLs**: Current working stream URLs for Canadian networks
- **Logo & Metadata**: Channel logos and program information
- **Updates**: Automatic updates to stream availability

```typescript
// Example: Fetching channels from iptv-org
import { getCanadianChannels } from '@/services/iptvOrgService';

const channels = await getCanadianChannels();
```

## Local Stream Support

Add your own M3U or XMLTV files:

```json
{
  "channels": [
    {
      "id": "ctv",
      "name": "CTV",
      "url": "http://example.com/stream.m3u8",
      "logo": "http://example.com/ctv.png",
      "country": "CA",
      "language": "en"
    }
  ]
}
```

## EPG Data (2005-2013)

EPG data is provided in XMLTV format for historical browsing:

```xml
<tv>
  <channel id="ctv">
    <display-name>CTV</display-name>
  </channel>
  <programme start="20050101200000 -0500" stop="20050101210000 -0500" channel="ctv">
    <title>Program Name</title>
    <desc>Program Description</desc>
    <category>Drama</category>
  </programme>
</tv>
```

## Features in Detail

### Video Player
- HLS/DASH stream support
- Adaptive bitrate streaming
- Fullscreen mode
- Keyboard shortcuts (Space, F, M, C, etc.)
- Subtitles support
- Picture-in-picture mode

### EPG Timeline View
- Visual timeline of programs
- Click to view details
- Sync with current time
- Navigate between days
- Year selector (2005-2013)

### Channel Management
- Search by name or language
- Filter by type (Sports, News, Entertainment, etc.)
- Sort by popularity or alphabetically
- Add/remove favorites
- View channel information

### Settings
- Video quality preferences
- EPG update frequency
- Theme preference
- Language selection
- Subtitle preferences

## Legal & Compliance

This application uses only legal, publicly available streams:

- All streams are from official broadcaster websites or iptv-org's verified sources
- No copyrighted content is stored locally
- Streams are accessed via public APIs
- All integrations respect terms of service
- Canadian broadcast regulations compliance

**Note**: Always ensure you have proper rights to access content in your region.

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Roadmap

- [ ] Multi-language support
- [ ] Recording capabilities
- [ ] DVR functionality
- [ ] Cloud sync for favorites
- [ ] Mobile app (React Native)
- [ ] Chromecast support
- [ ] Apple TV app
- [ ] More international channels
- [ ] Advanced search filters
- [ ] Program recommendations

## License

MIT License - see LICENSE file for details

## Support

For issues, questions, or suggestions:
- GitHub Issues: [Create an issue](https://github.com/papicef463-afk/canadian-iptv-player/issues)
- Discussions: [Join discussions](https://github.com/papicef463-afk/canadian-iptv-player/discussions)
- Email: support@canadianiptv.dev

## Acknowledgments

- [iptv-org](https://github.com/iptv-org/iptv) - Stream URLs and channel metadata
- [Video.js](https://videojs.com/) - Video player library
- [React](https://react.dev/) - UI framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- Canadian broadcasters and content providers

## Disclaimer

This application is for educational purposes and legal stream viewing only. Users are responsible for ensuring compliance with their local regulations and broadcaster terms of service.

---

Made with ❤️ for Canadian IPTV enthusiasts
