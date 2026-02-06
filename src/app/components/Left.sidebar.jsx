"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  ExternalLink,
  BookOpen,
  Code2,
  Layers,
  Zap,
  Activity,
  Database,
  Route,
  Package,
  Github,
  Loader2,
  Menu,
  X,
} from "lucide-react";

const reactTopics = [
  {
    id: "basic-react",
    title: "Basic React",
    icon: BookOpen,
    slug: "/learn/basic-react",
    description: "Fundamentals of React development",
  },
  {
    id: "intermediate-react",
    title: "Intermediate React",
    icon: Code2,
    slug: "/learn/intermediate-react",
    description: "Level up your React skills",
  },
  {
    id: "advance-react",
    title: "Advance React",
    icon: Layers,
    slug: "/learn/advance-react",
    description: "Advanced React patterns",
  },
  {
    id: "super-advance-react",
    title: "Super Advance React",
    icon: Zap,
    slug: "/learn/super-advance-react",
    description: "Expert-level React techniques",
  },
  {
    id: "context-api-react",
    title: "Context API React",
    icon: Activity,
    slug: "/learn/context-api-react",
    description: "State management with Context",
  },
  {
    id: "two-liner-react",
    title: "Two Liner React",
    icon: BookOpen,
    slug: "/learn/two-liner-react",
    description: "Quick React concepts",
  },
  {
    id: "hooks-react",
    title: "Hooks React",
    icon: Code2,
    slug: "/learn/hooks-react",
    description: "Master React Hooks",
  },
  {
    id: "api-with-react",
    title: "API with React",
    icon: Database,
    slug: "/learn/api-with-react",
    description: "API integration in React",
  },
  {
    id: "most-asked-react",
    title: "Most Asked React",
    icon: BookOpen,
    slug: "/learn/most-asked-react",
    description: "Common interview questions",
  },
  {
    id: "probable-react",
    title: "Probable React",
    icon: Activity,
    slug: "/learn/probable-react",
    description: "Likely interview topics",
  },
  {
    id: "routing-react",
    title: "Routing React",
    icon: Route,
    slug: "/learn/routing-react",
    description: "React Router mastery",
  },
  {
    id: "redux-react",
    title: "Redux React",
    icon: Package,
    slug: "/learn/redux-react",
    description: "State management with Redux",
  },
];

export default function LeftSidebar() {
  const [activeTopic, setActiveTopic] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const savedTopic = localStorage.getItem("activeReactTopic");
    if (savedTopic) {
      setActiveTopic(savedTopic);
    } else {
      // Set active topic based on current pathname
      const currentTopic = reactTopics.find((topic) =>
        pathname?.includes(topic.slug),
      );
      if (currentTopic) {
        setActiveTopic(currentTopic.id);
      }
    }
  }, [pathname]);

  const handleTopicClick = (topic) => {
    setActiveTopic(topic.id);
    localStorage.setItem("activeReactTopic", topic.id);
    setIsLoading(true);
    setProgress(0);
    setIsMobileMenuOpen(false); // Close mobile menu on navigation

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 100);

    router.push(topic.slug);

    setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setIsLoading(false);
        setProgress(0);
      }, 200);
    }, 1000);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const SidebarContent = () => (
    <>
      {/* Header */}
      <div className="sticky top-0 bg-white px-6 py-4 flex items-center justify-between gap-3 z-10 border-b border-gray-300 dark:bg-gray-800 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <Code2 className="w-7 h-7 text-black dark:text-white" />
          <h1 className="text-xl font-bold text-black dark:text-white">
            React Mastery
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/GyanaprakashKhandual"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
            title="Visit GitHub"
          >
            <Github className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </a>
          {/* Mobile close button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>
      </div>

      {/* Topics List */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-2 sidebar-scrollbar">
        {reactTopics.map((topic) => {
          const Icon = topic.icon;
          const isActive = activeTopic === topic.id;

          return (
            <motion.div
              key={topic.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <button
                onClick={() => handleTopicClick(topic)}
                disabled={isLoading}
                className={`w-full flex items-start gap-3 px-4 py-3 rounded-lg transition-all text-left group ${
                  isActive
                    ? "bg-gray-200 dark:bg-gray-700 shadow-sm"
                    : "hover:bg-gray-100 dark:hover:bg-gray-800"
                } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {isLoading && isActive ? (
                    <Loader2 className="w-5 h-5 text-gray-600 dark:text-gray-400 animate-spin" />
                  ) : (
                    <Icon
                      className={`w-5 h-5 ${
                        isActive
                          ? "text-black dark:text-white"
                          : "text-gray-600 dark:text-gray-400"
                      } group-hover:text-black dark:group-hover:text-white transition-colors`}
                    />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm font-semibold ${
                        isActive
                          ? "text-black dark:text-white"
                          : "text-gray-700 dark:text-gray-300"
                      } group-hover:text-black dark:group-hover:text-white transition-colors`}
                    >
                      {topic.title}
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 flex-shrink-0 ${
                        isActive
                          ? "text-black dark:text-white"
                          : "text-gray-400 dark:text-gray-500"
                      } group-hover:text-black dark:group-hover:text-white transition-all group-hover:translate-x-1`}
                    />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">
                    {topic.description}
                  </p>
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="sticky bottom-0 bg-white border-t border-gray-300 px-4 py-4 dark:bg-gray-800 dark:border-gray-700">
        <a
          href="https://gyanprakash.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-black hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-200 text-white dark:text-black font-medium transition-all"
        >
          <span className="text-sm">Visit My Portfolio</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </>
  );

  return (
    <>
      {/* Progress Bar */}
      {isLoading && (
        <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-gray-200 dark:bg-gray-700">
          <motion.div
            className="h-full bg-gray-600 dark:bg-gray-400"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      )}

      {/* Mobile Menu Button */}
      <button
        onClick={toggleMobileMenu}
        className="lg:hidden fixed top-4 left-4 z-40 p-2 rounded-lg bg-white dark:bg-gray-800 shadow-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
        aria-label="Toggle menu"
      >
        <Menu className="w-6 h-6 text-gray-600 dark:text-gray-400" />
      </button>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={toggleMobileMenu}
          />
        )}
      </AnimatePresence>

      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-80 h-screen bg-white border-r border-gray-300 flex-col sticky top-0 dark:bg-gray-900 dark:border-gray-700">
        <SidebarContent />
      </aside>

      {/* Sidebar - Mobile (Drawer) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="lg:hidden fixed left-0 top-0 bottom-0 w-80 max-w-[85vw] h-screen bg-white dark:bg-gray-900 border-r border-gray-300 dark:border-gray-700 flex flex-col z-50 shadow-2xl"
          >
            <SidebarContent />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
