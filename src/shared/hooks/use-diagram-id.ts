import { useParams } from 'react-router-dom';

export const useDiagramId = () => {
    const { diagramId = 'default' } = useParams<{ diagramId: string }>();
    return diagramId;
};
