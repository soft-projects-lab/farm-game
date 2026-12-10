import React from 'react'
import { useDebounceCallback } from 'usehooks-ts'
import TextField from '@mui/material/TextField/index.js'

import { Div } from '../Elements/index.js'
import { pixelBevel, pixelFrameSx } from '../../styles/pixel.js'
import { colors, layout } from '../../styles/tokens.js'

const SearchBar = ({
  placeholder,
  onSearch,
}: {
  placeholder?: string
  onSearch: (value: string) => void
}) => {
  const debouncedSearch = useDebounceCallback((value: string) => {
    onSearch(value)
  }, 300)

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(event.target.value)
  }

  return (
    <Div
      className="search-bar"
      sx={{
        position: 'relative',
        maxWidth: layout.cardMaxWidth,
        padding: '0.5em',
        margin: '1em auto',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        ...pixelFrameSx({ outline: colors.cardOutline, shadow: true }),
        backgroundColor: colors.twilight.card,
        boxShadow: pixelBevel({ highlight: 'rgba(0, 0, 0, 0.06)' }),
        '& .MuiOutlinedInput-root': {
          width: '100%',
          fontSize: '1em',
          backgroundColor: 'transparent',
          transition: 'all 0.3s ease',
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: colors.twilight.gold,
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: colors.twilight.cta,
          },
          '& .MuiOutlinedInput-notchedOutline': {
            transition: 'border-color 0.3s ease',
          },
          '& input': {
            color: colors.twilight.text,
            caretColor: colors.twilight.text,
            transition: 'background-color 0.3s ease',
            '&:focus': { backgroundColor: colors.twilight.stripe },
          },
          '& input::placeholder': {
            color: '#b9b0e6',
            transition: 'color 0.3s ease',
          },
        },
        '@media (max-width: 768px)': {
          padding: '1em',
          margin: '0.5em auto',
          '& .MuiOutlinedInput-root': { fontSize: '0.9em' },
        },
      }}
    >
      <TextField
        variant="outlined"
        fullWidth
        placeholder={placeholder || 'Search...'}
        onChange={handleInputChange}
        inputProps={{
          'aria-label': 'search',
        }}
      />
    </Div>
  )
}

export default SearchBar
