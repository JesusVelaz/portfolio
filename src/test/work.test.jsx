import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Work } from '../sections/Work.jsx'
import projects from '../data/projects.js'

function renderWork() {
  return render(
    <MemoryRouter>
      <Work />
    </MemoryRouter>
  )
}

test('each card has one link, named by its project, to the case study', () => {
  renderWork()
  const links = screen.getAllByRole('link')
  expect(links.map((a) => [a.textContent, a.getAttribute('href')])).toEqual(
    projects.map((p) => [p.title, `/work/${p.slug}`])
  )
})

test('each card explains its project and shows its screenshot', () => {
  renderWork()
  const cards = screen.getAllByRole('listitem')
  expect(cards).toHaveLength(projects.length)
  projects.forEach((p, i) => {
    expect(within(cards[i]).getByText(p.summary)).toBeInTheDocument()
    expect(cards[i].querySelector('img')).toHaveAttribute('src', p.thumb)
  })
})

test('keeps technology details on the project pages', () => {
  renderWork()
  expect(screen.queryByText(projects[0].stack[0])).not.toBeInTheDocument()
})

test('is headed Work & independent projects', () => {
  renderWork()
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Work & independent projects')
})

test('the work section carries the id the nav targets', () => {
  const { container } = renderWork()
  expect(container.querySelector('#work')).not.toBeNull()
})
