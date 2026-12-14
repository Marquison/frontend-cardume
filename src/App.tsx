import { Layout, Toasts } from './components/Layout'
import { Calendar } from './screens/Calendar'
import { Detail } from './screens/Detail'
import { EventForm } from './screens/EventForm'
import { Groups } from './screens/Groups'
import { Home } from './screens/Home'
import { Login } from './screens/Login'
import { Moderation } from './screens/Moderation'
import { Mine } from './screens/Mine'
import { Preferences } from './screens/Preferences'
import { StoreProvider, useStore } from './store'

function Router() {
  const { screen, underlay, user } = useStore()
  if (!user || screen.name === 'login') return <Login />

  // Detalhe é um modal sobre a tela de onde o usuário veio (protótipo de baixa fidelidade, RF02)
  const base = screen.name === 'detail' ? underlay : screen
  const role = user.role
  const view =
    base.name === 'moderation' && (role === 'gestor' || role === 'admin') ? <Moderation /> // RBAC (RNF02)
    : base.name === 'groups' && role === 'admin' ? <Groups />
    : role === 'visitante' && ['form', 'mine', 'preferences'].includes(base.name) ? <Home /> // ações exigem login do Aquário
    : base.name === 'form' ? <EventForm key={base.id ?? 'new'} id={base.id} />
    : base.name === 'calendar' ? <Calendar />
    : base.name === 'mine' ? <Mine />
    : base.name === 'preferences' ? <Preferences />
    : <Home />

  return (
    <Layout>
      {view}
      {screen.name === 'detail' && <Detail id={screen.id} />}
    </Layout>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Router />
      <Toasts />
    </StoreProvider>
  )
}
