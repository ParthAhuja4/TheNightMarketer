import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import store from '../store'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import UsersPage from '../routes/UsersPage'

const qc = new QueryClient()

// mock fetch for paginated users
global.fetch = jest.fn((url) => {
  if (String(url).includes('/api/users')) {
    return Promise.resolve({ ok: true, json: () => Promise.resolve({ page:1,total_pages:1,data:[{id:1,first_name:'John',last_name:'Doe',email:'john@example.com',avatar:'https://via.placeholder.com/150'},{id:2,first_name:'Jane',last_name:'Smith',email:'jane@example.com',avatar:'https://via.placeholder.com/150'}] }) })
  }
  return Promise.reject(new Error('unknown url'))
})

test('search filters users', async () => {
  render(
    <Provider store={store}>
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={['/users?search=john']}>
          <UsersPage />
        </MemoryRouter>
      </QueryClientProvider>
    </Provider>
  )
  await waitFor(() => {
    expect(screen.getByText(/john doe/i)).toBeInTheDocument()
    expect(screen.queryByText(/jane smith/i)).not.toBeInTheDocument()
  }, { timeout: 2000 })
})
