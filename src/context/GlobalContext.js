'use client'

import { createContext, useState } from 'react'

const GlobalContext = createContext()
export default GlobalContext

export const GlobalProvider = ({ children }) => {
  const [pageData, setPageData] = useState(null)

  return (
    <GlobalContext.Provider value={{ pageData, setPageData }}>
      {children}
    </GlobalContext.Provider>
  )
}

