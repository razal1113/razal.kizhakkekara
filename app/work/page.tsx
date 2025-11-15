"use client";
import React from "react";
import "../work.css";
import "../header.css";
import FullpageProviderWork from "@/components/fullpageProviderWork";
import { Cursor } from "@/components/cursor";
import { HeaderNavigation } from "@/components/headerNavigation";
import { WorkSection } from "@/components/workPage/workSection";

const projectsData = [
  {
    title: (
      <>
        Negative <br /> Films
      </>
    ),
    description: "Nextjs Site",
    link: "https://negative-films-beryl.vercel.app/",
    imageLink: "/img/projects/P1.jpg",
  },
  {
    title: (
      <>
        Algora <br /> Your Own Ai
      </>
    ),
    description: "Next.js Site",
    link: "https://algora-apgs.vercel.app/",
    imageLink: "/img/projects/P2.jpg",
  },
  {
    title: (
      <>
        Polite <br /> Chaos
      </>
    ),
    description: "Next.js Site",
    link: "https://politechaos.vercel.app/",
    imageLink: "/img/projects/P3.jpg",
  },
  {
    title: (
      <>
        Terrene <br /> mockup
      </>
    ),
    description: "mockup project",
    link: "https://terrene-psi.vercel.app/",
    imageLink: "/img/projects/P4.jpg",
  },

  {
    title: (
      <>
        Damian <br /> Portfolio
      </>
    ),
    description: "Webflow Site",
    link: "https://damian-xi.vercel.app/",
    imageLink: "/img/projects/P5.png",
  },
  {
    title: (
      <>
        OFFMARKET <br /> Website
      </>
    ),
    description: "UI Design",
    link: "https://offmarkett.netlify.app/",
    imageLink: "/img/projects/P6.png",
  },
];
//test
export default function WorkPage() {
  return (
    <>
      <Cursor />
      <HeaderNavigation />
      <FullpageProviderWork>
        <div id="fullpage">
          <div className="background">
            PROJECTS
            <br />
            PROJECTS
          </div>

          {projectsData.map((item, index) => (
            <WorkSection
              key={index}
              item={item}
              index={index}
              length={projectsData.length}
              color={index % 2 !== 0 ? "Light" : "Dark"}
            />
          ))}
        </div>
      </FullpageProviderWork>
    </>
  );
}
