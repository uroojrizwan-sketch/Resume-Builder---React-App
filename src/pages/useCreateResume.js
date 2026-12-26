import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { actions } from '../features/resumeSlice'
import { normalizeResume } from '../data/schema'

export default function useCreateResume() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  return (data = {}) => {
    const resume = normalizeResume(data)
    dispatch(actions.added(resume))
    navigate(`/builder/${resume.id}`)
  }
}
