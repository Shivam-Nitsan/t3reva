const fetchData = async (url) => {
  const res = await fetch(url, { cache: 'no-store' })
  const data = await res.json().catch(() => null)

  if (!res.ok) {
    return { data, error: true }
  }
  return { data, error: false }
}

const getAPIData = async (path) => {
  const base = process.env.NEXT_PUBLIC_API_URL || ''
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return fetchData(`${normalizedBase}${path}`)
}

export default getAPIData

