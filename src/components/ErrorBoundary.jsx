import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('EvoCell render error:', error, info)
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <main className="min-h-screen bg-slate-950 p-6 text-slate-100">
        <div className="mx-auto mt-16 max-w-2xl rounded-lg border border-red-400/40 bg-red-950/30 p-6">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-200">EvoCell เกิดข้อผิดพลาดระหว่างแสดงผล</p>
          <h1 className="mt-3 text-2xl font-black text-white">ข้อผิดพลาดขณะรัน</h1>
          <pre className="mt-4 overflow-auto rounded-md bg-black/40 p-4 text-sm text-red-100">
            {this.state.error?.stack || this.state.error?.message || String(this.state.error)}
          </pre>
        </div>
      </main>
    )
  }
}

export default ErrorBoundary
