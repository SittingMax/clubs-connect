import { useEffect, useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { 
  Calendar, Clock, MapPin, Share2, ArrowDown, 
  Users, Navigation, Heart, ArrowRight, ChevronLeft, ChevronRight,
  Laptop, Landmark, Utensils, Handshake, Theater
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'

const scheduleData = [
  {
    time: "5:00 PM",
    title: "Welcome & Introduction",
    description: "A warm welcome to all attendees. Let's come together as one community and celebrate our shared heritage while embracing new opportunities."
  },
  {
    time: "5:30 PM",
    title: "Emerging Technology Session",
    description: "Exploring how technology can empower our community. Let's learn and grow together in this digital age."
  },
  {
    time: "6:00 PM",
    title: "Our Roots & Heritage",
    description: "Honoring our Meetei legacy. Celebrating our culture, traditions, and the values that bind us together as a community."
  },
  {
    time: "6:30 PM",
    title: "Children's Talent Showcase",
    description: "Our young stars take the stage! Let's support and encourage the next generation as they showcase their incredible talents."
  },
  {
    time: "7:15 PM",
    title: "Community Meal Together",
    description: "Share a meal with your community. Let's connect, converse, and create lasting bonds over delicious food."
  },
  {
    time: "7:45 PM",
    title: "Closing & Farewell",
    description: "Wrapping up with gratitude and hope. Thanking each one of you for being part of this beautiful evening."
  }
]

const categories = [
  { name: 'Cultural', icon: <Theater className="w-8 h-8 text-primary" strokeWidth={1.5} />, count: 12 },
  { name: 'Networking', icon: <Handshake className="w-8 h-8 text-secondary" strokeWidth={1.5} />, count: 8 },
  { name: 'Food', icon: <Utensils className="w-8 h-8 text-chart-3" strokeWidth={1.5} />, count: 6 },
  { name: 'Tech', icon: <Laptop className="w-8 h-8 text-chart-4" strokeWidth={1.5} />, count: 5 },
  { name: 'Heritage', icon: <Landmark className="w-8 h-8 text-chart-5" strokeWidth={1.5} />, count: 4 },
]

const attendees = [
  { initials: 'AK', color: 'oklch(0.5854 0.2041 277.1173)' },
  { initials: 'RJ', color: 'oklch(0.6354 0.2377 327.3253)' },
  { initials: 'MP', color: 'oklch(0.5789 0.1763 156.9433)' },
  { initials: 'SK', color: 'oklch(0.6476 0.1797 41.6809)' },
  { initials: 'DL', color: 'oklch(0.544 0.215 261.325)' },
]

const eventDate = new Date('2026-03-08T17:00:00')

function calculateTimeLeft() {
  const difference = +eventDate - +new Date()
  let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 }

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    }
  }
  return timeLeft
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex gap-3">
      {[
        { value: timeLeft.days, label: 'Days' },
        { value: timeLeft.hours, label: 'Hours' },
        { value: timeLeft.minutes, label: 'Mins' },
        { value: timeLeft.seconds, label: 'Secs' },
      ].map((item, i) => (
        <div key={i} className="flex flex-col">
          <motion.div 
            key={item.value}
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="w-16 h-16 md:w-20 md:h-20 bg-card border shadow-sm rounded-2xl flex items-center justify-center relative overflow-hidden group"
          >
            <span className="text-2xl md:text-3xl font-black text-foreground relative z-10 transition-transform group-hover:scale-110">
              {String(item.value).padStart(2, '0')}
            </span>
          </motion.div>
          <span className="text-xs font-bold text-muted-foreground mt-2 text-center uppercase tracking-wider">{item.label}</span>
        </div>
      ))}
    </div>
  )
}

function AvatarGroup() {
  return (
    <div className="flex items-center -space-x-2">
      {attendees.slice(0, 4).map((attendee, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, x: -10 }}
          animate={{ scale: 1, x: 0 }}
          whileHover={{ y: -4, scale: 1.1, zIndex: 10 }}
          transition={{ delay: i * 0.1, type: "spring", stiffness: 300 }}
          className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 border-white flex items-center justify-center text-xs md:text-sm font-bold text-white shadow-md cursor-pointer"
          style={{ backgroundColor: attendee.color, zIndex: 4 - i }}
        >
          {attendee.initials}
        </motion.div>
      ))}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ y: -4, scale: 1.1, zIndex: 10 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
        className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 border-white bg-gray-900 flex items-center justify-center text-xs md:text-sm font-bold text-white shadow-md cursor-pointer"
      >
        +{attendees.length - 4}
      </motion.div>
    </div>
  )
}

function Gallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 3000, stopOnInteraction: false })])
  const [selectedIndex, setSelectedIndex] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
  }, [emblaApi, onSelect])

  const images = [
    '/community-discussion.webp',
    '/Featured-Event Card.webp',
    '/Hero-Background.webp'
  ]

  return (
    <section className="px-5 py-24 bg-background border-t">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight text-foreground">
            Event Gallery
          </h2>
          <p className="text-xl font-medium text-muted-foreground">Glimpses of our vibrant community</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2.5rem] border shadow-md bg-card"
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex touch-pan-y">
              {images.map((src, index) => (
                <div className="flex-[0_0_100%] min-w-0 relative aspect-video md:aspect-[21/9]" key={index}>
                  <img 
                    src={src} 
                    alt={`Gallery image ${index + 1}`} 
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-10">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === selectedIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button 
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center text-white opacity-0 hover:opacity-100 md:group-hover:opacity-100 transition-opacity z-10 hidden md:flex"
            onClick={() => emblaApi?.scrollPrev()}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center text-white opacity-0 hover:opacity-100 md:group-hover:opacity-100 transition-opacity z-10 hidden md:flex"
            onClick={() => emblaApi?.scrollNext()}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

function App() {
  const containerRef = useRef<HTMLDivElement>(null)
  const scheduleRef = useRef<HTMLDivElement>(null)
  
  useGSAP(() => {
    const tl = gsap.timeline()
    
    tl.from('.hero-title', {
      y: 60,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    })
    .from('.hero-subtitle', {
      y: 40,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
    }, '-=0.4')
    .from('.hero-desc', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
    }, '-=0.3')
    .from('.hero-buttons', {
      y: 20,
      opacity: 0,
      duration: 0.5,
      ease: 'power3.out',
    }, '-=0.2')
  }, { scope: containerRef })

  const scrollToSchedule = () => {
    scheduleRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Meetei Clubs Connect - South Delhi',
          text: 'Join us on Sunday, March 8th, 2026 for Meetei Clubs Connect of South Delhi Clubs. A day of culture, connection, and community!',
          url: window.location.href,
        })
      } catch (err) {
        console.log('Share cancelled')
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[100svh] flex flex-col justify-end pb-24 md:pb-32">
        {/* Hero Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10000ms] scale-105 hover:scale-110"
          style={{ backgroundImage: 'url(/hero-bg.webp)' }}
        />
        
        {/* Luma-style gradient overlay - heavy at bottom for text legibility, light at top */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-black/20 pointer-events-none" />
        
        <div className="relative z-10 w-full px-5 pt-32">
          <div className="mx-auto max-w-3xl">
            {/* Minimal top event info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-6"
            >
              <Badge className="bg-primary text-primary-foreground border-0 py-1.5 px-3 uppercase tracking-wider font-bold">
                Featured Event
              </Badge>
              <div className="glass px-3 py-1.5 rounded-full flex items-center gap-2 text-sm font-bold text-foreground">
                <Calendar className="h-4 w-4 text-secondary" />
                <span>Mar 8, 2026</span>
              </div>
            </motion.div>

            <motion.h1
              className="hero-title text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-4 leading-[0.95] text-foreground"
            >
              Meetei Clubs <br />
              <span className="text-secondary">Connect</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4 text-base font-bold text-muted-foreground mb-8"
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                <span>South Delhi</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-border" />
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>5 PM - 8 PM</span>
              </div>
            </motion.div>

            {/* Countdown - Minimal Bento style */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mb-10"
            >
              <Countdown />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="hero-buttons flex flex-col sm:flex-row gap-4 hidden md:flex"
            >
              <Button 
                size="lg" 
                onClick={scrollToSchedule} 
                className="w-full sm:w-auto min-h-[60px] text-lg font-bold rounded-2xl"
              >
                View Program
                <ArrowDown className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={handleShare} 
                className="w-full sm:w-auto min-h-[60px] text-lg font-bold bg-white/50 backdrop-blur-md rounded-2xl"
              >
                <Share2 className="mr-2 h-5 w-5" />
                Share Event
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Details/Description Section */}
      <section className="px-5 py-8 bg-background">
        <div className="mx-auto max-w-3xl">
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-medium">
            A wonderful evening of knowledge-sharing, networking, and collaboration. 
            <span className="text-foreground font-bold"> Let's come together to celebrate our heritage and inspire our youth to shine.</span>
          </p>
        </div>
      </section>

      {/* Stats Bar - Bento Box Style */}
      <section className="px-5 py-8 bg-background">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
          >
            <div className="bg-card border shadow-sm rounded-3xl p-6 text-center group hover:shadow-md transition-all">
              <div className="w-12 h-12 mx-auto bg-primary/5 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <span className="text-3xl font-black block text-foreground">100+</span>
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Members</span>
            </div>
            
            <div className="bg-card border shadow-sm rounded-3xl p-6 text-center group hover:shadow-md transition-all">
              <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MapPin className="h-6 w-6 text-secondary" />
              </div>
              <span className="text-3xl font-black block text-foreground">6</span>
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Sessions</span>
            </div>
            
            <div className="bg-card border shadow-sm rounded-3xl p-6 text-center group hover:shadow-md transition-all col-span-2 md:col-span-1">
              <div className="w-12 h-12 mx-auto bg-chart-3/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Heart className="h-6 w-6 text-chart-3" />
              </div>
              <span className="text-3xl font-black block text-foreground">3</span>
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Hours of Joy</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sticky Info Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b"
      >
        <div className="mx-auto max-w-3xl px-4 py-4">
          <div className="flex justify-around">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Sunday, March 8th, 2026</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">5 PM - 8 PM</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">South Delhi</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Categories */}
      <section className="px-5 py-12 md:py-20 border-b bg-background">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-8"
          >
            <h2 className="text-2xl md:text-3xl font-black tracking-tight">
              Explore Categories
            </h2>
          </motion.div>
          <div className="flex gap-4 overflow-x-auto pb-6 -mx-5 px-5 md:mx-0 md:px-0 hide-scrollbar" style={{ scrollSnapType: 'x mandatory' }}>
            {categories.map((cat, i) => (
              <motion.button
                key={cat.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-4 p-6 bg-card border shadow-sm hover:shadow-md rounded-3xl min-w-[140px] scroll-snap-align-start transition-all duration-300"
              >
                <div className="bg-muted p-4 rounded-2xl">
                  {cat.icon}
                </div>
                <div className="text-center">
                  <span className="font-bold block text-base text-foreground mb-1">{cat.name}</span>
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{cat.count} activities</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Attendees Preview */}
      <section 
        className="px-5 py-12 bg-background"
      >
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card border rounded-[2rem] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm"
          >
            <div className="text-center md:text-left z-10">
              <h2 className="text-3xl md:text-4xl font-black mb-3 tracking-tight text-foreground">Join the Community</h2>
              <p className="text-lg font-medium text-muted-foreground max-w-md">Connect with peers, share ideas, and be part of an inspiring evening together.</p>
            </div>
            <div className="z-10 scale-110 origin-center">
              <AvatarGroup />
            </div>
          </motion.div>
        </div>
      </section>

      <Gallery />

      {/* Program Schedule Section */}
      <section ref={scheduleRef} className="px-5 py-16 md:py-24 bg-background">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-black mb-3 tracking-tight">
              Program Schedule
            </h2>
            <p className="text-lg font-medium text-muted-foreground">An evening of learning, sharing, and celebrating together</p>
          </motion.div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {scheduleData.map((item, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border rounded-2xl bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="px-6 py-4 hover:no-underline [&[data-state=open]]:bg-primary/5 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 gap-2 w-full pr-4 text-left">
                    <span className="text-sm font-black text-secondary uppercase tracking-wider min-w-[90px] bg-secondary/10 px-3 py-1 rounded-full w-fit">
                      {item.time}
                    </span>
                    <span className="text-lg font-bold">{item.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-5 pt-2">
                  <p className="text-muted-foreground font-medium leading-relaxed sm:pl-[114px]">
                    {item.description}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Venue Section */}
      <section className="px-5 py-16 md:py-24 bg-card border-t">
        <div className="relative mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight text-foreground">
              Venue
            </h2>
            <p className="text-xl font-medium text-muted-foreground">Join us in the heart of South Delhi</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-background border shadow-md rounded-[2.5rem] p-10 md:p-16 text-center transition-all duration-300 relative overflow-hidden"
          >
            {/* Luma style minimal gradient blob inside card */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="flex flex-col items-center relative z-10">
              <div className="w-24 h-24 rounded-full bg-secondary/10 flex items-center justify-center mb-8 border border-secondary/20 hover:scale-110 transition-transform duration-300">
                <MapPin className="h-10 w-10 text-secondary" />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">South Delhi</h3>
              <p className="text-muted-foreground font-medium mb-10 max-w-md text-xl leading-relaxed">
                <span className="font-bold text-foreground">G7C4+XFV New Delhi, Delhi</span><br />
                Community Center<br />
                Near Metro Station, Main Road
              </p>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=G7C4%2BXFV+New+Delhi,+Delhi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button size="lg" className="w-full text-lg font-bold min-h-[60px] rounded-2xl px-10">
                  <Navigation className="mr-2 h-5 w-5" />
                  Get Directions
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-5 py-24 md:py-32 bg-primary relative overflow-hidden">
        {/* Subtle texture instead of gradients */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, type: "spring" }}
          className="relative mx-auto max-w-3xl text-center text-primary-foreground"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tighter leading-[1.05]">
            Be Part of Something <br className="hidden md:block"/>
            <span className="text-secondary">Beautiful</span>
          </h2>
          <p className="text-primary-foreground/80 mb-12 text-xl md:text-2xl font-medium max-w-2xl mx-auto leading-relaxed">
            Join us for an evening of knowledge, connection, and celebration. 
            Let's come together to honor our roots and inspire our youth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="min-h-[60px] text-lg font-bold bg-white text-primary hover:bg-gray-100 hover:scale-105 transition-all shadow-xl rounded-2xl px-10">
              Register Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Floating Action Button (Mobile Only) */}
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, type: "spring" }}
        className="fixed bottom-0 left-0 right-0 p-5 z-50 md:hidden bg-gradient-to-t from-background/95 via-background/80 to-transparent backdrop-blur-sm pointer-events-none pb-6"
      >
        <Button size="lg" className="w-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] pointer-events-auto text-base font-bold min-h-[60px] rounded-2xl bg-primary hover:bg-primary/90 text-white border border-white/10">
          Register Now
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </motion.div>

      {/* Footer */}
      <footer className="border-t bg-card px-5 py-12 pb-32 md:pb-12 relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <h4 className="text-lg font-black mb-2 tracking-tight">
            Meetei Clubs Connect
          </h4>
          <p className="text-sm font-medium text-muted-foreground mb-8">
            Celebrating community, culture, and connection
          </p>
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            <Button variant="ghost" size="sm" className="text-muted-foreground font-medium rounded-full">
              Privacy Policy
            </Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground font-medium rounded-full">
              Terms of Service
            </Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground font-medium rounded-full">
              Contact Us
            </Button>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
