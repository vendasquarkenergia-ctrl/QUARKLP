import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PainSection from './components/PainSection';
import WizardForm from './components/WizardForm';
import BillSimulator from './components/BillSimulator';
import ThankYou from './components/ThankYou';

import MaintenanceHero from './components/MaintenanceHero';
import MaintenanceBenefits from './components/MaintenanceBenefits';
import MaintenanceForm from './components/MaintenanceForm';
import MaintenanceThankYou from './components/MaintenanceThankYou';

import Portal from './components/Portal';

export default function App() {
  const [flow, setFlow] = useState<'solar' | 'maintenance' | 'portal'>('solar');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFlowChange = (newFlow: 'solar' | 'maintenance' | 'portal') => {
    setFlow(newFlow);
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-quark-darker text-slate-50 font-sans flex flex-col relative">
      <Header flow={flow} setFlow={handleFlowChange} />

      {flow === 'solar' ? (
        !isSubmitted ? (
          <>
            <Hero />
            <BillSimulator />
            <PainSection isUnlocked={false} />
            <WizardForm onSubmit={() => setIsSubmitted(true)} />
          </>
        ) : (
          <>
            <Hero />
            <PainSection isUnlocked={true} />
            <ThankYou />
          </>
        )
      ) : flow === 'maintenance' ? (
        !isSubmitted ? (
          <>
            <MaintenanceHero />
            <MaintenanceBenefits />
            <MaintenanceForm onSubmit={() => setIsSubmitted(true)} />
          </>
        ) : (
          <MaintenanceThankYou />
        )
      ) : (
        <Portal />
      )}
    </div>
  );
}


