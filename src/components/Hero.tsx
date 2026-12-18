import HomeHero from '@/components/sections/HomeHero'
import SeasonalNotice from '@/components/sections/SeasonalNotice'
import HomeFaq from '@/components/sections/HomeFaq'
import HomeNews from '@/components/sections/HomeNews'
import BlogPreviewSlider from './BlogPreviewSlider'

export default function Hero() {
  return (
    <section className="mt-0 hero-font">
      <HomeHero />
      <SeasonalNotice />
      <HomeFaq />
      <HomeNews />
      <BlogPreviewSlider />
    </section>
  )
}
