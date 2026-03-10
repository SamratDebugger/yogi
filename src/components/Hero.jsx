export default function Hero() {
  return (
    <div className="bg-main">
      <div className="hero  min-h-screen max-w-360 mx-auto">
        <div className="hero-content flex-col ">
          <div className="text-center text-white">
            <h1 className="text-2xl font-bold mb-5">
              YOUR BODY. YOUR MIND. YOUR PRACTICE
            </h1>
            <h2 className="text-2xl sm:text-5xl font-bold mb-5">
              PERSONALIZED YOGA COACHING
            </h2>
            <h2 className="text-2xl sm:text-5xl font-bold mb-5">
              THAT FITS YOU
            </h2>
            <div className="flex gap-5 justify-center items-center">
              <button className="btn bg-white rounded-full text-main">
                Start Free Trail
              </button>
              <button className="btn bg-transparent rounded-full text-white">
                Explore Coaching Programs
              </button>
            </div>
          </div>
          <img src="/assets/images/yoga-hero.webp" alt="hero image" />
        </div>
      </div>
    </div>
  );
}
