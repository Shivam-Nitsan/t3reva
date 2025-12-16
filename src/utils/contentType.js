import TextBlock from '@app/components/blocks/TextBlock'
import ImageBlock from '@app/components/blocks/ImageBlock'
import ButtonsBlock from '@app/components/blocks/ButtonsBlock'
import RotatorBlock from '@app/components/blocks/RotatorBlock'
import CounterBlock from '@app/components/blocks/CounterBlock'
import ProcessStepsBlock from '@app/components/blocks/ProcessStepsBlock'
import TabsBlock from '@app/components/blocks/TabsBlock'
import ContentBoxBlock from '@app/components/blocks/ContentBoxBlock'
import GalleryBlock from '@app/components/blocks/GalleryBlock'
import IconBoxBlock from '@app/components/blocks/IconBoxBlock'
import FeaturedBoxesBlock from '@app/components/blocks/FeaturedBoxesBlock'
import ReviewsBlock from '@app/components/blocks/ReviewsBlock'
import AccordionBlock from '@app/components/blocks/AccordionBlock'
import PhotoGroupBlock from '@app/components/blocks/PhotoGroupBlock'

const getHtml = (c = {}) => {
  if (typeof c.bodytext === 'string') return c.bodytext
  if (typeof c.text === 'string') return c.text
  return null
}

const getButtons = (c = {}) => {
  const buttons = []
  if (c.buttonText || c.buttonLink)
    buttons.push({ label: c.buttonText, href: c.buttonLink })
  if (c.contentLinkText || c.contentLink?.href)
    buttons.push({
      label: c.contentLinkText,
      href: c.contentLink?.href,
      target: c.contentLink?.target,
    })
  if (c.linkText || c.link?.href)
    buttons.push({ label: c.linkText, href: c.link?.href, target: c.link?.target })
  ;(c.links || []).forEach((l) =>
    buttons.push({ label: l.label || l.text, href: l.href || l.url, target: l.target })
  )
  ;(c.buttons || []).forEach((b) =>
    buttons.push({ label: b.label || b.text, href: b.href || b.url, target: b.target })
  )
  return buttons.filter((b) => b.label || b.href)
}

const getImages = (c = {}) => {
  const imgs = []
  if (c.icon?.publicUrl) imgs.push({ src: c.icon.publicUrl, alt: c.icon.properties?.title || '' })
  if (Array.isArray(c.images)) imgs.push(...c.images.map((src) => ({ src })))
  if (Array.isArray(c.media)) imgs.push(...c.media.map((src) => ({ src })))
  const rows = c.gallery?.rows
  if (rows && typeof rows === 'object') {
    Object.values(rows).forEach((row) =>
      Object.values(row.columns || {}).forEach((col) => {
        if (col.publicUrl) imgs.push({ src: col.publicUrl, alt: col.properties?.title || '' })
      })
    )
  }
  return imgs
}

const ContentType = ({ pageData }) => {
  if (!pageData) return null
  const { type, content = {} } = pageData

  const header = content.header || content.title || content.headline
  const subheader = content.subheader || content.subtitle || content.subheadline
  const html = getHtml(content)
  const images = getImages(content)
  const buttons = getButtons(content)

  const isRotator = type === 'mask_ns_text_rotator'
  const rotator = Array.isArray(content.rotatorBlock)
    ? content.rotatorBlock.map((r) => r.rotatorText).filter(Boolean)
    : []
  const preText = content.preText || ''
  const postText = content.postText || ''

  const isCounter = type === 'mask_ns_counters'
  const counterValue = content.counterData
  const counterSuffix = content.counterAppendeg || ''

  const isProcess = type === 'mask_ns_process_steps'
  const processSteps = Array.isArray(content.processBlock) ? content.processBlock : []

  const isTabs = type === 'mask_ns_content_tabs'
  const tabs = Array.isArray(content.tabBlock) ? content.tabBlock : []

  const isAccordion = type === 'mask_ns_accordion'
  const accordionItems = Array.isArray(content.accordionItem) ? content.accordionItem : []

  const isGallery = type === 'mask_ns_gallery_image'
  const galleryImages = images

  const isContentBox = type === 'mask_ns_content_box' || type === 'mask_ns_icon_box'
  const boxTitle = content.headline || content.header || content.contentLinkText || content.iconTitle
  const boxText = content.text || content.bodytext
  const boxLink = content.contentLink?.href || content.link?.href
  const boxIcon =
    content.icon?.publicUrl
      ? { src: content.icon.publicUrl, alt: content.icon.properties?.title || '' }
      : null

  const isIconBox = type === 'mask_ns_icon_box'
  const isFeaturedBox = type === 'mask_ns_featured_boxes'
  const isReviews = type === 'mask_ns_reviews'
  const isPhotoGroup = type === 'mask_ns_photo_group'

  // type-based rendering similar to original project
  if (type === 'text' || html) {
    return (
      <TextBlock
        header={header}
        subheader={subheader}
        html={html}
      />
    )
  }

  if (isRotator) {
    return <RotatorBlock preText={preText} rotatorTexts={rotator} postText={postText} />
  }

  if (isCounter) {
    return <CounterBlock value={counterValue} suffix={counterSuffix} />
  }

  if (isProcess) {
    return <ProcessStepsBlock steps={processSteps} />
  }

  if (isTabs) {
    return <TabsBlock tabs={tabs} />
  }

  if (isAccordion) {
    return <AccordionBlock items={accordionItems} />
  }

  if (isGallery) {
    return <GalleryBlock images={galleryImages} />
  }

  if (isIconBox) {
    return (
      <IconBoxBlock
        title={boxTitle}
        text={boxText}
        icon={boxIcon}
        link={boxLink ? { href: boxLink, label: content.contentLinkText || content.linkText, target: content.link?.target } : null}
      />
    )
  }

  if (isContentBox) {
    return (
      <ContentBoxBlock
        title={boxTitle}
        text={boxText}
        link={boxLink ? { href: boxLink, label: content.contentLinkText || content.linkText } : null}
        icon={boxIcon}
      />
    )
  }

  if (isFeaturedBox) {
    const featImage = content.image?.publicUrl
      ? { src: content.image.publicUrl, alt: content.image.properties?.title || '' }
      : null
    return <FeaturedBoxesBlock image={featImage} text={content.featuredText} />
  }

  if (isReviews) {
    return <ReviewsBlock reviews={Array.isArray(content.reviewBlock) ? content.reviewBlock : []} />
  }

  if (isPhotoGroup) {
    const pgImages = Array.isArray(content.image)
      ? content.image.map((img) => ({
          src: img.publicUrl,
          alt: img.properties?.title || '',
        }))
      : []
    return <PhotoGroupBlock images={pgImages} />
  }

  if (images.length) {
    return <ImageBlock images={images} header={header} />
  }

  if (buttons.length) {
    return <ButtonsBlock buttons={buttons} />
  }

  return <div className="content-block__type">{type || 'content'}</div>
}

export default ContentType
