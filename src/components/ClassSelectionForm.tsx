import { useState } from 'react';
import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { toast } from 'sonner';

interface ClassSelectionFormProps {
  onComplete: () => void;
}

export function ClassSelectionForm({ onComplete }: ClassSelectionFormProps) {
  const [selectedClass, setSelectedClass] = useState<'9' | '10' | null>(null);
  const [school, setSchool] = useState('');
  const completeProfile = useMutation(api.users.completeUserProfile);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClass) {
      toast.error('Please select your class');
      return;
    }

    try {
      await completeProfile({
        class: selectedClass,
        school: school || undefined,
      });
      toast.success('Profile completed!');
      onComplete();
    } catch (error) {
      toast.error('Failed to complete profile');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white/80 dark:bg-bg-dark/80 rounded-3xl p-6 shadow-lg border border-primary/10 backdrop-blur-sm">
      <h2 className="text-2xl font-bold text-center mb-6">Complete Your Profile</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold mb-2">Select Your Class</label>
          <div className="grid grid-cols-2 gap-3">
            {(['9', '10'] as const).map((classNum) => (
              <button
                key={classNum}
                type="button"
                onClick={() => setSelectedClass(classNum)}
                className={`p-4 rounded-2xl border-2 transition-all ${
                  selectedClass === classNum
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary/50'
                }`}
              >
                <div className="text-2xl mb-1">📚</div>
                <div className="font-semibold">Class {classNum}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">School (Optional)</label>
          <input
            type="text"
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            placeholder="Enter your school name"
            className="auth-input-field"
          />
        </div>

        <button
          type="submit"
          disabled={!selectedClass}
          className="auth-button"
        >
          Complete Profile
        </button>
      </form>
    </div>
  );
}
