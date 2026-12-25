import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import MaintenanceHero from '../components/MaintenanceHero';
import MaintenanceBenefits from '../components/MaintenanceBenefits';
import MaintenanceForm from '../components/MaintenanceForm';
import MaintenanceThankYou from '../components/MaintenanceThankYou';
import Faq from '../components/Faq';
import { FAQ_MANUTENCAO } from '../lib/faq';

export default function Manutencao() {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (sent) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [sent]);

  return (
    <Layout page="manutencao">
      {sent ? (
        <MaintenanceThankYou />
      ) : (
        <>
          <MaintenanceHero />
          <MaintenanceBenefits />
          <Faq items={FAQ_MANUTENCAO} />
          <MaintenanceForm onSubmit={() => setSent(true)} />
        </>
      )}
    </Layout>
  );
}
