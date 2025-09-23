import cancion from "../assets/song.mp3";
import Countdown from "./Countdown";
import InstagramWall from "./InstagramWall";
import GoogleCalendarButton from "./GoogleCalendarButton";
import DressCode from "./DressCode";
import DatosBancarios from "./DatosBancarios";
import Asistencia from "./Asistencia";
import Footer from "./Footer";
import TextoFinal from "./TextoFinal";
import MusicScreen from "./MusicScreen";
import { GalleryPraga } from "./GalleryPraga";
import LugaresPraga from "./LugaresPraga";
import hojasVerdes2 from "../assets/hojasVerdes2.svg";
import hojasVerdesIzq from "../assets/hojasVerdesIzq.svg";

const Invitacion = () => {


  const targetDate = new Date("2025-11-16T11:15:00-03:00");

  const colorPrincipal =  "#a4bba4"
  const colorSecundario =  "#a4bba4"

  return (
    <div className="w-full relative font-modernaText overflow-hidden">
        <div className="absolute">
          <MusicScreen cancion={cancion} />
        </div>
      <div className="relative flex flex-col items-center justify-start pt-28 md:pt-40 h-screen w-full text-center bg-fondo-praga-mobile md:bg-fondo-praga bg-cover bg-no-repeat">
        <div className="absolute inset-0 bg-black bg-opacity-60" />
        <img 
          src="https://res.cloudinary.com/dfschbyq2/image/upload/v1758581644/ede736f5-0069-4dd3-acb4-e21f0bd8ad9a_k3tppv.jpg" 
          alt="Fondo nombres" 
          className="absolute inset-0 w-full h-full object-cover opacity-50" 
        />
        <div
          data-aos="fade-in"
          className="relative z-10 flex flex-col items-center text-center"
        >
          <p className="text-md md:text-xl uppercase tracking-widest text-white mb-5 font-montserrat">
            ¡Nos Casamos!
          </p>
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-2 font-tangerine">
            Diego &amp; Jimena
          </h1>
          <p className="text-lg md:text-xl text-white font-montserrat">16 / 11 / 2025</p>
        </div>
      </div>
      <div>
          <section
            id="contador"
            className="bg-beige w-full flex flex-col items-center justify-center gap-y-5 py-10 font-thin"
          >
            <Countdown
              containerClasses={
                "w-full flex flex-col justify-center items-center gap-y-5 font-montserrat"
              }
              targetDate={targetDate}
            />
          </section>
        
        <LugaresPraga
            linkCeremonia="https://maps.app.goo.gl/ti4NALQacYfefyg76"
            nombreIglesia="Iglesia Medalla Milagrosa"
            horaIglesia="11:15 hs"
            linkCivil=""
            linkFiesta="https://maps.app.goo.gl/CH2jfSL2ZdhewfHr5"
            nombreSalon="Salón Meca"
            horaFiesta="12:00 hs"
            horaCivil="21:15hs"
            claseContainer="flex flex-col md:flex-row items-center justify-center gap-8 my-8 font-montserrat"
            claseTexto="text-gray-900"
        />
        <section className="mb-16">
            <GalleryPraga
              text="Nosotros"
              sectionClass="bg-white text-gray-700 font-montserrat"
              images={[
                {
                  index: 1,
                  img: "https://res.cloudinary.com/dfschbyq2/image/upload/v1758581645/74b5888e-f9a3-4716-abff-b4e1cf1df5bb_uqxqv1.jpg",
                },
                {
                  index: 2,
                  img: "https://res.cloudinary.com/dfschbyq2/image/upload/v1758581644/f1457312-c90a-493a-834c-38dff9d1daf4_ov9zef.jpg",
                },
                {
                  index: 3,
                  img: "https://res.cloudinary.com/dfschbyq2/image/upload/v1758581644/a83b9291-a019-46bd-88c7-742bcedd5a3b_rrne1h.jpg",
                },
                {
                  index: 4,
                  img: "https://res.cloudinary.com/dfschbyq2/image/upload/v1758581644/2f3a9d27-0fe8-4683-969c-f0d5247bcdd1_mr783a.jpg",
                },
                {
                  index: 5,
                  img: "https://res.cloudinary.com/dfschbyq2/image/upload/v1758581644/829b8591-c072-40e1-bbb6-a6216d88f2a9_mkloer.jpg",
                },
                {
                  index: 6,
                  img: "https://res.cloudinary.com/dfschbyq2/image/upload/v1758582465/246fdaad-0489-4c39-b22a-888dd645520b_grnzzr.jpg",
                },
              ]}
            />
          
        </section>
          <div className="bg-[#a4bba4] text-center text-white relative font-montserrat px-3">
            <GoogleCalendarButton
              background={{backgroundColor: colorPrincipal}}
              titleCalendar="Casamiento de Diego y Jimena"
              fechaComienzo="20251116T111500"
              fechaFin="20251116T190000"
              salon="Santuario Ntra. Sra. de la Medalla Milagrosa, Buenos Aires"
              imgClass="text-white"
              buttonClass="bg-white hover:bg-transparent text-gray-800 hover:text-white border-white"
            />
          </div>
          <div className="relative">
          <img
              src={hojasVerdesIzq}
              alt="Decoración"
              className="absolute left-[-80px] lg:left-[-50px] top-1/2 transform -translate-y-1/2 w-40 lg:w-52 opacity-70"
            />
              <DressCode dress_code="Formal" />
            <img
              src={hojasVerdes2}
              alt="Decoración"
              className="absolute right-[-80px] lg:right-[-50px] top-1/2 transform -translate-y-1/2 w-40 lg:w-52 opacity-70"
            />
          </div>
          <DatosBancarios
            texto="La casa está armada, así que no te la compliques! Lo más importante es que nos acompañes en este día tan especial para nosotros regalándonos tu presencia."
            texto2="Si lo deseás y podés, se abona por adulto $20.000 el cubierto, dentro de un sobre y completamente anónimo ( se entrega en el salón )"
            claseContenedor=" text-white font-montserrat"
            claseBoton="border-2 border-blue-900 bg-white py-3 px-6 text-gray-800 rounded-full hover:bg-gray-100 hover:text-gray-800 transform transition-transform duration-300 ease-in-out"
            textSize="text-lg"
            background={{backgroundColor: colorPrincipal}}
            styleBotonModal={{ backgroundColor: 'white',  borderColor: 'white'}}
            claseBotonModal={{backgroundColor: colorSecundario, borderColor: colorSecundario}}
            styleBorderModal={{ borderColor: colorPrincipal }}
            styleTextColor={{ color: colorPrincipal }}
            cbu=""
            alias="SOPLABA.ARROZ.ABEJA"
            banco="Banco Nación"
            nombre="Aldana Romina Sosa"
            borderModal="border-blue-500"
            textColor="text-blue-500"
          />
          <Asistencia
            clase="pt-10 bg-fondo-banner font-montserrat"
            claseButton="border-2 py-3 px-6 rounded-full border-gray-800 hover:border-gray-700 hover:bg-white hover:text-gray:800"
            linkAsistencia="https://docs.google.com/forms/d/e/1FAIpQLSc4dH7Z9hgkfSDtjj7lS8Hs-pR56I1tMllQ2cEMPkKauRVMIQ/viewform?usp=header"
          />
        <TextoFinal textoFinal="Por favor confirmar asistencia antes del 06/11" textClass="font-cormorantGaramond text-2xl text-gray-600 italic"/>
        <Footer />
      </div>
    </div>
  );
};

export default Invitacion;
