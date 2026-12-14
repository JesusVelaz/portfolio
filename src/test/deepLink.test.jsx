import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App.jsx'

// Alone in its file on purpose: React.lazy remembers a loaded page, so only the
// first render in a module registry suspends the way a fresh visit does.
test('opening a link to a case study section scrolls to it once the page has loaded', async () => {
  const scrolledTo = []
  Element.prototype.scrollIntoView = function scrollIntoView() {
    scrolledTo.push(this.id)
  }

  render(
    <MemoryRouter initialEntries={['/work/shadowbot#gallery-learning']}>
      <App />
    </MemoryRouter>
  )
  // The page is still loading, so the section is not there to scroll to yet.
  expect(document.getElementById('gallery-learning')).toBeNull()

  await screen.findByRole('heading', { level: 1, name: 'ShadowBot' })
  await waitFor(() => expect(scrolledTo).toContain('gallery-learning'))
})
