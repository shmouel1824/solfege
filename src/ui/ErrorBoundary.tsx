import { Component, type ReactNode } from 'react';

/** Filet de sécurité : jamais de page blanche, toujours un moyen de repartir. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidCatch(error: Error) { console.error(error); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="card" role="alert" style={{ maxWidth: 560, margin: '48px auto' }}>
        <h1>Oups, un problème est survenu</h1>
        <p className="muted">L’application a rencontré une erreur. Vous pouvez revenir à l’accueil, ou réinitialiser les réglages si le problème persiste (votre progression est conservée).</p>
        <div className="setup-actions">
          <button className="btn" onClick={() => { location.hash = '#/'; this.setState({ error: null }); }}>Retour à l’accueil</button>
          <button className="btn btn-primary" onClick={() => {
            try { localStorage.removeItem('solfege.reglages'); } catch { /* ignore */ }
            location.hash = '#/';
            location.reload();
          }}>Réinitialiser les réglages</button>
        </div>
      </div>
    );
  }
}
