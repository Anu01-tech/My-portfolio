import { Component, type ReactNode } from 'react'
import { profile } from '../data/profile'

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return <p className="p-8">This page could not load. Please refresh, or email {profile.email}.</p>
  }
}
