import React, { useState } from 'react';

const blogPosts = [
  {
    id: 1,
    title: "5 Ways to Improve Your Marathon Performance",
    date: "August 1, 2025",
    author: "Coach Alex",
    summary: "From diet to endurance training, here are the top five strategies to boost your marathon results.",
    content: "In this blog, we dive deep into hydration strategies, progressive overload training, pacing techniques, and mindset exercises to boost your race results...",
    image: "https://impactmagazine.ca/wp-content/uploads/2024/04/RVM_MattCecill-Visuals-1024x683.jpg",
  },
  {
    id: 2,
    title: "Top 10 Local Sports Events This Fall",
    date: "July 28, 2025",
    author: "Event Insider",
    summary: "Discover the most anticipated sports events in your area this upcoming season.",
    content: "Fall brings a wave of sports events — from 5K runs, community soccer leagues, charity triathlons, and more. Here's a curated list...",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8aZVrhO9TzUkJrhCX9zJaNhiVwm3e2Qfdysy6946e4Pk2zuy_JmPRgoXEspY_Qu7Gc6U&usqp=CAU",
  },
  {
    id: 3,
    title: "Beginner’s Guide to Joining a Community Sports Team",
    date: "July 15, 2025",
    author: "Jane Fields",
    summary: "Want to get more active and social? Here's how to find and join a local sports team near you.",
    content: "This guide helps you find local clubs, prepare for tryouts, improve teamwork, and build lasting friendships through sports.",
    image: "https://celebreak.com/wp-content/uploads/2023/05/sports-to-join-1024x576.jpg",
  },
  {
    id: 4,
    title: "Nutrition Tips for Active Lifestyles",
    date: "July 10, 2025",
    author: "Dr. FitFuel",
    summary: "Fuel your performance with these practical nutrition tips.",
    content: "Pre- and post-workout meals, hydration hacks, protein timing, and macro splits all covered in this nutrition-focused guide.",
    image: "https://blissfullifecoach.in/uploads/Tips-for-Healthy-Eating.jpg",
  },
  {
    id: 5,
    title: "Stretching Techniques for Injury Prevention",
    date: "June 28, 2025",
    author: "Mobility Mike",
    summary: "Learn the top stretches athletes swear by to stay injury-free.",
    content: "Dynamic vs. static stretching, mobility drills, foam rolling, and recovery routines that will keep your joints healthy.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyvHurFKBILpmmjznMD8iSGplfAkJdCJuD5g&s",
  },
  {
    id: 6,
    title: "Training Plans for First-Time Triathletes",
    date: "June 20, 2025",
    author: "TriFit Coach",
    summary: "Thinking of doing your first triathlon? Here's how to train smart.",
    content: "Training splits, cross-training tips, gear checklists, and mental preparation for completing your first triathlon.",
    image: "https://images.contentstack.io/v3/assets/bltd427b71c2e191abd/blteff1de67d52897ed/65782a203b67b2731b5e8add/triathlon-training-plan.jpg?format=webp&quality=80",
  },
  {
    id: 7,
    title: "Mental Toughness in Competitive Sports",
    date: "June 10, 2025",
    author: "Coach Mindset",
    summary: "Success in sports starts with a strong mindset. Learn how to build one.",
    content: "Visualization, resilience, focus, and emotional regulation — all the mental tools champions use.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvoSZrLmj311MhlnWXeVMTWGzqJAOqWTYANA&s",
  },
  {
    id: 8,
    title: "Weekend Warrior Workouts",
    date: "May 30, 2025",
    author: "Weekend WOD",
    summary: "Quick but effective workouts for busy athletes.",
    content: "HIIT, circuit training, bodyweight routines and weekend challenges to stay fit even on a tight schedule.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ_0mScG_nH9tt9hpIgSjv0L7CaOksgT4acQ&s",
  },
];

const Blog = () => {
  const [expandedPosts, setExpandedPosts] = useState({});

  const toggleReadMore = (id) => {
    setExpandedPosts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
        Latest From the Sports Blog
      </h1>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {blogPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-5 flex flex-col flex-grow">
              <h2 className="text-lg font-semibold text-gray-900 mb-1">
                {post.title}
              </h2>
              <p className="text-xs text-gray-500 mb-2">
                By {post.author} • {post.date}
              </p>
              <p className="text-gray-700 text-sm mb-3">{post.summary}</p>

              {expandedPosts[post.id] && (
                <p className="text-gray-600 text-sm mb-3">{post.content}</p>
              )}

              <button
                onClick={() => toggleReadMore(post.id)}
                className="mt-auto text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                {expandedPosts[post.id] ? 'Show Less' : 'Read More'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
