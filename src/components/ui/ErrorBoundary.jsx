import { Component } from 'react'

// Catches render errors (e.g. from AI-driven components) so the wizard keeps working.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info)
  }

  reset = () => this.setState({ hasError: false })

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto my-10 max-w-md rounded-[10px] border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-lg font-semibold text-red-600">Something went wrong</p>
          <p className="mt-1 text-sm text-red-500">
            AI failed, you can continue manually.
          </p>
          <button onClick={this.reset} className="btn-primary mt-4">
            Try Again
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
