import { Outlet } from 'react-router-dom';
import { OverlayRoot } from './shared/components/overlays/OverlayRoot';

function App() {
  return (
    <>
      <Outlet />
      <OverlayRoot />
    </>
  );
}

export default App;
