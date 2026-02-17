import React from "react";
import arve_garg from "../assets/profile/IMG-20260212-WA0061 - Arve Garg.webp";
import Afsa_Zafreen_Ansari from "../assets/profile/IMG_20260207_122157 - Afsa Zafreen Ansari.webp";
import Akash_Nath from "../assets/profile/IMG-20260212-WA0023 - Akash Nath.webp";
import Amartya_Bhaskar from "../assets/profile/IMG-20260212-WA0002 - Amartya Bhaskar.webp";
import Gunnidhi_Singhi from "../assets/profile/Gunnidhi_Singhi.webp";
import Abhisek_Rai from "../assets/profile/IMG_2276 - Abhisek Rai.webp";
import Ananya_Gupta from "../assets/profile/IMG-20250227-WA0010 - Ananya Gupta.webp";
import Arka_Bera from "../assets/profile/WhatsApp Image 2026-02-11 at 23.17.14 - Arka Bera.webp";
import Shourya_Basnett from "../assets/profile/Shourya_Basnett.webp";
import Bhagyodaya_Rai from "../assets/profile/177A0653 - Bhagyodaya Rai.webp";
import Darsham_Bhujel from "../assets/profile/bhusan.webp";
import Diya_Mallick from "../assets/profile/20260127_152608 - Diya Mallick.webp";
import Dristanta_deb from "../assets/profile/IMG-20260213-WA0007 - Dristanta deb.webp";
import Jay_Gang from "../assets/profile/IMG_20240716_142511067~2-min - Jay Gang.webp";
import Ketan_Choudhury from "../assets/profile/Kaalrav Host - Ketan Choudhury.webp";
import kasturi_indrani_konwar from "../assets/profile/kasturi - Kasturi Indrani.webp";
import Sahid_Irfan_Hussain from "../assets/profile/IMG_2074 - Shahid Irfan.webp";
import Dennis_Ningombam from "../assets/profile/IMG_5196 - Dennis Ningombam.webp";
import Arushi from "../assets/profile/arushi - Swayam Ghosh.webp";
import swayam_gosh from "../assets/profile/swayam2.webp";
import Palak_Agarwal from "../assets/profile/759fdd88-7d17-4a10-9f5a-0ad8a88478cf - Palak Agarwal.webp";
import Prachurjya_Ray from "../assets/profile/prachul.webp";
import Rohit_Saha from "../assets/profile/file_00000000f16071fa8cfcb21977d016e3 - Rohit Saha.webp";
import Sanjeevni_Aryan from "../assets/profile/IMG-20241124-WA0171 - Sanjeevni Aryan.webp";
import Shashank_kumar_saha from "../assets/profile/file_00000000b6147206b77045982dd66a8a - Shashank kumar saha.webp";
import shivam_bharti from "../assets/profile/IMG-20251222-WA0003 - shivam bharti.webp";
import Tanisha_T from "../assets/profile/Tanisha Mahato - Tanisha T.webp";
import Vaibhav_Tiwari from "../assets/profile/IMG_20260212_101906 - Vaibhav Tiwari.webp";
import yojna_rai from "../assets/profile/YOJNA KAALRAV - yojna rai.webp";
import Aditya_Ujwall from "../assets/profile/Screenshot_20260212_164247_WhatsApp - Aditya Ujwall.webp";
import ANMOL_Gohain_Baruah from "../assets/profile/IMG-20260212-WA0056 - 49. ANMOL Gohain Baruah.webp";
import Ibhav_Malviya from "../assets/profile/Screenshot_2026-02-14-14-33-32-53_1c337646f29875672b5a61192b9010f9 - Ibhav Malviya.webp";
import Anmol_Thapa from "../assets/profile/anmolth.webp";
import Aursh from "../assets/profile/arsh.webp";
import SristyP from "../assets/profile/sristy.webp";
import Card from "../components/ui/cardFlip";
import RandomLetterSwapForward from "../components/ui/random-letter-swap";
import BreathingText from "../components/ui/breathing-text";

const TeamPage = () => {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="pt-24 pb-12 px-4 md:px-12 lg:px-24 xl:px-48 max-w-7xl mx-auto">
      <h1 className="text-center text-4xl md:text-5xl font-bold text-white mb-5 mt-8">
        {isMobile ? (
          <BreathingText
            fromFontVariationSettings="'wght' 400"
            toFontVariationSettings="'wght' 900"
            transition={{ duration: 2, ease: "easeInOut" }}
            staggerDuration={0.05}
            staggerFrom="center"
          >
            Our Team
          </BreathingText>
        ) : (
          <RandomLetterSwapForward
            label="Our Team"
            reverse={true}
            className=""
          />
        )}
      </h1>

      <div className="p-2">
        <p className="text-center text-sm md:text-base font-light text-white max-w-xl mx-auto">
          "WE ARE GOING TO NEED A BIGGER SERVER...."
          <br />
          for all this talent.
        </p>
      </div>
        <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Chief Coordinator
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Dennis Ningombam"
            description={<>Attracting all the dramas.</>}
            image={Dennis_Ningombam}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Vice President"
            gmailEmail="dennisningombam02@gmail.com"
            phoneNumber="+91 9612752502"
            descriptionAlign="left"
            descriptionSize="1.5em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Overall Coordinators
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Kasturi Indrani Konwar"
            description={
              <>
                Lights on, game strong, energy unmatched.Perform like legends,
                leave like heartthrobs
              </>
            }
            image={kasturi_indrani_konwar}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="General Secretary"
            gmailEmail="Kasturi_202300412@smit.smu.edu.in"
            phoneNumber="+91 7002382495"
            descriptionAlign="left"
            descriptionSize="1.3em"
            descriptionPosition="bottom"
          />
          <Card
              title="Afsa Zafreen Ansari"
              description={
                <>
                  "When creativity leads and unity follows, Kaalrav becomes
                  unstoppable."
                </>
              }
              image={Afsa_Zafreen_Ansari}
              width="200px"
              height="300px"
              titleColor="#ffffff"
              post="Cultural Secretary (Girls)"
              gmailEmail="afsazafreenansari@gmail.com"
              phoneNumber="+91 9064951567"
              descriptionAlign="left"
              descriptionSize="1.4em"
              descriptionPosition="bottom"
            />
            <Card
              title="Jay Gang"
              description={
                <>
                  Humans are lazy , affectionate, and most attractive on Earth
                </>
              }
              image={Jay_Gang}
              width="200px"
              height="300px"
              titleColor="#ffffff"
              post="Cultural Secretary (Boys)"
              gmailEmail="JAYKUMAR.GANG@GMAIL.COM"
              phoneNumber="+91 9394068535"
              descriptionAlign="left"
              descriptionSize="1.4em"
              descriptionPosition="bottom"
            />
            <Card
              title="Rohit Kumar Saha"
              description={<>“Powering the fest—one connection at a time.”</>}
              image={Rohit_Saha}
              width="200px"
              height="300px"
              titleColor="#ffffff"
              post="Technical Secretary"
              gmailEmail="saharohit293@gmail.com"
              phoneNumber="+91 7407182456"
              descriptionAlign="left"
              descriptionSize="1.3em"
              descriptionPosition="bottom"
            />
            <Card
            title="Darshan Bhujel"
            description={<>With Responsibility Comes Authority!</>}
            image={Darsham_Bhujel}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Conduct Member"
            gmailEmail="darshan_202300519@smit.smu.edu.in"
            phoneNumber="+91 9647123212"
            descriptionAlign="left"
            descriptionSize="1.5em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16" id="web-developers">
        <h2
          style={{
            textAlign: "center",
            fontSize: "26px",
            fontWeight: "bold",
            color: "#ffffff",
            marginBottom: "2rem",
          }}
        >
          Web Developers
        </h2>
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <Card
              title="Aursh Sinha"
              description={
                <>
                  Mera wala Swayam likh rha hai. <br />
                  👉🏼
                </>
              }
              image={Aursh}
              width="200px"
              height="300px"
              titleColor="#ffffff"
              post="Web Developer"
              gmailEmail="aursh.headstrong24@gmail.com"
              phoneNumber="+91 8434494442"
              descriptionAlign="left"
              descriptionSize="1.5em"
              descriptionPosition="bottom"
            />

            <Card
              title="Swayam Ghosh"
              description={
                <>
                  Mera wala Aursh likh rha hai. <br />
                  👈🏼
                </>
              }
              image={swayam_gosh}
              width="200px"
              height="300px"
              titleColor="#ffffff"
              post="Web Developer"
              gmailEmail="swayamg2005@gmail.com"
              phoneNumber="+91 8171795599"
              descriptionAlign="left"
              descriptionSize="1.5em"
              descriptionPosition="bottom"
            />

            <Card
              title="Yojna Jael Rai"
              description={<>Build slowly, build right.</>}
              image={yojna_rai}
              width="200px"
              height="300px"
              titleColor="#ffffff"
              post="Literary and Debate Secretary"
              gmailEmail="raiyojna07@gmail.com"
              phoneNumber="+91 7583998766"
              descriptionAlign="left"
              descriptionSize="2em"
              descriptionPosition="bottom"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <Card
              title="Sristy Paul"
              description={
                <>
                  Ayeee keede, zyada bak bak kiya nah....💢
                </>
              }
              image={SristyP}
              width="200px"
              height="300px"
              titleColor="#ffffff"
              post="Web Developer"
              gmailEmail="sristypaul177@gmail.com"
              phoneNumber="+91 8638202063"
              descriptionAlign="left"
              descriptionSize="1em"
              descriptionPosition="bottom"
            />

            <Card
              title="Anmol Thapa"
              description={<>Works on my Machine ;)</>}
              image={Anmol_Thapa}
              width="200px"
              height="300px"
              titleColor="#ffffff"
              post="Web Developer"
              gmailEmail="anmolth2005@gmail.com"
              phoneNumber="+91 9641903876"
              descriptionAlign="left"
              descriptionSize="2em"
              descriptionPosition="bottom"
            />
          </div>
        </div>
      </div>

      <div style={{ marginTop: "4rem" }}>
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Reception
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Diya Mallick"
            description={
              <>
                If you entered Kaalrav smoothly, thank me.
                <br />
                If you didn’t… let’s not talk about it.
              </>
            }
            image={Diya_Mallick}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Alumni Engagement Cell Representative Girls"
            gmailEmail="imdiya282@gmail.com"
            phoneNumber="+91 9942263159"
            descriptionAlign="left"
            descriptionSize="1.2em"
            descriptionPosition="bottom"
          />

          <Card
            title="Tanisha Mahato"
            description={
              <>Let me answer my phone before it starts ringing.</>
            }
            image={Tanisha_T}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            gmailEmail="tanishamahato8i@gmail.com"
            phoneNumber="+91 9060415687"
            descriptionAlign="left"
            descriptionSize="1.5em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Registration
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Vaibhav Tiwari "
            description={<>Progress over perfection, always shipping.</>}
            image={Vaibhav_Tiwari}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Alumni Representative (Boys)"
            gmailEmail="vaibhavtiwari10505@gmail.com"
            phoneNumber="+91 6387636285"
            descriptionAlign="justify"
            descriptionSize="1.7em"
            descriptionPosition="bottom"
          />

          <Card
            title="Shourya Basnett"
            description={
              <>
                Strong, friendly CSE Data Science warrior library rep by day,
                boxer-martial artist by grind.
              </>
            }
            image={Shourya_Basnett}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Library Representative"
            gmailEmail="pucushourya@gmail.com"
            phoneNumber="" //no phone number
            descriptionAlign="justify"
            descriptionSize="1.2em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Invitation & PR
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Arka Bera"
            description={<>Turning ideas into impact, one step at a time</>}
            image={Arka_Bera}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            gmailEmail="arkabera2004@gmail.com"
            phoneNumber="+91 94339 26968"
            descriptionAlign="justify"
            descriptionSize="1.6em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Accommodation
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Anmol Gohain Baruah"
            description={
              <>Be it in the class or be on the field I’ve got it all</>
            }
            image={ANMOL_Gohain_Baruah}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Sports secretary"
            gmailEmail="anmol.gb.07@gmail.com"
            phoneNumber="+91 9395227035"
            descriptionAlign="left"
            descriptionSize="1.5em"
            descriptionPosition="bottom"
          />

          <Card
            title="Ibhav Malviya"
            description={<>"I like Billus, and Doggus! "</>}
            image={Ibhav_Malviya}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="TnP Secretary"
            gmailEmail="ibhavmalviya@gmail.com"
            phoneNumber="+91 6232381616"
            descriptionAlign="left"
            descriptionSize="1.5em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Hospitality & Refreshment
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Aditya Ujwall"
            description={<>Just Do It!</>}
            image={Aditya_Ujwall}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Mess Secretary (Boys)"
            gmailEmail="adityaujwall@gmail.com"
            phoneNumber="93349 40509"
            descriptionAlign="left"
            descriptionSize="1.4em"
            descriptionPosition="bottom"
          />

          <Card
            title="Arushi Thakur"
            description={<>How do you call Hulk with respect? Banner-Jee.</>}
            image={Arushi}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Mess Secretary (Girls)"
            gmailEmail="arushithakur18805@gmail.com"
            phoneNumber="+91 7908727310"
            descriptionAlign="left"
            descriptionSize="1.4em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Event Management
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <Card
              title="Jay Gang"
              description={
                <>
                  Humans are lazy , affectionate, and most attractive on Earth
                </>
              }
              image={Jay_Gang}
              width="200px"
              height="300px"
              titleColor="#ffffff"
              post="Cultural Secretary (Boys)"
              gmailEmail="JAYKUMAR.GANG@GMAIL.COM"
              phoneNumber="+91 9394068535"
              descriptionAlign="left"
              descriptionSize="1.4em"
              descriptionPosition="bottom"
            />

            <Card
              title="Afsa Zafreen Ansari"
              description={
                <>
                  "When creativity leads and unity follows, Kaalrav becomes
                  unstoppable."
                </>
              }
              image={Afsa_Zafreen_Ansari}
              width="200px"
              height="300px"
              titleColor="#ffffff"
              post="Cultural Secretary (Girls)"
              gmailEmail="afsazafreenansari@gmail.com"
              phoneNumber="+91 9064951567"
              descriptionAlign="left"
              descriptionSize="1.4em"
              descriptionPosition="bottom"
            />
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Emcee
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Tanisha Mahato"
            description={
              <>Welcome to the world where it might welcome you back.</>
            }
            image={Tanisha_T}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            gmailEmail="tanishamahato8i@gmail.com"
            phoneNumber="+91 9060415687"
            descriptionAlign="left"
            descriptionSize="1.3em"
            descriptionPosition="bottom"
          />

          <Card
            title="Ketan Choudhury"
            description={<>"Your favorite host’s favorite host."</>}
            image={Ketan_Choudhury}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            gmailEmail="ketanchoudhury1783@gmail.com"
            phoneNumber="+91 9101942583"
            descriptionAlign="left"
            descriptionSize="1.4em"
            descriptionPosition="bottom"
          />

          <Card
            title="Amartya Bhaskar"
            description={
              <>
                “Tough times never last, but tough people do. – Robert H.
                Schuller”
              </>
            }
            image={Amartya_Bhaskar}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            gmailEmail="bhaskaramartya98@gmail.com"
            phoneNumber="+91 7320069797"
            descriptionAlign="left"
            descriptionSize="1.4em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Sponsorship
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Palak Agarwal"
            description={<>Nothing!!</>}
            image={Palak_Agarwal}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="T & P Secretary"
            gmailEmail="agarwalpalak.work@gmail.com"
            phoneNumber="+91 7001705149"
            descriptionAlign="left"
            descriptionSize="1.5em"
            descriptionPosition="bottom"
          />

          <Card
            title="Shivam Bharti"
            description={
              <>More than a fest, it's a feeling you'll remember forever</>
            }
            image={shivam_bharti}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            gmailEmail="shivambharti9939@gmail.com"
            phoneNumber="+91 9122648018"
            descriptionAlign="left"
            descriptionSize="1.4em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Food Stall
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Bhagyodaya Rai"
            description={
              <>
                Responsible, proactive, detail-oriented person who gets things
                organized and done efficiently.
              </>
            }
            image={Bhagyodaya_Rai}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            gmailEmail="bhagyodayarai991@gmail.com"
            phoneNumber="+91 7866848645"
            descriptionAlign="left"
            descriptionSize="1.2em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Technical(Stage,Light & Sound)
        </h2>
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <Card
              title="Rohit Kumar Saha"
              description={<>“Powering the fest—one connection at a time.”</>}
              image={Rohit_Saha}
              width="200px"
              height="300px"
              titleColor="#ffffff"
              post="Technical Secretary"
              gmailEmail="saharohit293@gmail.com"
              phoneNumber="+91 7407182456"
              descriptionAlign="left"
              descriptionSize="1.3em"
              descriptionPosition="bottom"
            />
            <Card
              title="Shahid Irfan Hussain"
              description={
                <>
                  "Lights blazing, spirit rising, passion unstoppable. Play like
                  champions, exit like icons."
                </>
              }
              image={Sahid_Irfan_Hussain}
              width="200px"
              height="300px"
              titleColor="#ffffff"
              gmailEmail="shahidirfanh@gmail.com"
              phoneNumber="+91 9954618183"
              descriptionAlign="left"
              descriptionSize="1.2em"
              descriptionPosition="bottom"
            />
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Security
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Darshan Bhujel"
            description={<>With Responsibility Comes Authority!</>}
            image={Darsham_Bhujel}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Conduct Member"
            gmailEmail="darshan_202300519@smit.smu.edu.in"
            phoneNumber="+91 9647123212"
            descriptionAlign="left"
            descriptionSize="1.5em"
            descriptionPosition="bottom"
          />

          <Card
            title="Prachurjya Ray"
            description={<>With great power comes great responsibilities!</>}
            image={Prachurjya_Ray}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            gmailEmail="prachurjya_202300558@smit.smu.edu.in"
            phoneNumber="+91 "
            descriptionAlign="left"
            descriptionSize="1.4em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Judging & Prize Distribution & valedictory
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Ananya Gupta"
            description={<>Lights on, spirits high - KAALRAV is calling !</>}
            image={Ananya_Gupta}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Social media secretary"
            gmailEmail="ananyagupta96311@gmail.com"
            phoneNumber="+91 9942662563"
            descriptionAlign="left"
            descriptionSize="1.5em"
            descriptionPosition="bottom"
          />

          <Card
            title="Sanjeevni Aryan"
            description={<>Your brain is dramatic. Calm it ;)</>}
            image={Sanjeevni_Aryan}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Psychology Representative"
            gmailEmail="sanjeevni_202338102@smit.smu.edu.in"
            phoneNumber="+91 9933073642"
            descriptionAlign="left"
            descriptionSize="1.5em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Art & Decor
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Shashank Kumar Saha"
            description={<>If you want to shoot, then shoot. Don’t talk.</>}
            image={Shashank_kumar_saha}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Gender Champion (Boys)"
            gmailEmail="sk927saha@gmail.com"
            phoneNumber="+91 7856034447"
            descriptionAlign="left"
            descriptionSize="1.4em"
            descriptionPosition="bottom"
          />
          <Card
            title="Gunnidhi Singhi"
            description={
              <>
                Tall, occasionally brilliant, frequently "wait what?", and 100%
                powered by crunching snacks instead of actual studying !
              </>
            }
            image={Gunnidhi_Singhi}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Gender Champion (Girls)"
            gmailEmail="gunnidhi_202400177@smit.smu.edu.in"
            phoneNumber="+91 9101627368"
            descriptionAlign="left"
            descriptionSize="1.1em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Advertisement, Printing, Media & Event Report
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Akash Nath"
            description={<>From art to edits, I bring ideas alive</>}
            image={Akash_Nath}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            gmailEmail="akash_202300522@smit.smu.edu.in"
            phoneNumber="+91 9954885953"
            descriptionAlign="left"
            descriptionSize="1.5em"
            descriptionPosition="bottom"
          />

          <Card
            title="Ananya Gupta"
            description={<>Lights on, spirits high - KAALRAV is calling !</>}
            image={Ananya_Gupta}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="Social media secretary"
            gmailEmail="ananyagupta96311@gmail.com"
            phoneNumber="+91 9942662563"
            descriptionAlign="left"
            descriptionSize="1.5em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Travel and Liaisoning
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Kasturi Indrani Konwar"
            description={
              <>
                Lights on, game strong, energy unmatched.Perform like legends,
                leave like heartthrobs
              </>
            }
            image={kasturi_indrani_konwar}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            post="General Secretary"
            gmailEmail="Kasturi_202300412@smit.smu.edu.in"
            phoneNumber="+91 7002382495"
            descriptionAlign="left"
            descriptionSize="1.3em"
            descriptionPosition="bottom"
          />

          <Card
            title="Dristanta Deb"
            description={<>All-rounder energy with unstoppable vibes.</>}
            image={Dristanta_deb}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            gmailEmail="dristantadeb35@gmail.com"
            phoneNumber="+91 6003506933"
            descriptionAlign="left"
            descriptionSize="1.3em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Photography
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Shahid Irfan Hussain"
            description={
              <>
                "Lights blazing, spirit rising, passion unstoppable. Play like
                champions, exit like icons."
              </>
            }
            image={Sahid_Irfan_Hussain}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            gmailEmail="shahidirfanh@gmail.com"
            phoneNumber="+91 9954618183"
            descriptionAlign="left"
            descriptionSize="1.2em"
            descriptionPosition="bottom"
          />

          <Card
            title="Abhishek Rai"
            description={<>Hi !</>}
            image={Abhisek_Rai}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            gmailEmail="rai40366@gmail.com"
            phoneNumber="+91 9932121463"
            descriptionAlign="left"
            descriptionSize="3em"
            descriptionPosition="bottom"
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Designing
        </h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          <Card
            title="Arve Mohan Garg"
            description={
              <>
                "It's gonna be legend <br />Wait for it......<br />Dary!!
                <br />Legendary!!"
              </>
            }
            image={arve_garg}
            width="200px"
            height="300px"
            titleColor="#ffffff"
            gmailEmail="arve_202400034@smit.smu.edu.in"
            phoneNumber="+91 8168932901"
            descriptionAlign="left"
            descriptionSize="1.2em"
            descriptionPosition="bottom"
          />
        </div>
      </div>
    </div>
  );
};

export default TeamPage;
