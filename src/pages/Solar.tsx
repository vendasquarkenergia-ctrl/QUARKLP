import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import BillSimulator from '../components/BillSimulator';
import PainSection from '../components/PainSection';
import ProvaSocial from '../components/ProvaSocial';
import Prazos from '../components/Prazos';
import WizardForm from '../components/WizardForm';
import ThankYou from '../components/ThankYou';
import MaintenanceThankYou from '../components/MaintenanceThankYou';
import Faq from '../components/Faq';
import { FAQ_HOME } from '../lib/faq';

export default function Solar() {
  // valor da conta informado no formulário; 0 = pediu manutenção, que não tem simulação
  const [sentBill, setSentBill] = useState<number | null>(null);

  useEffect(() => {
    if (sentBill !== null) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [sentBill]);

  return (
    <Layout page="solar">
      {sentBill === null ? (
        <>
          <Hero />
          <BillSimulator />
          <ProvaSocial />
          <Prazos />
          <PainSection isUnlocked={false} />
          <Faq items={FAQ_HOME} />
          <WizardForm onSubmit={setSentBill} />
        </>
      ) : sentBill > 0 ? (
        <>
          <ThankYou />
          <PainSection isUnlocked initialBill={sentBill} />
        </>
      ) : (
        <MaintenanceThankYou />
      )}
    </Layout>
  );
}
