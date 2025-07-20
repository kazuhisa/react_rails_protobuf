import { AuthProvider } from './hooks/useAuth.tsx';
import { Layout } from './components/common/Layout';
import { HomePage } from './components/pages/HomePage';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Layout>
        <HomePage />
      </Layout>
    </AuthProvider>
  );
}

export default App;
