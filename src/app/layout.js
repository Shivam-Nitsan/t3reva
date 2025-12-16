import './globals.css'
import { GlobalProvider } from '@app/context/GlobalContext'
import Layout from '@app/components/Layout'

export const metadata = {
  title: 't3reva-app',
  description: 'Dynamic renderer'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <GlobalProvider>
          <Layout>{children}</Layout>
        </GlobalProvider>
      </body>
    </html>
  )
}

