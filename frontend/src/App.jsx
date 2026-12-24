import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'

const App = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <h1 className="text-center text-3xl font-bold pt-8">heeeloooo</h1>

      <header className="flex items-center justify-center gap-3 p-6">
        <Show when="signed-out">
          <SignInButton mode="modal">
            <button className="rounded-lg bg-blue-600 px-4 py-2 font-medium transition-colors hover:bg-blue-500">
              Sign in
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="rounded-lg border border-slate-600 px-4 py-2 font-medium transition-colors hover:bg-slate-800">
              Sign up
            </button>
          </SignUpButton>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </header>
    </div>
  )
}

export default App
