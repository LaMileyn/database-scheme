import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from '../../App';
import { HomePage } from '../../pages/home/HomePage';
import { EditorPage } from '../../pages/editor/EditorPage';

export enum ERoutePath {
    Home = '/',
    Editor = '/diagrams/:diagramId',
}

export const router = createBrowserRouter([
    {
        path: ERoutePath.Home,
        element: <App />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: ERoutePath.Editor,
                element: <EditorPage />,
            },
        ],
    },
    {
        path: '*',
        element: <Navigate to={ERoutePath.Home} replace />,
    },
]);
