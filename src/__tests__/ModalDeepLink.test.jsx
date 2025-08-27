import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import store from '../store'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import App from '../App.jsx'

const qc = new QueryClient()

global.fetch = jest.fn((url) => {
  if (String(url).includes('/api/users/1')) {
    return Promise.resolve({ ok: true, json: () => Promise.resolve({ data: { id:1,first_name:'John',last_name:'Doe',email:'john@example.com',avatar:'https://via.placeholder.com/150' } }) })
  }
  if (String(url).includes('/api/users')) {
    return Promise.resolve({ ok: true, json: () => Promise.resolve({ page:1,total_pages:1,data:[{id:1,first_name:'John',last_name:'Doe',email:'john@example.com',avatar:'https://via.placeholder.com/150'}] }) })
  }
  return Promise.reject(new Error('unknown url'))
})

test('deep link /user/1 opens modal', async () => {
  render(
    <Provider store={store}>
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={['/user/1']}>
          <Routes><Route path="/*" element={<App />} /></Routes>
        </MemoryRouter>
      </QueryClientProvider>
    </Provider>
  )
  await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument(), { timeout: 2000 })
})
