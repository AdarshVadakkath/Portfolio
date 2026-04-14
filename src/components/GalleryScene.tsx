import { motion, AnimatePresence, Reorder } from "motion/react";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

type Props = {
  onClose: () => void;
};

const modules = import.meta.glob("../gallery/*", { eager: true });
const initialGallery = Object.values(modules).map((mod: any, i) => ({
  id: `gallery-item-${i}`,
  src: mod.default as string,
  number: i + 7,
}));

export default function GalleryScene({ onClose }: Props) {
  const [mounted, setMounted] = useState(false);
  const [items, setItems] = useState(initialGallery);
  const [selectedImage, setSelectedImage] = useState<{
    id: string;
    src: string;
  } | null>(null);

  useEffect(() => {
    // Lock scroll on body when gallery is open
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => setMounted(true), 100);
    return () => {
      document.body.style.overflow = "auto";
      clearTimeout(t);
    };
  }, []);

  return (
    <motion.div
      data-lenis-prevent="true"
      className="fixed inset-0 z-[200] overflow-y-auto overflow-x-hidden bg-[#0c0c0c]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      transition={{ duration: 0.6 }}
    >
      <div className="min-h-screen py-32 px-8 md:px-16 flex flex-col relative">
        {/* Navigation / Close button */}
        <div className="fixed top-0 left-0 right-0 z-50 px-8 py-8 flex justify-end pointer-events-none">
          <motion.button
            onClick={onClose}
            className="w-12 h-12 rounded-full flex items-center justify-center bg-black/50 backdrop-blur-md border border-white/10 text-white/70 hover:text-white transition-colors pointer-events-auto"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Gallery Grid - Now Reorderable */}
        <Reorder.Group
          axis="y"
          values={items}
          onReorder={setItems}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-16 max-w-[1800px] mx-auto w-full flex-grow pb-32"
        >
          {items.map((item, index) => (
            <Reorder.Item
              key={item.id}
              value={item}
              className="flex flex-col items-center group cursor-grab active:cursor-grabbing relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                delay: (index % 6) * 0.1,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div
                className="w-full aspect-[4/5] overflow-hidden bg-white/5 mb-4 relative"
                onClick={() => setSelectedImage(item)}
              >
                <motion.img
                  layoutId={`og-image-${item.id}`}
                  src={item.src}
                  alt={`Gallery piece ${item.number}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-[0.22,1,0.36,1] cursor-pointer"
                />
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>

        {/* Bottom Nav Text */}
      </div>

      {/* Detailed Image View Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[300] bg-black/95 flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              layoutId={`og-image-${selectedImage.id}`}
              src={selectedImage.src}
              alt="Detailed View"
              className="max-w-full max-h-full object-contain shadow-2xl rounded-sm"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
