import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// ✅ Import images
import img1 from "../../assets/blog/img1.png";
import img2 from "../../assets/blog/img2.png";
import img3 from "../../assets/blog/img3.png";
import img4 from "../../assets/blog/img4.png";
import img5 from "../../assets/blog/img5.png";
import img6 from "../../assets/blog/img6.png";
import img7 from "../../assets/blog/img7.png";
import img8 from "../../assets/blog/img8.png";
import img9 from "../../assets/blog/img9.png"; 
import heroBg from "../../assets/blog/hero-bg.png";

// Sidebar component
const SidebarCategoryList = ({ activeCategory, setActiveCategory, search, setSearch }) => {
  const sidebarCategories = [
    { display: "Home Buying & Loan Tips", data: "Buying" },
    { display: "Real Estate Investment", data: "Finance & Legal" },
    { display: "Home & Lifestyle Trends", data: "Home Improvement" },
    { display: "Sustainability & Green Homes", data: "Market Trends" },
    { display: "Design & Architecture", data: "Technology" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex w-full">
        <input
          type="text"
          placeholder="Search blogs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-l-lg focus:ring-0 focus:border-gray-400 outline-none transition-shadow text-sm"
        />
        <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded-r-lg">
          Search
        </button>
      </div>

      <div className="p-0 bg-white border border-gray-100 rounded-lg">
        <h3 className="text-xl font-extrabold text-blue-900 tracking-wider p-4 pb-2">
          CATEGORIES
        </h3>
        <ul className="space-y-1">
          {sidebarCategories.map((cat) => {
            const isActive =
              activeCategory === cat.data ||
              (cat.data === "Technology" && activeCategory === "Design & Architecture");
            return (
              <li key={cat.display}>
                <button
                  onClick={() => setActiveCategory(cat.data)}
                  className={`flex items-center w-full text-left py-2 px-4 text-base transition-colors ${
                    isActive ? "text-blue-900 font-bold" : "text-gray-700 hover:text-blue-700"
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

      <div className="rounded-lg overflow-hidden shadow-md">
        <img src={img7} alt="Featured property" className="w-full h-auto object-cover rounded-lg" />
        <div className="p-4 bg-gray-50 border border-t-0 rounded-b-lg">
          <h4 className="text-md font-bold text-gray-800">Featured Listing: Luxury Villa</h4>
          <p className="text-sm text-gray-600">Click to view our exclusive new property.</p>
        </div>
      </div>
    </div>
  );
};

export default function Blog() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const navigate = useNavigate();

  const articles = [
    {
      title: "New Home Sales Surge: Builders Offer Incentives",
      img: heroBg,
      category: "Buying",
      description: `The housing market is experiencing a remarkable surge in new home sales, largely driven by builders offering various buyer incentives. These incentives include cashback offers, reduced closing costs, free upgrades, and flexible financing options. 
      
      Buyers are taking advantage of these incentives to purchase newly built homes with modern amenities and energy-efficient designs. Experts suggest that this trend may continue over the next few months as demand rises and builders compete for buyers.
      
      Additionally, the increase in new home sales is expected to positively impact related industries, including construction, interior design, and home furnishings. Potential buyers should carefully analyze these incentives and consult with financial advisors to make informed decisions.`
      ,
      date: "Sep 23, 2025",
      author: "Market Analyst",
      readTime: "7 min read"
    },
    {
      title: "How to Create a Cozy Living Room",
      img: img1,
      category: "Home Improvement",
      description: `Transforming your living room into a cozy haven can significantly improve comfort and ambiance. Start by selecting warm colors for walls and furnishings, incorporating soft textures through cushions, rugs, and throws. 
      
      Lighting plays a crucial role, so consider using layered lighting with table lamps, floor lamps, and dimmable overhead lights. Arrange furniture to promote conversation and ease of movement. 
      
      Finally, personalize the space with artwork, books, and plants to reflect your style. Small touches, like scented candles and cozy blankets, can make your living room a welcoming retreat.`
      ,
      date: "Oct 1, 2025",
      author: "Jane Doe",
      readTime: "5 min read"
    },
    {
      title: "Understanding Home Insurance",
      img: img2,
      category: "Finance & Legal",
      description: `Home insurance protects homeowners from financial loss due to damage or theft. Policies typically cover fire, natural disasters, burglary, and liability for accidents occurring on the property. 
      
      It's essential to understand the terms and coverage limits of your policy. Evaluate factors such as dwelling coverage, personal property coverage, and additional endorsements like flood or earthquake insurance. 
      
      Consulting with an insurance agent can help homeowners choose a policy that meets their specific needs, ensuring financial security and peace of mind.`
      ,
      date: "Sep 28, 2025",
      author: "Mark Chen",
      readTime: "7 min read"
    },
    {
      title: "Benefits of Buying a New Home",
      img: img3,
      category: "Buying",
      description: `Purchasing a new home offers several advantages compared to buying a resale property. New homes often come with modern designs, energy-efficient appliances, and fewer maintenance concerns. 
      
      Buyers may also have the opportunity to customize layouts and finishes. New home warranties provide added protection against structural defects and repair costs. 
      
      Financially, new homes may offer better long-term value and tax benefits. It's important for buyers to weigh these benefits against resale options and consult professionals for guidance.`
      ,
      date: "Sep 25, 2025",
      author: "Priya Sharma",
      readTime: "6 min read"
    },
    {
      title: "Top Financial Mistakes",
      img: img4,
      category: "Finance & Legal",
      description: `Many homebuyers make costly financial mistakes that can impact their long-term stability. Common errors include not budgeting properly, failing to get pre-approved for a mortgage, overlooking hidden fees, and ignoring future maintenance costs. 
      
      It's crucial to understand the full financial picture, including property taxes, insurance, and utilities. Consulting financial advisors and conducting thorough research can help buyers avoid these mistakes and make informed decisions.`
      ,
      date: "Sep 22, 2025",
      author: "David Lee",
      readTime: "8 min read"
    },
    {
      title: "Can Foreigners Buy Property",
      img: img5,
      category: "Luxury Properties",
      description: `Investing in property as a foreigner is possible in many countries, but legal requirements vary. Potential investors should be aware of visa restrictions, tax implications, and property ownership laws. 
      
      Engaging local legal counsel and financial advisors ensures compliance and smooth transactions. Understanding market trends and conducting due diligence on locations, pricing, and property management options is also essential for successful investment.`
      ,
      date: "Sep 20, 2025",
      author: "Elena Rodriguez",
      readTime: "4 min read"
    },
    {
      title: "Importance of a Pre-approved Mortgage",
      img: img6,
      category: "Selling",
      description: `A pre-approved mortgage gives buyers clarity on their budget and strengthens their negotiation position. It involves a lender reviewing the buyer's credit, income, and assets to determine eligibility and maximum loan amount. 
      
      This approval streamlines the buying process, reduces uncertainty, and provides confidence when making offers. Buyers should shop around for the best rates and understand terms to maximize the benefits of pre-approval.`
      ,
      date: "Sep 18, 2025",
      author: "Mark Chen",
      readTime: "6 min read"
    },
    {
      title: "Eco-Friendly Homes",
      img: img8,
      category: "Market Trends",
      description: `Eco-friendly homes are gaining popularity due to sustainability and energy efficiency. Features include solar panels, energy-efficient insulation, low-water-use fixtures, and smart home systems to reduce energy consumption. 
      
      Sustainable materials and green building certifications contribute to environmental conservation and long-term cost savings. Homeowners benefit from lower utility bills and healthier living spaces, making eco-friendly homes a smart investment.`
      ,
      date: "Sep 20, 2025",
      author: "David Lee",
      readTime: "6 min read"
    },
    {
      title: "Smart Home Technologies",
      img: img9,
      category: "Technology",
      description: `Smart home technology enhances convenience, security, and energy management. Popular devices include automated lighting, smart thermostats, security cameras, and voice-controlled assistants. 
      
      These technologies allow homeowners to monitor and control their homes remotely, improving efficiency and comfort. While initial costs can be high, smart homes offer long-term savings and increased property value.`
      ,
      date: "Oct 5, 2025",
      author: "Alex Johnson",
      readTime: "5 min read"
    }
  ];

  const filteredArticles = articles
    .filter((article) => activeCategory === "All" || article.category === activeCategory)
    .filter((article) => article.title.toLowerCase().includes(search.toLowerCase()) || article.description.toLowerCase().includes(search.toLowerCase()));

  const ArticleCard = ({ article }) => {
    const handleClick = () => {
      navigate(`/blog/${encodeURIComponent(article.title)}`, { state: { article } });
    };

    return (
      <div
        onClick={handleClick}
        className="bg-white rounded-lg border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300 cursor-pointer"
      >
        <img src={article.img} alt={article.title} className="w-full h-48 object-cover group-hover:scale-[1.02] transition-transform duration-300" />
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-800 hover:text-blue-700">{article.title}</h3>
          <p className="text-gray-600 text-sm">
            {article.author} | {article.date} | {article.readTime}
          </p>
        </div>
      </div>
    );
  };

  return (
    <main className="bg-white font-sans">
      <div className="pt-16 pb-8 border-b border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Real Estate Blog</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.length > 0
            ? filteredArticles.map((article) => <ArticleCard key={article.title} article={article} />)
            : <div className="text-center p-16 col-span-full">No Articles Found</div>}
        </div>
        <aside className="lg:col-span-3">
          <SidebarCategoryList activeCategory={activeCategory} setActiveCategory={setActiveCategory} search={search} setSearch={setSearch} />
        </aside>
      </div>
    </main>
  );
}
