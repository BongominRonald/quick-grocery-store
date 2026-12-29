import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useShop } from '../context/useShop.js'

export default function Toast() {
  const { toast } = useShop()

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-brand-900 px-5 py-3 text-sm font-semibold text-white shadow-xl"
        >
          <Check className="h-4 w-4 text-brand-400" />
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
