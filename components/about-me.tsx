"use client";

// Library/Module Imports
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

// Project Imports
import timelineData from "@/data/timeline-data";
import contactInfo from "@/data/contact-info";
import HorizontalTimeline from "@/components/horizontal-timeline";
import VerticalTimeline from "@/components/vertical-timeline";

export default function AboutMePage() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      const currentWidth = window.innerWidth;
      setWidth(currentWidth);
    };

    // Initial window width trigger since SSR does not provide a window object (client object)
    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="bg-gray-900 w-full p-10">
      <div className="flex flex-col xl:flex-row justify-evenly items-center xl:items-start text-white">
        <div className="mt-8 w-full flex flex-col items-center md:w-2/3 xl:w-1/3">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-2/3 bg-white rounded-full"
          >
            <Image
              src={"/Me.jpg"}
              alt="A picture of me"
              className="rounded-full w-full h-auto p-2"
              width={0}
              height={0}
              sizes="100vw"
            />
          </motion.div>
          <div className="mt-12 h-12 flex justify-around items-center gap-x-4 w-full xl:w-3/4">
            {contactInfo.map((contact, index) => {
              return (
                <motion.button
                  key={index}
                  className="border p-2 rounded-lg w-1/3"
                  whileHover={{ scale: 1.25 }}
                >
                  <Link target="_blank" href={contact.socialLink}>
                    {contact.socialName}
                  </Link>
                </motion.button>
              );
            })}
          </div>
        </div>
        <div className="xl:w-3/5">
          <h2 className="text-5xl my-8">Eric Chen</h2>
          <div className="flex flex-col gap-y-8 leading-relaxed w-full lg:text-lg xl:w-11/12">
            <p>
              {`Hi there! My name's Eric, and I'm a software engineer passionate about building seamless, user-friendly, and reliable applications. I've gained extensive hands-on experience with technologies including React, TypeScript, Next.js, Python, Go, Kubernetes, and AWS, contributing to a variety of complex projects across frontend, backend, and cloud-native development.`}
            </p>
            <p>
              {`My work spans designing intuitive, minimalistic interfaces to building distributed backend systems, orchestrating CI/CD pipelines, and developing scalable cloud infrastructure. I've also integrated numerous third-party tools and platforms, enabling teams to streamline workflows, improve observability, and deliver better end-user experiences.`}
            </p>
            <p>
              {`Beyond coding, I enjoy building custom mechanical keyboards, assembling unique PCs, and capturing life's moments through photography. I'm always excited to connect with like-minded engineers, share ideas, and collaborate on impactful projects.`}
            </p>
            <p></p>
          </div>
        </div>
      </div>
    </div>
  );
}
