import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import Home from './pages/Home';
import { Provider } from 'react-redux';
import { appStore } from './utils/appStore';



const appRouter = createBrowserRouter([
    {
    path: "/",
    element: <Login />,
    },
    {
    path: "/home",
    element: <Home/>,
    },
]);

export default function App() {
  return (
    <Provider store={appStore}>
      <RouterProvider router={appRouter}/>
    </Provider>
  
);
}


