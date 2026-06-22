import { beforeEach, describe, expect, it, vi } from 'vitest'
import { api } from './api'

describe('api client', () => {
  beforeEach(() => {
    global.fetch = vi.fn()
  })

  it('reads dashboard and collections', async () => {
    fetch.mockResolvedValue({ ok: true, status: 200, json: async () => [] })
    await api.getDashboard()
    await api.getProjects()
    await api.getResources()
    await api.getAnalytics()
    expect(fetch).toHaveBeenCalledWith('http://localhost:8080/api/dashboard', expect.any(Object))
    expect(fetch).toHaveBeenCalledTimes(4)
  })

  it('sends create and update payloads', async () => {
    fetch.mockResolvedValue({ ok: true, status: 200, json: async () => ({ id: 1 }) })
    await api.createProject({ name: 'A' })
    await api.updateProject(1, { name: 'B' })
    await api.createResource({ fullName: 'Ana' })
    await api.updateResource(2, { fullName: 'Luis' })
    await api.createMetric({ metricName: 'KPI' })
    await api.updateMetric(3, { metricName: 'QA' })
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/projects'), expect.objectContaining({ method: 'POST' }))
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/analytics/3'), expect.objectContaining({ method: 'PUT' }))
  })

  it('handles deletes with no content', async () => {
    fetch.mockResolvedValue({ ok: true, status: 204 })
    await expect(api.deleteProject(1)).resolves.toBeNull()
    await expect(api.deleteResource(2)).resolves.toBeNull()
    await expect(api.deleteMetric(3)).resolves.toBeNull()
  })

  it('throws server message or HTTP status', async () => {
    fetch.mockResolvedValueOnce({ ok: false, status: 500, text: async () => 'Servicio caido' })
    await expect(api.getProjects()).rejects.toThrow('Servicio caido')
    fetch.mockResolvedValueOnce({ ok: false, status: 503, text: async () => '' })
    await expect(api.getResources()).rejects.toThrow('Error HTTP 503')
  })
})
