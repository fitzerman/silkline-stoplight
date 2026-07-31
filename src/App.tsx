import { Stoplight } from 'components/Stoplight'
import { StoplightSize } from 'components/Stoplight/stoplight.config'

function App() {
  return (
    <main className="flex min-h-svh flex-col bg-slate-100 px-6">
      <header className="pt-10 text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
          Silkline Stoplight
        </h1>
        <p className="mt-3 text-slate-600">
          Vite + React + TypeScript + Tailwind CSS
        </p>
      </header>
      <div className="flex flex-1 items-center justify-center">
        <Stoplight size={StoplightSize.Lg}/>
      </div>
    </main>
  )
}

export default App
