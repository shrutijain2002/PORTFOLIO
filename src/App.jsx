import logo from './assets/brand/logo-poster.png'

function App() {
  return (
    <main className="grid min-h-svh place-items-center bg-[#0c0d1b] p-8">
      <img
        className="max-h-[80svh] w-full max-w-[36rem] object-contain"
        src={logo}
        alt="Grand Theft Developer"
      />
    </main>
  )
}

export default App
