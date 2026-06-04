import '../styles/BlogsSection.css'

function BlogsSection() {
  const blogs = [
    {
      category: "GROW",
      title: "13 Ways to Save Your Drying or Dead Plant",
      desc: "If you are into gardening, then the reason for you coming here is that you have a dead plant in your hand. It can happen irrespective of how much you...",
      img: "https://www.ugaoo.com/cdn/shop/articles/photo-1542601906990-b4d3fb778b09_2f1459d6-6a68-4a39-ae2a-0cf0797f67fd.jpg"
    },
    {
      category: "GROW",
      title: "10 Types of Fertilizers That Help To Grow plants",
      desc: "Plants prepare their food by the process of photosynthesis. In this process, plants use sunlight, carbon dioxide & water. Therefore, photosynthesis...",
      img: "https://www.ugaoo.com/cdn/shop/articles/shutterstock_301313486_c95d3d24-d6ca-46c7-a4f7-df58115a948c.jpg"
    },
    {
      category: "GROW",
      title: "15 Winter Flowers for Indian Gardens:Annuals",
      desc: "Flowers are colorful, fragrant, and exude the joy of life. The most popular type of home gardens in India is annuals, i.e., ones that are raised from seeds...",
      img: "https://www.ugaoo.com/cdn/shop/articles/shutterstock_466957748_8c9d995b-a824-48b2-a365-db9b464db6d3.jpg"
    }
  ];

  return (
    <div className="blogs-section py-5">
      <div className="container-fluid px-5">
        <h1 className="text-center blog-heading mb-5"> Blogs</h1>
        <div className="row g-4">
          {blogs.map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="blog-card">
                <img src={item.img} className="blog-img" />
                <div className="blog-content">
                  <h6 className="blog-category"> {item.category} </h6>
                  <h3 className="blog-title"> {item.title} </h3>
                  <p className="blog-desc"> {item.desc} </p>
                  <a href="/" className="read-more"> ― Read More </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BlogsSection;