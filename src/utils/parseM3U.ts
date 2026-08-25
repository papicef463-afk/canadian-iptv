/**
 * Parse M3U playlist format
 */
export function parseM3U(content: string): Array<{
  name: string
  url: string
  logo?: string
  category?: string
  tvg_id?: string
}> {
  const lines = content.split('\n')
  const channels = []
  let currentChannel = {}

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()

    if (line.startsWith('#EXTINF:')) {
      const extinf = line.substring('#EXTINF:'.length)
      const [meta, name] = extinf.split(',')

      currentChannel = {
        name: name?.trim() || '',
      }

      // Parse attributes
      const logoMatch = meta.match(/tvg-logo="([^"]*)"/)
      const idMatch = meta.match(/tvg-id="([^"]*)"/)
      const groupMatch = meta.match(/group-title="([^"]*)"/)

      if (logoMatch) currentChannel.logo = logoMatch[1]
      if (idMatch) currentChannel.tvg_id = idMatch[1]
      if (groupMatch) currentChannel.category = groupMatch[1]
    } else if (line && !line.startsWith('#') && currentChannel.name) {
      currentChannel.url = line
      channels.push(currentChannel)
      currentChannel = {}
    }
  }

  return channels
}

/**
 * Convert channels to M3U format
 */
export function toM3U(
  channels: Array<{
    name: string
    url: string
    logo?: string
    category?: string
    tvg_id?: string
  }>
): string {
  let m3u = '#EXTM3U x-tvg-url=""\n'

  channels.forEach((ch) => {
    const extinf = `#EXTINF:-1 tvg-id="${ch.tvg_id || ch.name}" tvg-name="${ch.name}" tvg-logo="${ch.logo || ''}" group-title="${ch.category || 'Uncategorized'}",${ch.name}\n`
    m3u += extinf + ch.url + '\n'
  })

  return m3u
}
