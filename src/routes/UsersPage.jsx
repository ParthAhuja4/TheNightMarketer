import React, { useEffect, useMemo, useRef, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { setPage, setSearch, setInfinite } from '../store/uiSlice'
import { fetchUsers, fetchUserById } from '../api/users'
import UserCard from '../components/UserCard'
import Pagination from '../components/Pagination'
import SkeletonLoader from '../components/SkeletonLoader'
import useModal from '../hooks/useModal'
import { lazy, Suspense } from 'react'

const UserModal = lazy(() => import('../components/UserModal'))

export default function UsersPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { id } = useParams()
  const [params] = useSearchParams()
  const page = Number(params.get('page') || '1')
  const searchParam = params.get('search') || ''
  const infiniteEnabled = useSelector(s => s.ui.infinite)

  useEffect(() => {
    dispatch(setPage(page))
    dispatch(setSearch(searchParam))
  }, [page, searchParam])

  const infiniteQuery = useInfiniteQuery({
    queryKey: ['users', 'infinite', searchParam],
    queryFn: ({ pageParam = 1 }) => fetchUsers({ page: pageParam }),
    getNextPageParam: (last) => last.page < last.total_pages ? last.page + 1 : undefined,
    enabled: infiniteEnabled
  })

  const paginatedQuery = useQuery({
    queryKey: ['users', page, searchParam],
    queryFn: () => fetchUsers({ page }),
    keepPreviousData: true,
    enabled: !infiniteEnabled
  })

  const users = useMemo(() => {
    if (infiniteEnabled) {
      const pages = infiniteQuery.data?.pages ?? []
      return pages.flatMap(p => p.data ?? [])
    }
    return paginatedQuery.data?.data ?? []
  }, [infiniteEnabled, infiniteQuery.data, paginatedQuery.data])

  const totalPages = paginatedQuery.data?.total_pages ?? infiniteQuery.data?.pages?.[0]?.total_pages ?? 1

  const { data: userDetail } = useQuery({
    queryKey: ['user', id],
    queryFn: () => id ? fetchUserById(id).then(r => r.data) : Promise.resolve(null),
    enabled: Boolean(id)
  })

  const modal = useModal()

  useEffect(() => {
    if (id && userDetail) modal.show(userDetail)
    else modal.hide()
  }, [id, userDetail])

  const search = (searchParam || '').toLowerCase()
  const filtered = useMemo(() => {
    if (!search) return users
    return users.filter(u => (`${u.first_name} ${u.last_name}`.toLowerCase().includes(search) || u.email.toLowerCase().includes(search)))
  }, [users, search])

  const openModal = (user) => navigate(`/user/${user.id}`, { state: { background: location } })

  const closeModal = () => navigate(-1)

  const loaderRef = useRef(null)
  useEffect(() => {
    if (!infiniteEnabled) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && infiniteQuery.hasNextPage && !infiniteQuery.isFetching) {
          infiniteQuery.fetchNextPage()
        }
      })
    }, { root: null, rootMargin: '200px', threshold: 0.1 })
    if (loaderRef.current) obs.observe(loaderRef.current)
    return () => obs.disconnect()
  }, [infiniteEnabled, infiniteQuery])

  const toggleInfinite = useCallback(() => {
    dispatch(setInfinite(!infiniteEnabled))
    const q = new URLSearchParams(window.location.search)
    q.set('page', '1')
    navigate({ pathname: '/users', search: q.toString() })
  }, [dispatch, infiniteEnabled, navigate])

  if (paginatedQuery.error || infiniteQuery.error) throw (paginatedQuery.error || infiniteQuery.error)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="text-sm text-neutral-500">Showing {filtered.length} users</div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={infiniteEnabled} onChange={toggleInfinite} /> Infinite scroll
          </label>
        </div>
      </div>

      {(paginatedQuery.isLoading && !infiniteEnabled) || (infiniteEnabled && infiniteQuery.isLoading) ? (
        <SkeletonLoader />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(u => <UserCard key={u.id} user={u} onClick={openModal} />)}
        </div>
      )}

      {!infiniteEnabled && <Pagination totalPages={totalPages} />}

      {infiniteEnabled && <div ref={loaderRef} className="h-8" />}

      <Suspense fallback={<div>Opening…</div>}>
        {modal.open && <UserModal user={modal.data} onClose={closeModal} />}
      </Suspense>
    </div>
  )
}
