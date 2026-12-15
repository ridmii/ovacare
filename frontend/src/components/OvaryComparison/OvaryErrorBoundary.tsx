import React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
}

export class OvaryErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    // Non-fatal — 3D is decorative
    console.warn('[OvaryComparison] WebGL error caught by boundary:', error, info);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div
          style={{
            padding: '32px',
            textAlign: 'center',
            color: '#6B7280',
            background: '#1a1d2e',
            borderRadius: '14px',
            fontSize: '14px',
          }}
        >
          The 3D model can't be shown on this device.
        </div>
      );
    }
    return this.props.children;
  }
}
