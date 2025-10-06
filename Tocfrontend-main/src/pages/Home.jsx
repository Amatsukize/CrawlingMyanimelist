// src/components/AnimeList.jsx

import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import { fetchAnimeList } from '../services/animeService.jsx';
import Pagination from '../components/Pagination.jsx';
import SkeletonCards from '../components/SkeletonCards.jsx';

function Home() {
  const [animes, setAnimes] = useState([]); 
  const [loading, setLoading] = useState(true); 
  const [currentPage, setCurrentPage] = useState(1);

  // 3. ใช้ useEffect เพื่อสั่งให้ดึงข้อมูลแค่ครั้งเดียวตอน Component โหลดเสร็จ
  useEffect(() => {
  
    const fetchAnimes = async () => {
      try {
        setLoading(true); 

        const data = await fetchAnimeList(currentPage);
        setAnimes(data.data);
        console.log(data.data);
      } catch (err) {
        // หากพ่อครัวโยน error มา เราก็รับไว้
       console.log(err);

      } finally {
        // ไม่ว่าจะสำเร็จหรือล้มเหลว ให้หยุดการโหลด
        setLoading(false);
      }
    };

    fetchAnimes(); // สั่งให้ฟังก์ชันทำงาน
  }, [currentPage]); // [] หมายถึงให้ทำงานแค่ครั้งเดียว

  return (
    <div className="container mx-auto px-4 py-8">

      <div className='flex justify-between items-center p-4 rounded-md mb-8'>
              <h1 className="text-3xl text-black font-bold ">Popular Animes</h1>

           <Pagination
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>
     
      
      {/* 👇 หัวใจของการจัด Row และ Column อยู่ตรงนี้! 👇 */}
      {loading ? (
        <SkeletonCards />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {animes.map((anime) => (
            <Card key={anime.ID} anime={anime} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;