import { createFileRoute } from '@tanstack/react-router'
import { IndividualTables } from '../../api/api';
import MainBodyIndividualTable from '@/components/MainBodyIndividualTable';
const tableName: IndividualTables = 'category';

export const Route = createFileRoute('/category/edit')({
  component: () => {
    return <MainBodyIndividualTable tableName={tableName} />
  }
})