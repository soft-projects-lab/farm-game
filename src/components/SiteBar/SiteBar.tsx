import React from 'react'

import { siteConfig } from '../../site-config.js'
import { sitePlayer } from '../../site-player.js'
import { colors, fonts } from '../../styles/tokens.js'

// Height in CSS pixels, including the bottom border. The game is laid out
// below this (see GameViewport).
export const SITE_BAR_HEIGHT = 36

// Thin bar above the game that links back to our landing page.
export const SiteBar = () => (
  <div
    data-testid="site-bar"
    style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: SITE_BAR_HEIGHT,
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 12px',
      backgroundColor: colors.twilight.header,
      borderBottom: `4px solid ${colors.twilight.outline}`,
      fontFamily: fonts.display,
      fontSize: 20,
      color: colors.twilight.gold,
    }}
  >
    <a
      href={siteConfig.homeUrl}
      style={{ color: colors.twilight.text, textDecoration: 'none' }}
    >
      ← Home
    </a>
    <span>
      {sitePlayer.nickname && (
        <span style={{ color: colors.twilight.text, marginRight: 16 }}>
          {sitePlayer.nickname}
        </span>
      )}
      {siteConfig.brandName}
    </span>
  </div>
)

// Holds the game below the site bar. The transform makes this element the
// containing block for the game's many `position: fixed` parts, so they
// stay inside it instead of sliding under the bar.
export const GameViewport = ({ children }: { children: React.ReactNode }) => (
  <div
    data-testid="game-viewport"
    style={{
      position: 'fixed',
      top: SITE_BAR_HEIGHT,
      left: 0,
      right: 0,
      bottom: 0,
      overflow: 'hidden',
      transform: 'translateZ(0)',
    }}
  >
    {children}
  </div>
)
