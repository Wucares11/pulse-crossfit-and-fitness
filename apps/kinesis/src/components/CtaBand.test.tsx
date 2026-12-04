import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CtaBand } from './CtaBand'

describe('CtaBand', () => {
  it('renders the eyebrow, heading and CTA button', () => {
    render(<CtaBand />)
    expect(screen.getByText('Join Us Now')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /Join Our Free Workout Training With Pulse Crossfit/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Join Now/i })).toBeInTheDocument()
  })
})
