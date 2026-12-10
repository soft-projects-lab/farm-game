/**
 * @namespace farmhand
 */

import './polyfills.js'
import React from 'react'
// eslint-disable-next-line import/extensions -- react-dom's package.json exports map only exposes this subpath as "./client", not "./client.js"
import { createRoot } from 'react-dom/client'
import { HashRouter as Router, Route } from 'react-router-dom'

import Farmhand from './components/Farmhand/index.js'
import { GameViewport, SiteBar } from './components/SiteBar/index.js'
import { features } from './config.js'
import { siteConfig } from './site-config.js'
import { loadSitePlayer } from './site-player.js'

const FarmhandRoute = (props: any) => <Farmhand {...{ ...props, features }} />

const root = createRoot(document.getElementById('root')!)

const start = async () => {
  // Needs the nickname (farm name, site bar) before the first render;
  // a logged-out visitor is sent to the login page here.
  if (siteConfig.cloudSaves) await loadSitePlayer()

  root.render(
    <>
      <SiteBar />
      <GameViewport>
        <Router
          {...{
            hashType: 'noslash',
          }}
        >
          <Route
            {...{
              path: ['/online/:room', '/online', '/'],
              component: FarmhandRoute,
            }}
          />
        </Router>
      </GameViewport>
    </>
  )
}

void start()
