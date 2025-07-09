import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
// import { useAdminAuth } from '@/hooks/useAdminAuth'; // Assume this exists

export default function AdminCategoriesPage() {
  // const isAdmin = useAdminAuth();
  const isAdmin = true; // TEMP: always true for demo
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ name: '', slug: '', description: '', icon: '', color: '' });
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchCategories = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/categories');
      if (!res.ok) throw new Error('Failed to fetch categories');
      setCategories(await res.json());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const method = editingId ? 'PUT' : 'POST';
      const url = editingId ? `/api/categories/${editingId}` : '/api/categories';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed to save category');
      setForm({ name: '', slug: '', description: '', icon: '', color: '' });
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (cat) => {
    setForm({ name: cat.name, slug: cat.slug, description: cat.description || '', icon: cat.icon || '', color: cat.color || '' });
    setEditingId(cat.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/categories/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete category');
      fetchCategories();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!isAdmin) return <div className="p-8 text-center text-red-600">Access denied</div>;

  return (
    <div className="max-w-3xl mx-auto py-12">
      <h1 className="text-3xl font-bold mb-8">Manage Categories</h1>
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-8 space-y-4">
        <div className="flex gap-4">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="border p-2 rounded w-full" required />
          <input name="slug" value={form.slug} onChange={handleChange} placeholder="Slug" className="border p-2 rounded w-full" required />
        </div>
        <div className="flex gap-4">
          <input name="icon" value={form.icon} onChange={handleChange} placeholder="Icon (lucide name)" className="border p-2 rounded w-full" />
          <input name="color" value={form.color} onChange={handleChange} placeholder="Color (e.g. bg-orange-500)" className="border p-2 rounded w-full" />
        </div>
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="border p-2 rounded w-full" />
        <div className="flex gap-4">
          <Button type="submit" disabled={saving}>{editingId ? 'Update' : 'Add'} Category</Button>
          {editingId && <Button type="button" variant="outline" onClick={() => { setEditingId(null); setForm({ name: '', slug: '', description: '', icon: '', color: '' }); }}>Cancel</Button>}
        </div>
      </form>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : (
        <div className="space-y-4">
          {categories.map((cat) => (
            <Card key={cat.id} className="flex items-center justify-between p-4">
              <CardContent className="flex-1">
                <CardTitle>{cat.name}</CardTitle>
                <div className="text-sm text-gray-500">{cat.slug}</div>
                <div className="text-sm text-gray-600">{cat.description}</div>
              </CardContent>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => handleEdit(cat)}>Edit</Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(cat.id)}>Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
} 