import { render, screen } from '@testing-library/react'
import { Experience } from '../sections/Experience.jsx'
import experience from '../data/experience.js'

test('renders every role with its company and what I did there', () => {
  render(<Experience />)
  experience.forEach((role) => {
    expect(
      screen.getByRole('heading', { level: 3, name: new RegExp(role.company) })
    ).toBeInTheDocument()
    expect(screen.getByText(role.role)).toBeInTheDocument()
    role.details.forEach((detail) => expect(screen.getByText(detail)).toBeInTheDocument())
  })
})

test('shows both Department of Defense titles', () => {
  render(<Experience />)
  expect(screen.getByText('Software Engineer | Technical Lead')).toBeInTheDocument()
})

test('renders "Present" for a role with no end date', () => {
  render(<Experience />)
  expect(screen.getAllByText(/Present/).length).toBeGreaterThan(0)
})

test('leaves the résumé link to the hero', () => {
  render(<Experience />)
  expect(screen.queryByRole('link', { name: /résumé/i })).toBeNull()
})

test('the experience section carries the id the nav targets', () => {
  const { container } = render(<Experience />)
  expect(container.querySelector('#experience')).not.toBeNull()
})
