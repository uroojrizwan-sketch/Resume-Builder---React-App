import { createSlice, configureStore } from '@reduxjs/toolkit'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { normalizeResume } from '../data/schema'
import { uid } from '../utils/helpers'

export const STORAGE_KEY = 'folio-resumes-v1'

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
    return saved.map((r) => ({ ...normalizeResume(r), id: r.id, updatedAt: r.updatedAt }))
  } catch {
    return []
  }
}

const find = (state, id) => state.list.find((r) => r.id === id)
const touch = (r) => { r.updatedAt = Date.now() }

const slice = createSlice({
  name: 'resumes',
  initialState: { list: load() },
  reducers: {
    added: (s, { payload }) => { s.list.unshift(payload) },
    removed: (s, { payload }) => { s.list = s.list.filter((r) => r.id !== payload) },
    renamed: (s, { payload: { id, label } }) => { const r = find(s, id); r.label = label; touch(r) },
    personalChanged: (s, { payload: { id, field, value } }) => { const r = find(s, id); r.personal[field] = value; touch(r) },
    themeChanged: (s, { payload: { id, ...patch } }) => { const r = find(s, id); Object.assign(r.theme, patch); touch(r) },
    itemAdded: (s, { payload: { id, section } }) => { const r = find(s, id); r.sections[section].push({ id: uid() }); touch(r) },
    itemChanged: (s, { payload: { id, section, itemId, field, value } }) => {
      const r = find(s, id)
      r.sections[section].find((i) => i.id === itemId)[field] = value
      touch(r)
    },
    itemRemoved: (s, { payload: { id, section, itemId } }) => {
      const r = find(s, id)
      r.sections[section] = r.sections[section].filter((i) => i.id !== itemId)
      touch(r)
    },
    itemMoved: (s, { payload: { id, section, index, step } }) => {
      const list = find(s, id).sections[section]
      const [item] = list.splice(index, 1)
      list.splice(index + step, 0, item)
      touch(find(s, id))
    },
    orderChanged: (s, { payload: { id, order } }) => { const r = find(s, id); r.order = order; touch(r) },
  },
})

export const actions = slice.actions
export const store = configureStore({ reducer: { resumes: slice.reducer } })

export const useResume = () => {
  const { id } = useParams()
  return useSelector((s) => find(s.resumes, id))
}
