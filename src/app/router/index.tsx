import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from '../../App';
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
                element:  <Navigate to={ERoutePath.Editor} replace />,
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
