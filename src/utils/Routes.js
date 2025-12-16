import getAPIData from './GetData'

const collectMenuRoutes = (menuData, lang) => {
  let mainMenu = []

  const mainNavMenu = menuData.data.page.mainNavigation.map((article) => ({
    params: { slug: [article.data.slug.substring(1)] },
    locale: lang,
  }))

  const subNavMenu = menuData.data.page.subNavigation.map((article) => ({
    params: { slug: [article.data.slug.substring(1)] },
    locale: lang,
  }))

  const footerNavMenu = menuData.data.page.footerNavigation.map((article) => ({
    params: { slug: [article.data.slug.substring(1)] },
    locale: lang,
  }))

  const miscNavMenu = menuData.data.page.misc.map((article) => ({
    params: { slug: [article.data.slug.substring(1)] },
    locale: lang,
  }))

  mainMenu = [...mainNavMenu, ...subNavMenu, ...footerNavMenu, ...miscNavMenu]

  const childrenFrom = (arr) =>
    arr.flatMap((menus) => {
      const first = (menus.children || []).map((child) => ({
        params: { slug: child.data.slug.substring(1).split('/') },
        locale: lang,
      }))
      const second = (menus.children || []).flatMap((child) =>
        (child.children || []).map((subChild) => ({
          params: { slug: subChild.data.slug.substring(1).split('/') },
          locale: lang,
        }))
      )
      return [...first, ...second]
    })

  mainMenu = [
    ...mainMenu,
    ...childrenFrom(menuData.data.page.mainNavigation),
    ...childrenFrom(menuData.data.page.footerNavigation),
    ...childrenFrom(menuData.data.page.misc),
  ]

  return mainMenu
}

export const Routes = async ({ locale = 'en' }) => {
  const menuData = await getAPIData(`${locale !== 'en' ? locale : ''}`)
  const pages = [{ params: { slug: [''] }, locale }]
  const menuRoutes = menuData?.data ? collectMenuRoutes(menuData, locale) : []
  return [...pages, ...menuRoutes]
}

export default Routes

