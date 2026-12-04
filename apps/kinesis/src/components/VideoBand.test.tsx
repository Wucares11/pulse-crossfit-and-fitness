import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { VideoBand } from './VideoBand'
import { successQuotes, videoDetails } from '../data'

describe('VideoBand', () => {
  it('renders a pulsing play button, heading and video thumbnail', () => {
    render(<VideoBand />)
    expect(screen.getByRole('button', { name: 'Play video' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /Members Success Stories/ }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Play member video' })).toBeInTheDocument()
  })

  it('shows the two member success quotes', () => {
    render(<VideoBand />)
    for (const quote of successQuotes) {
      expect(screen.getByText(new RegExp(quote.slice(0, 24)))).toBeInTheDocument()
    }
  })

  it('opens and closes the video modal when play and close buttons are clicked', () => {
    render(<VideoBand />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Play video' }))
    const dialog = screen.getByRole('dialog', { name: videoDetails.title })
    expect(dialog).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Close video' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
