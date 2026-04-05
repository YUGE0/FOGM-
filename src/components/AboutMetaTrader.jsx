function AboutMetaTrader({ title, description, aboutMT }) {
  return (
    <div>
      <h2 className="text-2xl sm:text-4xl text-center lg:text-5xl font-bold leading-snug">
        <span className="bg-gradient-to-r from-[#4575FF] to-[#92AEFF] bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      <p className="text-center my-5 text-[#fff] max-w-3xl mx-auto text-sm lg:text-base">
        {description}
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        {aboutMT.map((feature) => (
          <div className="rounded p-px bg-gradient-to-br from-[#4575FF] to-[#92AEFF]">
            <div className="rounded p-4 bg-[#0A0F2C] h-full flex items-center gap-2">
              <div
                className="w-px self-stretch bg-gradient-to-b"
                style={{
                  backgroundImage: `linear-gradient(to bottom, #000 0%, #92aeff 24%, #4575ff 77%, #000 98%)`,
                }}
              />
              <img src={feature.icon} alt="" className="h-14" />
              <div className="flex-1">
                <h4 className="text-[#fff] text-xl font-bold mb-3">
                  {feature.title}
                </h4>
                <p className="text-[#d1d1d1] text-sm lg:text-base">
                  {feature.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AboutMetaTrader;
