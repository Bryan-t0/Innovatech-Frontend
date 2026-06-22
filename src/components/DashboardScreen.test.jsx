import { expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import DashboardScreen from './DashboardScreen'
import { api } from '../api'

vi.mock('../api', () => ({ api: { getDashboard: vi.fn() } }))

it('renders integrated dashboard data', async () => {
  api.getDashboard.mockResolvedValue({
    projects: [{ id: 1, name: 'Portal', status: 'IN_PROGRESS', progress: 60 }],
    resources: [{ id: 1, fullName: 'Ana', role: 'Developer', availability: 'AVAILABLE' }],
    analytics: [], totalProjects: 1, totalResources: 1, totalAnalytics: 0, activeProjects: 1, availableResources: 1,
  })
  render(<DashboardScreen />)
  expect(await screen.findByText('Portal')).toBeInTheDocument()
  expect(screen.getByText('Ana')).toBeInTheDocument()
  expect(screen.getAllByText('60%')).toHaveLength(2)
  expect(screen.getByText('Operativo')).toBeInTheDocument()
})

it('shows a controlled error', async () => {
  api.getDashboard.mockRejectedValue(new Error('offline'))
  render(<DashboardScreen />)
  expect(await screen.findByText('No se pudo cargar el dashboard.')).toBeInTheDocument()
  expect(screen.getByText('Revisar APIs')).toBeInTheDocument()
})
