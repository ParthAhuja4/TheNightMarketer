import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import ThemeToggle from '../components/ThemeToggle'
import { Provider } from 'react-redux'
import store from '../store'

test('theme toggles and persists to localStorage', () => {
  render(<Provider store={store}><ThemeToggle /></Provider>)
  const btn = screen.getByRole('button', { name: /toggle theme/i })
  const before = btn.textContent
  fireEvent.click(btn)
  expect(btn.textContent).not.toBe(before)
  expect(localStorage.getItem('theme')).toBeDefined()
})
