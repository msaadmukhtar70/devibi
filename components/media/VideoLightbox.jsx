// /components/media/VideoLightbox.jsx
"use client";
import { useState } from "react";
import Image from "next/image";
import FsLightbox from "fslightbox-react";
import VideoPlayButton from "./VideoPlayButton";

export default function VideoLightbox() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="relative overflow-hidden rounded-[30px] lg:rounded-[50px]">
        <Image
          src="/assets/img_placeholder/th-1/funfact-image.jpg"
          alt="Behind the design"
          width={721}
          height={784}
          className="h-80 w-full object-cover object-center lg:h-[35rem] xl:h-full"
        />
        <VideoPlayButton onClick={() => setOpen((current) => !current)} />
      </div>
      <FsLightbox toggler={open} sources={["https://www.youtube-nocookie.com/watch?v=3nQNiWdeH2Q"]} />
    </>
  );
}
