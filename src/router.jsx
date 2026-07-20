import { createBrowserRouter } from 'react-router-dom';
import App from "./App";
import MainPage from './pages/MainPage';
import DetailPage from './pages/DetailPage';

const router = createBrowserRouter([
{
    path: "/",
    element: <App />,
    children: [
        {path: "/", element: <MainPage />},
        {path: "/posts/:id", element: <DetailPage />}
    ],
}
]);

export default router;