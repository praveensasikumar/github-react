import { useParams } from "react-router-dom";
import HeaderOne from '../Components/Header/HeaderOne';
import Blogs from '../Blog/Home';
import Footer from '../Components/Footer/FooterOne';
import { Helmet } from "react-helmet-async";  

function BlogDetails() {
  const { id } = useParams();

  const blog = Blogs.find((b) => b.id === id);

  if (!blog) return <h2>Blog Not Found</h2>;

  return (
    <>
      <Helmet>
        <title>{blog.seoTitle || blog.title}</title>
        <meta
          name="description"
          content={blog.seoDescription || "Read this blog on Tickling Tummy for homemade vegetarian food in Coimbatore."}
        />
        <meta
          name="keywords"
          content={blog.seoKeywords || "Tickling Tummy, homemade food Coimbatore, vegetarian blog"}
        />
      </Helmet>

      <HeaderOne />

      <div className="blog-container">
        {blog.content}
      </div>

      <Footer />
    </>
  );
}

export default BlogDetails;
