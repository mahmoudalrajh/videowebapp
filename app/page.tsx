'use client';

import { randomID } from '@/utils';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Home() {
  const [roomID, setRoomID] = useState('');
  const router = useRouter()

  const handleClick = () => {
    const id = roomID || randomID(5)
    const path = `/call/${id}`
    router.push(path);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-5xl mb-8 text-black dark:text-white">ZegoCloud</h1>
      <div className='flex flex-col gap-4 items-center max-w-sm w-full'>
      <input
        type="text"
        value={roomID}
        onChange={(e) => setRoomID(e.target.value)}
        placeholder="Enter room ID (optional)"
        className="border border-black px-4 py-2 rounded-sm w-full px-20" />
        <button className='bg-blue-500 px-4 py-2 w-full hover:bg-blue-600 cursor-pointer' onClick={handleClick}>Join Room</button>
      
    </div>
    </div>
  );
}