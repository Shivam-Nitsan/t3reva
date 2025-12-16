import RenderComponents from '@app/utils/RenderComponents'
import getAPIData from '@app/utils/GetData'
import { Routes } from '@app/utils/Routes'

export const dynamic = 'force-dynamic'
export const revalidate = 0

const buildPath = (slug) => {
  if (!slug || !slug.length) return ''
  return slug.join('/')
}

const buildQuery = (searchParams) => {
  const entries = Object.entries(searchParams || {})
  if (!entries.length) return ''
  const query = entries
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&')
  return `?${query}`
}

const toMenu = (items = []) =>
  items.map((item) => ({
    label:
      item?.data?.nav_title ||
      item?.data?.title ||
      item?.navigationTitle ||
      item?.title ||
      '',
    href: item?.data?.slug || item?.link || '#',
    children: item?.children ? toMenu(item.children) : [],
  }))

const NavList = ({ items }) => {
  if (!items || !items.length) return null
  return (
    <ul className="nav-list">
      {items.map((item, idx) => (
        <li key={idx}>
          <a href={item.href}>{item.label || item.href}</a>
          {item.children?.length ? <NavList items={item.children} /> : null}
        </li>
      ))}
    </ul>
  )
}

export async function generateStaticParams() {
  const routes = await Routes({ locale: 'en' })
  return routes.map((r) => ({ slug: r.params.slug }))
}

export default async function Page({ params, searchParams }) {
  const path = buildPath(params.slug)
  const query = buildQuery(searchParams)

  const { data, error } = await getAPIData(`${path}${query}`)

  const colPos1 = data?.content?.colPos1 || []
  const colPos0 = data?.content?.colPos0 || []

  const mainNav = toMenu(data?.page?.mainNavigation || [])
  const subNav = toMenu(data?.page?.subNavigation || [])
  const footerNav = toMenu(data?.page?.footerNavigation || [])
  const miscNav = toMenu(data?.page?.misc || [])

  return (
    <div className="page">
      {error && <div className="error">Failed to load data</div>}
      {!error && (
        <>
          <header className="site-header">
            <NavList items={mainNav} />
            <NavList items={subNav} />
          </header>

          <RenderComponents pageData={colPos1} />
          <RenderComponents pageData={colPos0} />

          <footer className="site-footer">
            <NavList items={footerNav} />
            <NavList items={miscNav} />
          </footer>
        </>
      )}
    </div>
  )
}
