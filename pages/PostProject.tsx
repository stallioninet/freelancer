
import React, { useState, useCallback } from 'react';
import { generateProjectDetails } from '../services/geminiService.js';
import type { AiGeneratedProject } from '../types.js';
import { SparklesIcon } from '../components/icons/index.js';
import Alert from '../components/Alert.js';

const PostProject: React.FC = () => {
  const [idea, setIdea] = useState('');
  const [project, setProject] = useState<Partial<AiGeneratedProject>>({
    title: '',
    description: '',
    skills: [],
    budgetCategory: undefined,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submissionMessage, setSubmissionMessage] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!idea) {
      setError('Please enter a project idea first.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setSubmissionMessage(null);
    try {
      const result = await generateProjectDetails(idea);
      setProject(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setProject({ title: '', description: '', skills: [], budgetCategory: undefined });
    } finally {
      setIsLoading(false);
    }
  }, [idea]);

  const handleInputChange = <K extends keyof AiGeneratedProject,>(field: K, value: AiGeneratedProject[K]) => {
    setProject(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmissionMessage(null);

    if (!project.title || !project.description || !project.skills?.length || !project.budgetCategory) {
        setError("All project fields must be filled out before submitting.");
        return;
    }
    
    // In a real application, you would send this data to your backend.
    setSubmissionMessage("Project posted successfully!");
    setProject({ title: '', description: '', skills: [], budgetCategory: undefined });
    setIdea('');

    setTimeout(() => {
        setSubmissionMessage(null);
    }, 5000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-2 text-text-primary">Post a New Project</h2>
      <p className="text-text-secondary mb-6">Describe your project idea, and let our AI assist you in creating a detailed post.</p>

      <div className="bg-card p-8 rounded-lg border border-border shadow-lg">
        <div className="mb-6">
          <label htmlFor="idea" className="block text-lg font-medium text-text-secondary mb-2">Start with your project idea</label>
          <div className="flex gap-4">
            <input
              id="idea"
              type="text"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g., A mobile app for dog walkers"
              className="flex-grow bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary"
              aria-label="Project idea"
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 bg-secondary hover:bg-primary text-white font-bold py-2 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin" role="status" aria-label="Loading"></div>
              ) : (
                <SparklesIcon className="w-5 h-5" />
              )}
              <span>{isLoading ? 'Generating...' : 'Generate with AI'}</span>
            </button>
          </div>
        </div>

        <Alert message={error} type="error" />
        <Alert message={submissionMessage} type="success" />

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-text-secondary">Project Title</label>
            <input
              id="title"
              type="text"
              value={project.title || ''}
              onChange={e => handleInputChange('title', e.target.value)}
              className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-text-secondary">Description</label>
            <textarea
              id="description"
              rows={6}
              value={project.description || ''}
              onChange={e => handleInputChange('description', e.target.value)}
              className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary"
            />
          </div>

          <div>
            <label htmlFor="skills" className="block text-sm font-medium text-text-secondary">Required Skills (comma-separated)</label>
            <input
              id="skills"
              type="text"
              value={project.skills?.join(', ') || ''}
              onChange={e => handleInputChange('skills', e.target.value.split(',').map(s => s.trim()))}
              className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary"
            />
          </div>
          
          <div>
            <label htmlFor="budget" className="block text-sm font-medium text-text-secondary">Budget Category</label>
            <select
                id="budget"
                value={project.budgetCategory || ''}
                onChange={e => handleInputChange('budgetCategory', e.target.value as AiGeneratedProject['budgetCategory'])}
                className="mt-1 w-full bg-background border border-border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-text-primary"
            >
                <option value="" disabled>Select a budget...</option>
                <option value="Small ($100 - $500)">Small ($100 - $500)</option>
                <option value="Medium ($500 - $2000)">Medium ($500 - $2000)</option>
                <option value="Large ($2000+)">Large ($2000+)</option>
            </select>
          </div>

          <div className="flex justify-end items-center pt-4">
            <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-8 rounded-lg transition-colors">
              Post Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostProject;