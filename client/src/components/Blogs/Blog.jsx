import React, { useState } from "react";
import { Search, ArrowRight, UserCircle2, CalendarDays } from "lucide-react";

// ✅ Import local images
import img1 from "../../assets/blog/img1.png";
import img2 from "../../assets/blog/img2.png";
import img3 from "../../assets/blog/img3.png";
import img4 from "../../assets/blog/img4.png";
import img5 from "../../assets/blog/img5.png";
import img6 from "../../assets/blog/img6.png";
import img7 from "../../assets/blog/img7.png"; // Used for the sidebar feature image
import img8 from "../../assets/blog/img8.png";
import heroBg from "../../assets/blog/hero-bg.png";

// Reusing the SidebarCategoryList component logic here for simplicity
const SidebarCategoryList = ({ activeCategory, setActiveCategory, search, setSearch }) => {
  // Hardcoded categories to match the image's text
  const sidebarCategories = [
    { display: "Home Buying & Loan Tips", data: "Buying" },
    { display: "Real Estate Investment", data: "Finance & Legal" },
    { display: "Home & Lifestyle Trends", data: "Home Improvement" },
    { display: "Sustainability & Green Homes", data: "Market Trends" },
    { display: "Design & Architecture", data: "Technology" },
  ];

  return (
    <div className="space-y-6">
      {/* Search Bar - styled to match the image's sidebar search */}
      <div className="flex w-full">
        <input
          type="text"
          placeholder="Search blogs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-l-lg focus:ring-0 focus:border-gray-400 outline-none transition-shadow text-sm"
        />
        <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded-r-lg flex items-center justify-center transition-colors">
          <span className="font-semibold uppercase text-xs">Search</span>
        </button>
      </div>
      
      {/* Categories - styled to match the image's sidebar category list */}
      <div className="p-0 bg-white border border-gray-100 rounded-lg">
        <h3 className="text-xl font-extrabold text-blue-900 tracking-wider p-4 pb-2">
          CATEGORIES
        </h3>
        <ul className="space-y-1">
          {sidebarCategories.map((cat) => {
            const isActive = activeCategory === cat.data || (cat.data === 'Technology' && activeCategory === 'Design & Architecture'); // A small hack for matching
            return (
              <li key={cat.display}>
                <button
                  onClick={() => setActiveCategory(cat.data)}
                  className={`flex items-center w-full text-left py-2 px-4 text-base transition-colors ${
                    isActive
                      ? "text-blue-900 font-bold"
                      : "text-gray-700 hover:text-blue-700"
                  }`}
                >
                  <ArrowRight size={14} className="mr-2 text-gray-400 hidden" />
                  {cat.display}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      {/* ✅ Article one image added here as a feature ad/link */}
      <div className="rounded-lg overflow-hidden shadow-md">
        <img
          src={img7} // Using img7 as the article image content
          alt="Featured real estate property"
          className="w-full h-auto object-cover rounded-lg"
        />
        <div className="p-4 bg-gray-50 border border-t-0 rounded-b-lg">
          <h4 className="text-md font-bold text-gray-800">
            Featured Listing: Luxury Villa
          </h4>
          <p className="text-sm text-gray-600">
            Click to view our exclusive new property.
          </p>
        </div>
      </div>
    </div>
  );
};


export default function Blog() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Reordering and modifying articles to better match the screenshot's titles/images
  const articles = [
    // ✅ NEW LATEST INSIGHTS ARTICLE ADDED AT THE TOP
    {
      title: "New Home Sales Surge: Builders Offer Incentives as Mortgage Rates Stabilize",
      img: img4, // Placeholder for a new build image
      category: "Buying",
      description: "New-home sales jumped, driven by builders offering significant buyer incentives like rate buydowns and cash for closing, giving savvy buyers a unique advantage.",
      date: "Sep 23, 2025",
      author: "Market Analyst",
      readTime: "7 min read",
      featured: true
    },
    // EXISTING ARTICLES FOLLOW
    {
      title: "How to Create a Cozy and Inviting Living Room",
      img: img1,
      category: "Home Improvement", // Matches image 1
      description: "Transform your living space into a haven of comfort and style with these easy-to-follow design tips and tricks.",
      date: "Oct 1, 2025", author: "Jane Doe", readTime: "5 min read",
    },
    {
      title: "Understanding Home Insurance: What You Nee...",
      img: img2,
      category: "Finance & Legal", // Closest fit for 'Home Insurance'
      description: "A comprehensive breakdown of home insurance policies, coverage types, and essential tips for finding the right plan for your property.",
      date: "Sep 28, 2025", author: "Mark Chen", readTime: "7 min read",
    },
    {
      title: "The Benefits of Buying a New Home vs. Resale...",
      img: img3,
      category: "Buying", // Closest fit for 'New Home vs. Resale'
      description: "We weigh the pros and cons of purchasing a brand-new construction versus an existing resale home to help you make the best decision.",
      date: "Sep 25, 2025", author: "Priya Sharma", readTime: "6 min read",
    },
    {
      title: "Top Financial Mistakes to",
      img: img4,
      category: "Finance & Legal",
      description: "Avoid costly errors in your property journey. This guide highlights the most common financial pitfalls and how to steer clear of them.",
      date: "Sep 22, 2025", author: "David Lee", readTime: "8 min read",
    },
    {
      title: "Can Foreigners Buy",
      img: img5,
      category: "Luxury Properties",
      description: "An essential guide to the legal frameworks and processes for non-residents looking to invest in property.",
      date: "Sep 20, 2025", author: "Elena Rodriguez", readTime: "4 min read",
    },
    {
      title: "The Importance of a",
      img: img6,
      category: "Selling",
      description: "Learn why securing a pre-approved mortgage is crucial in a competitive real estate market and how to get one.",
      date: "Sep 18, 2025", author: "Mark Chen", readTime: "6 min read",
    },
    // The rest of your original data, for completeness
    {
      title: "The Ultimate Guide to Navigating a Seller's Market in 2025",
      description: "In a competitive seller's market, buyers need every advantage they can get. This guide breaks down the essential strategies for finding and securing your dream home against all odds.",
      category: "Buying",
      date: "Sep 26, 2025",
      img: img1,
      author: "Elena Rodriguez",
      readTime: "8 min read",
      featured: true
    },
    {
      title: "Eco-Friendly Homes: The Future of Sustainable Living",
      description: "Sustainability is more than a trend; it's a lifestyle. Explore the key features of eco-friendly homes, from solar panels to sustainable materials.",
      category: "Market Trends",
      date: "Sep 20, 2025",
      img: img7, // Using img7 here
      author: "David Lee",
      readTime: "6 min read",
    },
  ];

  const filteredArticles = articles
    .filter(
      (article) =>
        activeCategory === "All" || article.category === activeCategory
    )
    .filter(
      (article) =>
        article.title.toLowerCase().includes(search.toLowerCase()) ||
        article.description.toLowerCase().includes(search.toLowerCase())
    );

  const ArticleCard = ({ article }) => (
    // This is the new card style that matches the image's look (Image on top, Title below)
    <div className="bg-white rounded-lg border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300">
      <div className="overflow-hidden">
        {/* ✅ Image as per the screenshot */}
        <img
          src={article.img}
          alt={article.title}
          className="w-full h-48 object-cover group-hover:scale-[1.02] transition-transform duration-300"
        />
      </div>
      <div className="p-4 flex flex-col">
        {/* ✅ Title as per the screenshot */}
        <h3 className="text-lg font-bold text-gray-800 hover:text-blue-700 transition-colors cursor-pointer leading-relaxed">
          {article.title}
        </h3>
        {/* The screenshot cards do not show category, author, or date, so we remove the extra complexity */}
      </div>
    </div>
  );

  return (
    <main className="bg-white font-sans">
      {/* The image does not show a large hero section, so we'll simplify and use a basic header */}
      <div className="pt-16 pb-8 border-b border-gray-100 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-3xl font-bold text-gray-900">
                  Real Estate Blog
              </h1>
          </div>
      </div>

      {/* Main Content Area: Three-column layout for articles and sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Article Grid - 9/12ths of the width (approx 3 articles wide) */}
          <div className="lg:col-span-9">
            
            {/* Usage: The imported img8 is placed here as a banner */}
            <div className="mb-8 rounded-lg overflow-hidden border border-gray-100 shadow-md">
              <img
                src={img8} 
                alt="Modern real estate banner"
                className="w-full h-auto object-cover max-h-72" // Adjust max-h as needed
              />
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-2">
                Latest Insights
            </h2>
            {filteredArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Render the articles in the new card style */}
                {filteredArticles.map((article) => (
                  <ArticleCard key={article.title} article={article} />
                ))}
              </div>
            ) : (
              <div className="text-center bg-gray-50 rounded-xl p-16">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  No Articles Found
                </h3>
                <p className="text-gray-500">
                  Please try a different category or search term.
                </p>
              </div>
            )}
            
            {/* You can add pagination here if needed */}
          </div>

          {/* Sidebar - 3/12ths of the width */}
          <aside className="lg:col-span-3">
            <SidebarCategoryList 
                activeCategory={activeCategory} 
                setActiveCategory={setActiveCategory}
                search={search}
                setSearch={setSearch}
            />
          </aside>
        </div>
        {/*  */}
      </div>
    </main>
  );
}