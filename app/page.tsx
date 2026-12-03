"use client"

import { useRef } from "react"

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils"
import StackingCards, {StackingCardItem} from "@/components/fancy/blocks/stacking-cards"
import CenterUnderline from "@/components/fancy/text/underline-center";
import Carousel from "@/components/Carousel";
import FlipCard from "@/components/FlipCard";

const cards = [
  {
    bgColor: "bg-[#204294]",
    title: "Próximos Eventos",
    description:
      "Presentamos nuestros próximos eventos. Lorem ipsum dolor sit amet consectetur adipiscing elit senectus etiam, habitasse taciti litora gravida dignissim scelerisque dui phasellus pharetra, risus imperdiet molestie magnis aliquam donec condimentum nunc.",
    images: [
      { title: 'Evento futuro 1', description: '01/01/2027', image: 'https://amiac.org/images/event01.jpeg' },
      { title: 'Evento futuro 2', description: '02/01/2027', image: 'https://amiac.org/images/event02.jpeg' },
      { title: 'Evento futuro 3', description: '03/01/2027', image: 'https://amiac.org/images/event03.jpeg' }
    ]
  },
  {
    bgColor: "bg-[#3a5cae]",
    title: "Eventos Pasados",
    description:
      "Presentamos nuestros eventos pasados. Lorem ipsum dolor sit amet consectetur adipiscing elit senectus etiam, habitasse taciti litora gravida dignissim scelerisque dui phasellus pharetra, risus imperdiet molestie magnis aliquam donec condimentum nunc.",
    images: [
      { title: 'Evento pasado 1', description: '01/01/2026', image: 'https://amiac.org/images/event01.jpeg' },
      { title: 'Evento pasado 2', description: '02/01/2026', image: 'https://amiac.org/images/event02.jpeg' },
      { title: 'Evento pasado 3', description: '03/01/2026', image: 'https://amiac.org/images/event03.jpeg' }
    ]
  },
  {
    bgColor: "bg-[#204294]",
    title: "Nuestros Miembros",
    description:
      "Presentamos a nuestros miembros. Lorem ipsum dolor sit amet consectetur adipiscing elit senectus etiam, habitasse taciti litora gravida dignissim scelerisque dui phasellus pharetra, risus imperdiet molestie magnis aliquam donec condimentum nunc.",
    images: [
      { userId: '1', userName: 'John Doe', userImage: 'https://amiac.org/img/miembro/numero/0294.jpeg', brief: 'Lorem ipsum dolor sit amet consectetur adipiscing elit senectus etiam, habitasse taciti litora gravida dignissim scelerisque dui phasellus pharetra, risus imperdiet molestie magnis aliquam donec condimentum nunc. Montes felis ullamcorper tempus quam ultricies eget nibh, fusce justo bibendum est platea quis, porta proin aliquam nascetur lacus morbi. Curae placerat ac nec accumsan sem mattis tristique non integer, metus tincidunt sollicitudin massa scelerisque lacinia penatibus litora nullam vel, porta nascetur magnis vitae elementum rhoncus vestibulum dui.' },
      { userId: '2', userName: 'Jane Doe', userImage: 'https://amiac.org/img/miembro/numero/0061.jpg', brief: 'Lorem ipsum dolor sit amet consectetur adipiscing elit senectus etiam, habitasse taciti litora gravida dignissim scelerisque dui phasellus pharetra, risus imperdiet molestie magnis aliquam donec condimentum nunc. Montes felis ullamcorper tempus quam ultricies eget nibh, fusce justo bibendum est platea quis, porta proin aliquam nascetur lacus morbi. Curae placerat ac nec accumsan sem mattis tristique non integer, metus tincidunt sollicitudin massa scelerisque lacinia penatibus litora nullam vel, porta nascetur magnis vitae elementum rhoncus vestibulum dui.' },
      { userId: '3', userName: 'Davi Jones', userImage: 'https://amiac.org/img/miembro/numero/0024.jpg', brief: 'Lorem ipsum dolor sit amet consectetur adipiscing elit senectus etiam, habitasse taciti litora gravida dignissim scelerisque dui phasellus pharetra, risus imperdiet molestie magnis aliquam donec condimentum nunc. Montes felis ullamcorper tempus quam ultricies eget nibh, fusce justo bibendum est platea quis, porta proin aliquam nascetur lacus morbi. Curae placerat ac nec accumsan sem mattis tristique non integer, metus tincidunt sollicitudin massa scelerisque lacinia penatibus litora nullam vel, porta nascetur magnis vitae elementum rhoncus vestibulum dui.' },
    ],
    users: true
  }
]


export default function Home() {
  const container = useRef<HTMLDivElement>(null)

  return (
    <>
    <div
      className="h-[690px] bg-white overflow-auto text-white"
      ref={container}
    >
      <StackingCards
        totalCards={cards.length}
        scrollOptions={{ container: container }}
      >
        <div className="relative h-[400px] overflow-hidden">
          <div className="absolute top-0 bottom-0 rigth-0 left-0 h-[100%] w-[100%] bg-no-repeat bg-size-[100%] transform-[skewY(-6deg)] origin-top-left brightness-[50%] bg-[url('https://amiac.org/images/event01.jpeg')]"></div>
          <div className="absolute flex justify-center w-[100vw]">
            <div className="w-[100%] px-10 flex justify-between items-center">
              <div className="bg-white w-[175px] p-[10px] mt-[2.5em]">
                <Link className="" href="#">
                  <Image src={'https://amiac.org/img/logo/logo-amiac.png'} alt="AMIAC Logo" height={300} width={300}/>
                </Link>
              </div>

              <div className="flex justify-between items-center text-white text-center w-[60%]">
                <Link className="" href="#">
                  <CenterUnderline>Inicio</CenterUnderline>
                </Link>
                <Link className="" href="#">
                  <CenterUnderline>¿Quiénes Somos?</CenterUnderline>
                </Link>
                <Link className="" href="#">
                  <CenterUnderline>Consejo</CenterUnderline>
                </Link>
                <Link className="" href="#">
                  <CenterUnderline>Académicos Miembros</CenterUnderline>
                </Link>
                <Link className="" href="#">
                  <CenterUnderline>Eventos</CenterUnderline>
                </Link>
                <Link className="" href="#">
                  <CenterUnderline>Publicaciones</CenterUnderline>
                </Link>
              </div>
            </div>
          </div>
    </div>
        {cards.map(({ bgColor, description, title, images, users }, index) => {
          return (
            <StackingCardItem key={index} index={index} className="h-[620px]">
              <div
                className={cn(
                  bgColor,
                  "h-[80%] sm:h-[70%] flex-col sm:flex-row aspect-video px-8 py-10 flex w-11/12 rounded-3xl mx-auto relative"
                )}
              >
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="font-bold text-2xl mb-5">{title}</h3>
                  <p>{description}</p>
                </div>

                <div className="w-full sm:w-1/2 rounded-xl aspect-video relative overflow-hidden">
                  <Carousel
                    items={!users ? images : images
                      .map(({userName, userId, userImage, brief}, index) => {
                      return <FlipCard
                        front={
                          <div className="flex flex-col place-content-end bg-no-repeat bg-cover bg-center h-[100%] w-[100%]" style={{ backgroundImage: `url('${userImage}')` }}>
                            <div className="bg-[#204294] p-3">
                              <h2>{userName}</h2>
                              <h3>{userId}</h3>
                            </div>
                          </div>
                        }
                        back={
                          <div className="p-[24px] h-[100%] overflow-auto">
                            <h2>{userName}</h2>
                              <h3>{userId}</h3>
                            <p>{brief}</p>
                          </div>
                        }
                        axis="y"
                        tilt={false}
                        flipOnClick
                        hoverScale={1.01}
                        stiffness={90}
                        damping={20}
                        width={300}
                        height={290}
                        radius={21}
                        background="#27272a"
                        color="#f5f5f5"
                        shadowColor="#000000"
                      />
                    })
                  }
                    baseWidth={users ? 300 : 600}
                    aspectRatio={users ? 1 : 2}
                    effect="scale"
                    indicator="dots"
                    frame
                    arrows
                    loop
                    autoplay={true}
                    autoplayDelay={3000}
                    pauseOnHover={true}
                    theme="dark"
                    peek={0}
                    gap={16}
                    radius={12}
                    draggable
                    round={false}
                  />
                </div>
              </div>
            </StackingCardItem>
          )
        })}

        <div className="w-full h-70 relative overflow-hidden bg-[#878787]">
          <div className="flex justify-between absolute px-16 py-8 w-[100%]">
            <div className="first-column">
              <h1 className="font-bold text-3xl pb-8">ACADEMIA MEXICANA DE INFORMÁTICA, A.C.</h1>
              <div className="flex gap-[7em]">
                <div className="flex flex-col">
                  <Link className="" href="#">
                    <CenterUnderline>Inicio</CenterUnderline>
                  </Link>
                  <Link className="" href="#">
                    <CenterUnderline>¿Quiénes Somos?</CenterUnderline>
                  </Link>
                  <Link className="" href="#">
                    <CenterUnderline>Consejo</CenterUnderline>
                  </Link>
                </div>
                <div className="flex flex-col">
                  <Link className="" href="#">
                    <CenterUnderline>Académicos Miembros</CenterUnderline>
                  </Link>
                  <Link className="" href="#">
                    <CenterUnderline>Eventos</CenterUnderline>
                  </Link>
                  <Link className="" href="#">
                    <CenterUnderline>Publicaciones</CenterUnderline>
                  </Link>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-between h-[15em]">
              <div>
                <h1 className="font-bold text-3xl pb-8">Redes sociales</h1>
                <div className="flex gap-4 pb-4">
                  <Link className="" href="#">
                    <img src="https://amiac.org/img/redessociales/fb.svg" className="h-[30px]" alt="fb"></img>
                  </Link>
                  <Link href="#">
                    <img src="https://amiac.org/img/redessociales/ig.svg" className="h-[30px]" alt="ig"></img>
                  </Link>
                  <Link href="#">
                    <img src="https://amiac.org/img/redessociales/li.svg" className="h-[30px]" alt="li"></img>
                  </Link>
                  <Link href="#">
                    <img src="https://amiac.org/img/redessociales/x.svg" className="h-[30px]" alt="x"></img>
                  </Link>
                </div>
                <Link className="" href="#">
                  <CenterUnderline>Aviso de Privacidad</CenterUnderline>
                </Link>
              </div>
              <div>
                <span>© COPYRIGHT 2026. Todos los derechos reservados</span>
              </div>
            </div>
          </div>
        </div>
      </StackingCards>
    </div>

    
    </>
  );
}