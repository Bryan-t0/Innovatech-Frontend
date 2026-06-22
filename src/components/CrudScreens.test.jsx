import { beforeEach, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import ProjectsScreen from './ProjectsScreen'
import ResourcesScreen from './ResourcesScreen'
import AnalyticsScreen from './AnalyticsScreen'
import { api } from '../api'

vi.mock('../api', () => ({
  api: {
    getProjects: vi.fn(), createProject: vi.fn(), updateProject: vi.fn(), deleteProject: vi.fn(),
    getResources: vi.fn(), createResource: vi.fn(), updateResource: vi.fn(), deleteResource: vi.fn(),
    getAnalytics: vi.fn(), createMetric: vi.fn(), updateMetric: vi.fn(), deleteMetric: vi.fn(),
  },
}))

beforeEach(() => {
  vi.spyOn(window, 'confirm').mockReturnValue(true)
})

it('creates, edits and deletes projects', async () => {
  const project = { id: 1, name: 'Portal', description: 'Web', status: 'PLANNED', startDate: '2026-01-01', endDate: '2026-02-01', progress: 10 }
  api.getProjects.mockResolvedValue([project])
  api.createProject.mockResolvedValue({ id: 2 })
  api.updateProject.mockResolvedValue(project)
  api.deleteProject.mockResolvedValue(null)
  render(<ProjectsScreen />)
  expect(await screen.findByText('Portal')).toBeInTheDocument()

  fireEvent.change(screen.getByPlaceholderText('Nombre del proyecto'), { target: { value: 'Nuevo' } })
  fireEvent.change(screen.getByPlaceholderText('Avance %'), { target: { value: '30' } })
  fireEvent.click(screen.getByText('Crear'))
  await waitFor(() => expect(api.createProject).toHaveBeenCalledWith(expect.objectContaining({ name: 'Nuevo', progress: 30 })))

  fireEvent.click(screen.getByText('Editar'))
  fireEvent.click(screen.getByText('Actualizar'))
  await waitFor(() => expect(api.updateProject).toHaveBeenCalledWith(1, expect.any(Object)))
  fireEvent.click(screen.getByText('Eliminar'))
  await waitFor(() => expect(api.deleteProject).toHaveBeenCalledWith(1))
})

it('creates, edits and deletes resources', async () => {
  const resource = { id: 1, fullName: 'Ana', role: 'Developer', email: 'ana@innovatech.cl', availability: 'AVAILABLE', assignedProjectId: null }
  api.getResources.mockResolvedValue([resource])
  api.createResource.mockResolvedValue({ id: 2 })
  api.updateResource.mockResolvedValue(resource)
  api.deleteResource.mockResolvedValue(null)
  render(<ResourcesScreen />)
  expect(await screen.findByText('Ana')).toBeInTheDocument()

  fireEvent.change(screen.getByPlaceholderText('Nombre completo'), { target: { value: 'Luis' } })
  fireEvent.change(screen.getByPlaceholderText('Rol'), { target: { value: 'QA' } })
  fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'luis@innovatech.cl' } })
  fireEvent.change(screen.getByPlaceholderText('ID proyecto asignado'), { target: { value: '2' } })
  fireEvent.click(screen.getByText('Crear'))
  await waitFor(() => expect(api.createResource).toHaveBeenCalledWith(expect.objectContaining({ fullName: 'Luis', assignedProjectId: 2 })))

  fireEvent.click(screen.getByText('Editar'))
  fireEvent.click(screen.getByText('Actualizar'))
  await waitFor(() => expect(api.updateResource).toHaveBeenCalledWith(1, expect.any(Object)))
  fireEvent.click(screen.getByText('Eliminar'))
  await waitFor(() => expect(api.deleteResource).toHaveBeenCalledWith(1))
})

it('creates, edits and deletes metrics', async () => {
  const metric = { id: 1, metricName: 'Calidad', metricType: 'QUALITY', metricValue: 90, description: 'QA', generatedDate: '2026-01-01' }
  api.getAnalytics.mockResolvedValue([metric])
  api.createMetric.mockResolvedValue({ id: 2 })
  api.updateMetric.mockResolvedValue(metric)
  api.deleteMetric.mockResolvedValue(null)
  render(<AnalyticsScreen />)
  expect(await screen.findByText('Calidad')).toBeInTheDocument()
  expect(screen.getByText('90%')).toBeInTheDocument()

  fireEvent.change(screen.getByPlaceholderText('Nombre de metrica'), { target: { value: 'Avance' } })
  fireEvent.change(screen.getByPlaceholderText('Valor'), { target: { value: '75' } })
  fireEvent.click(screen.getByText('Crear'))
  await waitFor(() => expect(api.createMetric).toHaveBeenCalledWith(expect.objectContaining({ metricName: 'Avance', metricValue: 75 })))

  fireEvent.click(screen.getByText('Editar'))
  fireEvent.click(screen.getByText('Actualizar'))
  await waitFor(() => expect(api.updateMetric).toHaveBeenCalledWith(1, expect.any(Object)))
  fireEvent.click(screen.getByText('Eliminar'))
  await waitFor(() => expect(api.deleteMetric).toHaveBeenCalledWith(1))
})

it('shows load errors for CRUD screens', async () => {
  api.getProjects.mockRejectedValue(new Error('offline'))
  render(<ProjectsScreen />)
  expect(await screen.findByText('No se pudieron cargar los proyectos.')).toBeInTheDocument()
})
