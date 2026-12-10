import React from 'react'

import { screen, render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import FarmhandContext, {
  createContextData,
} from '../Farmhand/Farmhand.context.js'

import Home from './Home.js'

describe('<Home />', () => {
  let handleViewChangeButtonClick: any

  beforeEach(() => {
    const contextValue = createContextData()

    contextValue.gameState.completedAchievements = {}

    handleViewChangeButtonClick = vitest.fn()

    render(
      <FarmhandContext.Provider value={contextValue}>
        <Home handleViewChangeButtonClick={handleViewChangeButtonClick} />
      </FarmhandContext.Provider>
    )
  })

  test('uses our brand and links to no upstream community sites', () => {
    const home = document.querySelector('.Home') as HTMLElement
    // The licence credit is the one allowed mention of the original game.
    const text = (home.textContent ?? '').replace(
      /based on the open source game Farmhand/,
      ''
    )

    expect(text).not.toMatch(/farmhand/i)
    expect(home.textContent).toMatch(/FARMNAME/)
    expect(home.innerHTML).not.toMatch(
      /farmhand\.life|discord\.gg|zazzle|store\.steampowered|reddit\.com|instagram\.com/
    )
  })

  test('rendered welcome message', () => {
    expect(screen.getByText('Welcome to FARMNAME!')).toBeInTheDocument()
  })

  describe('go to shop', () => {
    const shopButton = () =>
      screen.getByRole('button', { name: 'Go to the shop' })

    test('contains an action to go to the shop', () => {
      expect(shopButton()).toBeInTheDocument()
    })

    test('calls to change view when shop button is clicked', async () => {
      await userEvent.click(shopButton())

      expect(handleViewChangeButtonClick).toHaveBeenCalledWith('SHOP')
    })
  })
})
