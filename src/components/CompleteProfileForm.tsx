import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

export function CompleteProfileForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [school, setSchool] = useState("");
  const [selectedClass, setSelectedClass] = useState<'9' | '10' | null>(null);
  const completeUserProfile = useMutation(api.users.completeUserProfile);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !school || !selectedClass) {
      toast.error("Please fill out all fields.");
      return;
    }
    try {
      await completeUserProfile({
        class: selectedClass,
        school,
      });
      toast.success("Profile completed successfully! Welcome aboard.");
    } catch (error) {
      toast.error("Failed to save profile. Please try again.");
      console.error(error);
    }
  };

  return (
    <div className="max-w-md mx-auto my-8 p-8 bg-white/80 dark:bg-bg-dark/80 rounded-3xl shadow-lg border border-primary/10 backdrop-blur-sm">
      <h2 className="text-2xl font-bold text-center mb-6">Complete Your Profile</h2>
      <p className="text-center text-text-dark/80 dark:text-text-light/80 mb-8">
        Welcome! Let's get you set up for your learning journey.
      </p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">Full Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ada Lovelace"
            className="auth-input-field"
            required
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium mb-2">Mobile Number</label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 123-456-7890"
            className="auth-input-field"
            required
          />
        </div>
        <div>
          <label htmlFor="school" className="block text-sm font-medium mb-2">School / Institute Name</label>
          <input
            id="school"
            type="text"
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            placeholder="e.g. Babbage High School"
            className="auth-input-field"
            required
          />
        </div>
        <div>
          <span className="block text-sm font-medium mb-2">Class / Grade</span>
          <div className="flex space-x-4">
            {(['9', '10'] as const).map((classNum) => (
              <button
                key={classNum}
                type="button"
                onClick={() => setSelectedClass(classNum)}
                className={`w-full px-4 py-3 rounded-2xl font-semibold transition-all duration-300 border-2 ${
                  selectedClass === classNum
                    ? 'bg-primary text-white border-primary shadow-lg'
                    : 'bg-white/50 dark:bg-bg-dark/50 border-primary/20 hover:border-primary'
                }`}
              >
                Class {classNum}
              </button>
            ))}
          </div>
        </div>
        <button type="submit" className="auth-button">
          Let's Go!
        </button>
      </form>
    </div>
  );
}
