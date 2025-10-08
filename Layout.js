import Head from 'next/head'
import SubjectNav from './SubjectNav'
import AdSlot from './AdSlot'

export default function Layout({ children }) {
  return (
    <div>
      <Head>
        <title>Answerly.ai — your AI study buddy</title>
        <meta name="description" content="Ask anything — your AI study buddy gives smart answers instantly!" />
      </Head>
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto p-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-blue-600">Answerly.ai</h1>
            <p className="text-sm text-gray-600">Ask anything — your AI study buddy gives smart answers instantly!</p>
          </div>
          <div className="text-xs text-gray-500">Open access • Student tone</div>
        </div>
      </header>
      <main className="max-w-4xl mx-auto p-4">
        <AdSlot position="top" />
        <SubjectNav />
        {children}
        <AdSlot position="bottom" />
      </main>
      <footer className="max-w-4xl mx-auto p-4 text-sm text-gray-500">
        © {new Date().getFullYear()} Answerly.ai — Demo. Ads placeholders included.
      </footer>
    </div>
  )
}
