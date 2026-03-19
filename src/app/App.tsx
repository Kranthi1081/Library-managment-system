import { RouterProvider } from 'react-router';
import { router } from './routes';
import { LibraryProvider } from './context/LibraryContext';

function App() {
  return (
    <LibraryProvider>
      <RouterProvider router={router} />
    </LibraryProvider>
  );
}

export default App;
