import { type ReactNode } from 'react';
import { Header } from '../components/header/header';
import { Sidebar } from '../components/sidebar/sidebar';

interface EditorLayoutProps {
    children: ReactNode;
}

export const EditorLayout = ({ children }: EditorLayoutProps) => {
    return (
        <div className="flex h-screen flex-col">
            <Header />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar />
                <main className="flex-1 overflow-hidden">{children}</main>
            </div>
        </div>
    );
};
