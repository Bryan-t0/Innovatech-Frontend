import { beforeEach, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import App from './App'
import { api } from './api'

vi.mock('./api', () => ({
  api: {
    getDashboard: vi.fn(), getProjects: vi.fn(), getResources: vi.fn(), getAnalytics: vi.fn(),
    createProject: vi.fn(), updateProject: vi.fn(), deleteProject: vi.fn(),
    createResource: vi.fn(), updateResource: vi.fn(), deleteResource: vi.fn(),
    createMetric: vi.fn(), updateMetric: vi.fn(), deleteMetric: vi.fn(),
  },
}))

beforeEach(() => {
  api.getDashboard.mockResolvedValue({ projects: [], resources: [], analytics: [], totalProjects: 0, totalResources: 0, totalAnalytics: 0, activeProjects: 0, availableResources: 0 })
  api.getProjects.mockResolvedValue([])
  api.getResources.mockResolvedValue([])
  api.getAnalytics.mockResolvedValue([])
})

it('navigates through every screen', async () => {
  render(<App />)
  expect(await screen.findByText('Gestion integral de proyectos tecnologicos')).toBeInTheDocument()
  fireEvent.click(screen.getByText('Proyectos'))
  expect(await screen.findByText('Administrar proyectos')).toBeInTheDocument()
  fireEvent.click(screen.getByText('Recursos humanos'))
  expect(await screen.findByText('Administrar recursos y capacidad')).toBeInTheDocument()
  fireEvent.click(screen.getByText(/Anal/))
  expect(await screen.findByText('Indicadores clave de desempeno')).toBeInTheDocument()
  fireEvent.click(screen.getByText('Panel general'))
  await waitFor(() => expect(api.getDashboard).toHaveBeenCalled())
})
