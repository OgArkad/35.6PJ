import { useState, FormEvent } from 'react';
import { Send } from 'lucide-react';
import { useAppDispatch } from '../store';
import { submitComment } from '../store/productsSlice';

interface CommentFormProps {
  productId: string;
}

export default function CommentForm({ productId }: CommentFormProps) {
  const dispatch = useAppDispatch();
  const [form, setForm] = useState({ title: '', email: '', body: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.email || !form.body) return;
    setSubmitting(true);
    try {
      await dispatch(submitComment({ productId, comment: form })).unwrap();
      setForm({ title: '', email: '', body: '' });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      // silently fail
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <h3 className="font-semibold text-slate-800 mb-4">Leave a Comment</h3>

      {success && (
        <div className="mb-4 px-3 py-2 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
          Comment submitted successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Short title"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-800/20"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              E-mail <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-800/20"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Comment <span className="text-red-400">*</span>
          </label>
          <textarea
            required
            rows={3}
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            placeholder="Your thoughts…"
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-800/20 resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white text-sm font-medium rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Send size={14} />
          {submitting ? 'Saving…' : 'Сохранить'}
        </button>
      </form>
    </div>
  );
}
