import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Data } from './Data';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import './analyst.css'

const Analyst = () => {
  const [preview, setPreview] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!preview) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [preview]);

  return (
    <section className="project container section" id='dataanalyst'>
    <h2 className='section_title'>Olist Business Intelligence</h2>
    <a className='section_subtitle' href='https://data-analyst-frontend.onrender.com' target='_blank' rel='noopener noreferrer'>https://data-analyst-frontend.onrender.com</a>
    <Swiper className="project_container"
      spaceBetween={50}
      slidesPerView={1}
      navigation={true}
      pagination={{
          clickable: true,
        }}
      loop={true}
      breakpoints={{
          640: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 2,
          },
        }}
        modules={[Pagination]}
    >
      {Data.map((item) => (
        <SwiperSlide key={item.id} className="project-swiper">
          <div>
              <button type="button" className='image-card tripmate-preview-trigger'
                aria-label={`Enlarge ${item.title} screenshot`}
                onClick={() => setPreview(item)}>
                  <img src={item.image} alt={item.title} className='projectImg'/>
              </button>
            <div className='project_card'>
              <h3 className='project_name'>{item.title}</h3>
              <p className='description'>{item.description}</p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
    <dialog ref={dialogRef} className="tripmate-preview"
      aria-label={preview ? `${preview.title} screenshot` : 'Screenshot preview'}
      onCancel={() => setPreview(null)}
      onClick={(event) => {
        if (event.target === event.currentTarget) setPreview(null);
      }}>
      {preview && <div className="tripmate-preview-content">
        <button type="button" className="tripmate-preview-close"
          aria-label="Close screenshot preview" onClick={() => setPreview(null)} autoFocus>
          ×
        </button>
        <img src={preview.image} alt={preview.title} />
        <p>{preview.title}</p>
      </div>}
    </dialog>
  </section>
  )
}

export default Analyst
