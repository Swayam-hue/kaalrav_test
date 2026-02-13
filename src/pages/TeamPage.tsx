
import aursh from '../assets/aursh.jpeg';
import Card from '../components/ui/cardFlip';
import RandomLetterSwapForward from '../components/ui/random-letter-swap';

const TeamPage = () => {
  return (
    <div style={{ paddingTop: '100px', paddingBottom: '50px', paddingLeft: '200px', paddingRight: '200px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '46px', fontWeight: 'bold', color: '#ffffff' }}>
        <RandomLetterSwapForward
          label="Our Team"
          reverse={true}
          className=""
        />
      </h1>
      <div style={{ padding: '10px' }}>
        <p style={{ textAlign: 'center', fontSize: '15px', fontWeight: 'normal', color: '#ffffff', maxWidth: '600px', margin: '0 auto' }}>
          Meet the brilliant minds behind our success. A diverse group of innovators, creators, and problem-solvers.
        </p>
      </div>
      <div style={{ marginTop: '1.5rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '26px', fontWeight: 'bold', color: '#ffffff', marginBottom: '2rem' }}>
          Chief Executive
        </h2>
        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Card
            title="Aursh Sinha"
            description={<>Hello. <br />Aursh is here.</>}
            image={aursh}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Web Designer"
            linkedinUrl="https://www.linkedin.com/in/aursh24/"
            gmailEmail="aursh.sinha@example.com"
          />
        </div>
      </div>

      <div style={{ marginTop: '4rem' }} id="web-developers">
        <h2 style={{ textAlign: 'center', fontSize: '26px', fontWeight: 'bold', color: '#ffffff', marginBottom: '2rem' }}>
          Web Developers
        </h2>
        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Card
            title="Aursh Sinha"
            description={<>Hello. <br />Aursh is here.</>}
            image={aursh}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Web Designer"
          />

          <Card
            title="Aursh Sinha"
            description={<>Hello. <br />Aursh is here.</>}
            image={aursh}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Web Designer"
          />

          <Card
            title="Aursh Sinha"
            description={<>Hello. <br />Aursh is here.</>}
            image={aursh}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Web Designer"
          />

          <Card
            title="Aursh Sinha"
            description={<>Hello. <br />Aursh is here.</>}
            image={aursh}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Web Designer"
          />

          <Card
            title="Aursh Sinha"
            description={<>Hello. <br />Aursh is here.</>}
            image={aursh}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Web Designer"
          />
        </div>
      </div>

      <div style={{ marginTop: '4rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '26px', fontWeight: 'bold', color: '#ffffff', marginBottom: '2rem' }}>
          Travel and Liaisoning
        </h2>
        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Card
            title="Aursh Sinha"
            description={<>Hello. <br />Aursh is here.</>}
            image={aursh}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Web Designer"
          />

          <Card
            title="Aursh Sinha"
            description={<>Hello. <br />Aursh is here.</>}
            image={aursh}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Web Designer"
          />
        </div>
      </div>
    </div>
  );
};

export default TeamPage;
