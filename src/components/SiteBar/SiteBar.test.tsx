import React from 'react'
import { render, screen } from '@testing-library/react'

import { sitePlayer } from '../../site-player.js'

import { SiteBar } from './SiteBar.js'

describe('<SiteBar />', () => {
  test('links back to the site home page and shows the brand', () => {
    render(<SiteBar />)

    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute(
      'href',
      '/'
    )
    expect(screen.getByTestId('site-bar')).toHaveTextContent('FARMNAME')
  })

  test('shows the player nickname when logged in', () => {
    sitePlayer.nickname = 'Ann'
    render(<SiteBar />)

    expect(screen.getByTestId('site-bar')).toHaveTextContent('Ann')
    sitePlayer.nickname = null
  })
})
