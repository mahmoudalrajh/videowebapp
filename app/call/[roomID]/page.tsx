"use client";

import { randomID } from "@/utils";
import { useParams } from "next/navigation";
import { useRef, useEffect } from "react";

const CallPage = () => {
  const { roomID } = useParams<{ roomID: string }>();

  const element = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Guard against SSR
    if (typeof window === 'undefined') return;

    const initZegocloud = async () => {
      const { ZegoUIKitPrebuilt } = await import("@zegocloud/zego-uikit-prebuilt");
      
      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        Number(process.env.NEXT_PUBLIC_ZEGO_APP_ID),
        process.env.NEXT_PUBLIC_ZEGO_SERVER_SECRET!,
        roomID,
        randomID(5),
        "Enter your name",
      );

      const zp = ZegoUIKitPrebuilt.create(kitToken);
      zp.joinRoom({
        container: element.current!,
        sharedLinks: [
          {
            name: 'Personal link',
            url: `${window.location.origin}?roomID=${roomID}`,
          },
        ],
        scenario: {
          mode: ZegoUIKitPrebuilt.GroupCall,
        },
        showScreenSharingButton: true,
      });
    };

    initZegocloud();
  }, [roomID]);

  return <>
  <div className="absolute top-2 left-2 z-10">ROOM ID: {roomID}</div>
  <div ref={element} className="h-screen"></div>
  </>
};
export default CallPage;