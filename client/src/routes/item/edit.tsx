import { createFileRoute } from '@tanstack/react-router'
import { IndividualTables } from '../../api/api';
import MainBodyIndividualTable from '@/components/MainBodyIndividualTable';

const tableName: IndividualTables = 'item';

export const Route = createFileRoute('/item/edit')({
  component: () => {
    return <MainBodyIndividualTable tableName={tableName} />
  }
})