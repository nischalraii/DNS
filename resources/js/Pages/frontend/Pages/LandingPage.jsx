import React from 'react'
import Hero from '@/Pages/frontend/Components/ForLanding/Hero'
import TopCategory from '@/Pages/frontend/Components/ForLanding/TopCategory'
import NewArrival from '@/Pages/frontend/Components/ForLanding/NewArrival'
import BigSale from '@/Pages/frontend/Components/ForLanding/BigSale'
import Banner from '@/Pages/frontend/Components/ForLanding/Banner'
import GuestLayout from '@/Layouts/frontend/GuestLayout'

const LandingPage = ({ sliders, advertisementBanner, promotions, categories, sections }) => {

  return (
    <>
      <GuestLayout>
        <div className='md:space-y-20 space-y-16'>
          {sliders.length > 0 && (

            <Hero sliders={sliders} />
          )}
          {categories.length > 0 && (
            <TopCategory categories={categories} />
          )}
          {sections.first.products.length > 0 && (
            <NewArrival section={sections.first} />
          )}
          {(advertisementBanner?.image || advertisementBanner?.title) && (
            <BigSale advertisementBanner={advertisementBanner} />
          )}
          <Banner promotions={promotions} />
          {sections.second.products.length > 0 && (
            <NewArrival section={sections.second} />
          )}
        </div>
      </GuestLayout>
    </>
  )
}

export default LandingPage