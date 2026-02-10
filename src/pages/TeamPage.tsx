import { CardHoverEffectDemo } from '../components/ui/CardHoverEffectDemo';

const TeamPage = () => {
  return (
    <div style={{ paddingTop: '100px', paddingLeft: '20px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '36px', fontWeight: 'bold' , color: '#ffffff'}}>
        Team
      </h1>
      <p style={{ textAlign: 'center', fontSize: '18px', fontWeight: 'normal' , color: '#ffffff'}}>
        This is the Team page.
      </p>
      <CardHoverEffectDemo />
    </div>
  );
};

export default TeamPage;
