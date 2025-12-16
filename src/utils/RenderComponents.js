import ContentType from './contentType'

const LAYOUT_TYPES = new Set([
  'ns_base_container',
  'ns_base_2Cols',
  'ns_base_3Cols',
  'ns_base_4Cols',
  'ns_base_6Cols',
])

const toList = (val) => {
  if (!val) return []
  if (Array.isArray(val)) return val
  if (typeof val === 'object') return Object.values(val)
  return []
}

const collectBlocks = (node) => {
  if (!node) return []

  if (Array.isArray(node)) return node.flatMap(collectBlocks)

  const { type, content } = node || {}

  if (LAYOUT_TYPES.has(type)) {
    const items = toList(content?.items)
    return items.flatMap((item) => {
      const child = item?.contentElements ?? item
      return collectBlocks(child)
    })
  }

  if (node.contentElements) {
    return collectBlocks(node.contentElements)
  }

  return [node]
}

const RenderComponents = ({ pageData }) => {
  if (!pageData) return null
  const flat = collectBlocks(pageData)
  return flat.map((block, idx) => <ContentType key={idx} pageData={block} />)
}

export default RenderComponents
