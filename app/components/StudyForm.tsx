'use client';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
export default function StudyForm() {
const [formData, setFormData] = useState({ subject: '', topics: '', date: '' });
const [plans, setPlans] = useState<any[]>([]);
const [loading, setLoading] = useState(false);
const fetchPlans = async () => {
    const { data } = await supabase.from('plans').select('*').order('created_at', { ascending: false });
    if (data) setPlans(data);
};
useEffect(() => { fetchPlans(); }, []);
const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
try {
    const res = await fetch('/api/generate', {
    method: 'POST',
    body: JSON.stringify(formData),
    });
    if (!res.ok) {
    throw new Error('Failed to generate plan from AI');
    }
    const { plan } = await res.json();
    await supabase.from('plans').insert([{ 
    subject: formData.subject, 
    topics: formData.topics, 
    plan: plan 
    }]);
    
    alert("Study plan generated and saved!");
    fetchPlans();
} catch (error) {
    console.error("Error:", error);
    alert("Error: Please check the console for details.");
} finally {
    setLoading(false);
}
};
return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-200">
    <h2 className="text-2xl font-bold mb-6 text-gray-800">Create New Plan</h2>
    <form onSubmit={handleSubmit} className="space-y-4">
        <input 
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
        placeholder="Subject (e.g., Mathematics)" 
        onChange={(e) => setFormData({...formData, subject: e.target.value})} 
        required
        />
        <input 
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
        placeholder="Topics (e.g., Calculus, Algebra)" 
        onChange={(e) => setFormData({...formData, topics: e.target.value})} 
        required
        />
        <input 
        type="date" 
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
        onChange={(e) => setFormData({...formData, date: e.target.value})} 
        required
        />
        <button 
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold p-3 rounded-lg transition-colors"
        >
        {loading ? 'Generating...' : 'Generate & Save'}
        </button>
    </form>
    <div className="mt-10">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">Recent Plans</h3>
        {plans.map((p) => (
        <div key={p.id} className="bg-gray-50 p-5 mb-4 rounded-lg border-l-4 border-blue-500 shadow-sm flex justify-between items-start">
            <div>
            <h4 className="font-bold text-lg text-blue-900">{p.subject}</h4>
            <p className="text-gray-600 mt-2 whitespace-pre-line">{p.plan}</p>
            </div>
            <button 
            onClick={async () => {
                await supabase.from('plans').delete().eq('id', p.id);
                fetchPlans(); // This refreshes the list after deleting
            }}
            className="text-red-500 hover:text-red-700 font-bold ml-4"
            >
            Delete
            </button>
        </div>
        ))}
    </div>
    </div>
);
}