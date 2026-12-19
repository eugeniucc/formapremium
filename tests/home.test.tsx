import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import Home from '@/app/page'

test('the main content has a single named page heading', () => {
  render(<Home />)

  const main = screen.getByRole('main')
  expect(within(main).getByRole('heading', { level: 1 })).toHaveAccessibleName()
})

test('the first link can be reached with the keyboard', async () => {
  const user = userEvent.setup()
  render(<Home />)

  const [firstLink] = screen.getAllByRole('link')
  await user.tab()

  expect(firstLink).toHaveFocus()
})
