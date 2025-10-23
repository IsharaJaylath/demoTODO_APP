import { useSelector } from 'react-redux'

export const useTaskFilters = () => {
  const { filter, sort, search } = useSelector(state => state.tasks)
  return { filter, sort, search }
}