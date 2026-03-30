import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { OverlayRoot } from './shared/components/overlays/overlay-root';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <>
      <Outlet />
      <OverlayRoot />
      <ToastContainer position="bottom-right" theme="dark" />
    </>
  );
}

export default App;
