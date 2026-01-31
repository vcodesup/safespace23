import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogs } from '../data/blogs';
import { ArrowLeft } from 'lucide-react';

export default function BlogPostPage({ isDarkMode }: { isDarkMode: boolean }) {
  const { id } = useParams();
  const blog = blogs.find(b => b.id === id);

  if (!blog) return <div className="pt-40 text-center italic">Reflections not found...</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`min-h-screen pt-32 px-6 pb-20 ${isDarkMode ? 'text-[#dacdbf]' : 'text-[#65360c]'}`}
    >
      <div className="max-w-2xl mx-auto space-y-12">
        <Link to="/reflections" className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">
          <ArrowLeft size={14} /> Back to reflections
        </Link>

        <header className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-serif leading-tight">{blog.title}</h1>
          <div className="h-px w-20 bg-current opacity-20" />
        </header>

        <div 
          className="prose prose-serif prose-lg dark:prose-invert font-light leading-relaxed opacity-80"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </div>
    </motion.div>
  );
}