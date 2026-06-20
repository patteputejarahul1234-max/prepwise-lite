import StudyForm from './components/StudyForm';
export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-3xl font-bold text-center mb-8">PrepWise AI Planner</h1>
      <StudyForm />
    </main>
  );
}