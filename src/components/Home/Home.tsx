import Button from '@mui/material/Button/index.js'
import Card from '@mui/material/Card/index.js'
import CardContent from '@mui/material/CardContent/index.js'
import Divider from '@mui/material/Divider/index.js'

import { Markdown } from '../Markdown/index.js'

import { STANDARD_LOAN_AMOUNT } from '../../constants.js'
import { achievementsMap } from '../../data/achievements.js'
import { stageFocusType } from '../../enums.js'
import { siteConfig } from '../../site-config.js'
import { isDecember } from '../../utils/isDecember.js'
import { memoize } from '../../utils/memoize.js'
import Achievement from '../Achievement/index.js'
import { Div } from '../Elements/index.js'
import FarmhandContext from '../Farmhand/Farmhand.context.js'

import { SnowBackground } from './SnowBackground.js'

const onboardingAchievements = [
  achievementsMap['plant-crop'],
  achievementsMap['water-crop'],
  achievementsMap['harvest-crop'],
  achievementsMap['purchase-cow-pen'],
]

const getRemainingOnboardingAchievements = memoize(
  (completedAchievements: Partial<Record<string, boolean>>) =>
    onboardingAchievements.filter(
      achievement => achievement && !completedAchievements[achievement.id]
    )
)

const Home = ({
  completedAchievements,
  handleViewChangeButtonClick,

  remainingOnboardingAchievements = getRemainingOnboardingAchievements(
    completedAchievements
  ),
}: {
  completedAchievements: Partial<Record<string, boolean>>
  handleViewChangeButtonClick: (view: string) => void
  remainingOnboardingAchievements?: farmhand.achievement[]
}) => (
  <Div
    className="Home"
    sx={{
      margin: '0 auto',
      maxWidth: 650,
      '& h1': { fontSize: '3em', marginBottom: '1em', textAlign: 'center' },
      '& h1.holiday-greeting': { lineHeight: '1.25em', color: '#fffafa' },
      '& p': { fontSize: '1.2em', lineHeight: '1.3em', marginBottom: '1em' },
      '& a': { fontWeight: 'bold' },
      '& .MuiButton-containedPrimary': { display: 'block', margin: '0 auto' },
    }}
  >
    {isDecember() ? (
      <>
        <SnowBackground />
        <h1 className="holiday-greeting">
          Happy holidays!{' '}
          <span role="img" aria-label="Snowman">
            ⛄️
          </span>
        </h1>
      </>
    ) : (
      <h1>Welcome to {siteConfig.brandName}!</h1>
    )}
    <Card>
      <CardContent>
        <Markdown
          {...{
            children: `
### How to play

The goal of ${siteConfig.brandName} is to make money by buying, growing, harvesting, and then selling crops. Keep an eye on prices though, because they go up and down every day! The best farmers buy seeds for a low price and sell them for a high price.

If you can master the art of the harvest, there's no limit to how profitable you can become! Every farmer starts with a $${STANDARD_LOAN_AMOUNT} loan from the bank. If you run out of money, you can always take out another loan. Be careful though, because the bank takes a portion of your sales until the debt is repaid. You can access your bank account in the menu.
    `,
          }}
        />
        {remainingOnboardingAchievements.length ? (
          <>
            <Markdown
              {...{
                children: `
### Getting started

It looks like you're new here. Thanks for stopping by! Here are some goals to help you get familiar with the game.
    `,
              }}
            />
            <ul className="card-list">
              {remainingOnboardingAchievements.map(achievement => (
                <li key={achievement.id}>
                  <Achievement {...{ achievement }} />
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <Button
          {...{
            color: 'primary',
            onClick: () => handleViewChangeButtonClick(stageFocusType.SHOP),
            variant: 'contained',
          }}
        >
          Go to the shop
        </Button>
      </CardContent>
    </Card>
    <Divider />
    <Card>
      <CardContent>
        <Markdown
          {...{
            children: `
### A few other tips

* Press the bed button in the top-right of the screen to end the farm day and advance the game. This also saves your progress.

* Crops need to be watered daily to grow.

* Keep the field free of weeds with the scythe or the hoe.

* Crafting items out of harvested crops in the Workshop is an excellent way to make money!

* Purchasing a cow pen will allow you to buy, sell, milk, and breed cows. Can you breed the mythical Rainbow Cow?

* Put up a scarecrow to protect your field!

* Watch your inventory space as you obtain items. You can purchase additional Storage Units in the shop.

* You'll be able to unlock new crops and items as you level up. Sell crops, milk, and crafted items to gain experience!

* Bank loans accrue interest daily, so pay off your balance as soon as you can.

* Press "Shift + ?" to see all of the keyboard shortcuts available to you.

    `,
          }}
        />
      </CardContent>
    </Card>
    <Divider />
    <Card>
      <CardContent>
        <Markdown
          {...{
            children: `
### About

${siteConfig.brandName} is based on the open source game Farmhand by [Jeremy Kahn](https://github.com/jeremyckahn) and contributors. Our version's [source code](https://github.com/soft-projects-lab/farm-game) is available under the [GNU GPL v2](https://www.gnu.org/licenses/old-licenses/gpl-2.0.en.html). Game art is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
    `,
          }}
        />
      </CardContent>
    </Card>
  </Div>
)

export default function Consumer(props: Partial<Parameters<typeof Home>[0]>) {
  return (
    <FarmhandContext.Consumer>
      {({ gameState, handlers }) => (
        <Home
          {...({
            ...gameState,
            ...handlers,
            ...props,
          } as Parameters<typeof Home>[0])}
        />
      )}
    </FarmhandContext.Consumer>
  )
}
