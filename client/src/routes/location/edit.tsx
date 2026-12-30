import { createFileRoute } from '@tanstack/react-router'
import { IndividualTables } from '../../api/api'
import MainBodyIndividualTable from '@/components/MainBodyIndividualTable';
const tableName: IndividualTables = 'location';

export const Route = createFileRoute('/location/edit')({
  component: () => {
    return <MainBodyIndividualTable tableName={tableName} />
  }
})