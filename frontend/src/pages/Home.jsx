import React from 'react';

const Home = () => {
  const features = [
    {
      title: "Documents",
      description: "Get started with API docs, guides, and reference material.",
      image: "/img/doc.png",
      link: "https://github.com/chinmaya-dehury/IoT_platform/tree/main/Document"
    },
    {
      title: "Monitor & Visualization",
      description: "Live graphs and dashboards for your IoT metrics.",
      image: "/img/moni (1).jpg"
    },
    {
      title: "Access the API",
      description: "Integrate your devices using RESTful endpoints.",
      image: "/img/home.jpg"
    },
    {
      title: "On-premise Hosting",
      description: "Deploy on your own infrastructure with full control.",
      image: "/img/bg.jpg"
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <div
        className="w-auto h-[100vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/img/home.jpg')" }}
      >
        <h1 className="text-5xl font-bold text-white bg-black bg-opacity-50 px-8 py-4 rounded-xl shadow-lg">
          Welcome to IoT Portal
        </h1>
      </div>

      {/* Features Section */}
      <div className="py-12 px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {features.map((f, idx) => {
          const CardContent = (
            <>
              <img
                src={f.image}
                alt={f.title}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h2 className="text-xl font-semibold mb-2">{f.title}</h2>
              <p className="text-gray-600 text-sm">{f.description}</p>
            </>
          );

          return (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 p-4"
            >
              {f.link ? (
                <a
                  href={f.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:underline"
                >
                  {CardContent}
                </a>
              ) : (
                CardContent
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Home;
