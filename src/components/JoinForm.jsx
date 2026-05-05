import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { db } from "../config/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const DEPARTMENTS = [
  "Computer Science & Engineering (CSE)",
  "Electronics & Communication (ECE)",
  "Electrical & Electronics (EEE)",
  "Mechanical Engineering (ME)",
  "Civil Engineering (CE)",
  "Information Technology (IT)",
  "Artificial Intelligence & ML (AIML)",
  "Data Science (DS)"
];

const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

const JoinForm = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "", rollNo: "", year: "", department: "", mobile: "", email: ""
  });

  const [quiz, setQuiz] = useState({
    q1: "", q2: "", q3: "", q4: [], q5: "", q6: "", q7: ""
  });

  const [formErrors, setFormErrors] = useState({});

  const updateForm = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setFormErrors(prev => ({ ...prev, [field]: "" }));
  };

  const updateQuiz = (field, value) => {
    setQuiz(prev => ({ ...prev, [field]: value }));
  };

  const toggleCheckbox = (field, option) => {
    setQuiz(prev => {
      const current = prev[field];
      if (current.includes(option)) {
        return { ...prev, [field]: current.filter(i => i !== option) };
      }
      return { ...prev, [field]: [...current, option] };
    });
  };

  const validate = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = "Name is required";
    if (!form.rollNo.trim()) errors.rollNo = "Roll number is required";
    if (!form.year) errors.year = "Select your year";
    if (!form.department) errors.department = "Select your department";
    if (!/^[6-9]\d{9}$/.test(form.mobile)) errors.mobile = "Enter a valid 10-digit Indian mobile number";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "Enter a valid email address";
    if (!quiz.q1) errors.q1 = "Please answer this question";
    if (!quiz.q2) errors.q2 = "Please answer this question";
    if (!quiz.q3) errors.q3 = "Please answer this question";
    if (!quiz.q4.length) errors.q4 = "Select at least one option";
    if (!quiz.q5) errors.q5 = "Please answer this question";
    if (!quiz.q6) errors.q6 = "Please rate the seminar";
    if (!quiz.q7) errors.q7 = "Please answer this question";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      await addDoc(collection(db, "applications"), {
        name: form.name.trim(),
        rollNo: form.rollNo.trim(),
        year: form.year,
        department: form.department,
        mobile: form.mobile.trim(),
        email: form.email.trim().toLowerCase(),
        quiz: {
          lineFollower: quiz.q1,
          pickPlace: quiz.q2,
          objectDetection: quiz.q3,
          roboticsFields: quiz.q4,
          roboticsUsage: quiz.q5,
          seminarRating: quiz.q6,
          wantsToJoin: quiz.q7
        },
        submittedAt: serverTimestamp()
      });
      setSubmitted(true);
    } catch (err) {
      setError("Failed to submit. Please try again.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
        <div className="max-w-lg w-full text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Application Submitted!
          </h2>
          <p className="text-gray-300 text-lg mb-2">
            Thank you, {form.name}!
          </p>
          <p className="text-gray-400 mb-8">
            Your response has been recorded. We will review your application and get back to you soon.
          </p>
          <button
            onClick={() => navigate("/")}
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-lg bg-gray-800/50 border ${
      formErrors[field] ? "border-red-500" : "border-gray-700/50 focus:border-cyan-400"
    } text-white placeholder-gray-500 outline-none transition-colors duration-200`;

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="absolute top-20 left-20 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 py-12 relative z-10 max-w-3xl">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Join Techtrons Robotics Club
          </h1>
          <p className="text-xl text-gray-300">
            Fill in your details and complete the learning check to apply
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <span className="text-red-400">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="p-6 rounded-xl bg-gray-800/30 backdrop-blur-sm border border-gray-700/50">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center text-sm font-bold">
                1
              </span>
              Personal Details
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-gray-300 mb-2 font-medium">
                  Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  className={inputClass("name")}
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => updateForm("name", e.target.value)}
                />
                {formErrors.name && <p className="text-red-400 text-sm mt-1">{formErrors.name}</p>}
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">
                    Roll No. <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    className={inputClass("rollNo")}
                    placeholder="e.g. 2104310001"
                    value={form.rollNo}
                    onChange={(e) => updateForm("rollNo", e.target.value)}
                  />
                  {formErrors.rollNo && <p className="text-red-400 text-sm mt-1">{formErrors.rollNo}</p>}
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">
                    Year <span className="text-red-400">*</span>
                  </label>
                  <select
                    className={inputClass("year")}
                    value={form.year}
                    onChange={(e) => updateForm("year", e.target.value)}
                  >
                    <option value="">Select Year</option>
                    {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                  {formErrors.year && <p className="text-red-400 text-sm mt-1">{formErrors.year}</p>}
                </div>
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-medium">
                  Department <span className="text-red-400">*</span>
                </label>
                <select
                  className={inputClass("department")}
                  value={form.department}
                  onChange={(e) => updateForm("department", e.target.value)}
                >
                  <option value="">Select Department</option>
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                {formErrors.department && <p className="text-red-400 text-sm mt-1">{formErrors.department}</p>}
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">
                    Mobile No <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    className={inputClass("mobile")}
                    placeholder="10-digit mobile number"
                    maxLength="10"
                    value={form.mobile}
                    onChange={(e) => updateForm("mobile", e.target.value.replace(/\D/g, ""))}
                  />
                  {formErrors.mobile && <p className="text-red-400 text-sm mt-1">{formErrors.mobile}</p>}
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    className={inputClass("email")}
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => updateForm("email", e.target.value)}
                  />
                  {formErrors.email && <p className="text-red-400 text-sm mt-1">{formErrors.email}</p>}
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-gray-800/30 backdrop-blur-sm border border-gray-700/50">
            <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center text-sm font-bold">
                2
              </span>
              QUIZ — Learning Check
            </h2>
            <p className="text-gray-400 mb-8">Test your robotics knowledge from today&apos;s seminar</p>

            <div className="space-y-8">
              <QuizQuestion
                num="1"
                question="What does a Line Follower Robot use to follow a path?"
                required
                options={["Ultrasonic Sensor", "IR Sensors", "Camera", "GPS"]}
                selected={quiz.q1}
                onSelect={(v) => updateQuiz("q1", v)}
                error={formErrors.q1}
              />

              <QuizQuestion
                num="2"
                question="Which robot can be used in industries for pick and place tasks?"
                required
                options={["Soccer Robot", "Gripper Robot", "RC Plane", "Object Detection Robot"]}
                selected={quiz.q2}
                onSelect={(v) => updateQuiz("q2", v)}
                error={formErrors.q2}
              />

              <QuizQuestion
                num="3"
                question="The Object Detection Robot avoids collisions using which sensor?"
                required
                options={["Ultrasonic Sensor", "IR Array Sensor", "Camera", "Touch Sensor"]}
                selected={quiz.q3}
                onSelect={(v) => updateQuiz("q3", v)}
                error={formErrors.q3}
              />

              <QuizQuestion
                num="4"
                question="Robotics combines which of the following fields? (Choose Multiple)"
                required
                multi
                options={["Electronics", "Coding / Programming", "Mechanical Design", "Cooking"]}
                selected={quiz.q4}
                onToggle={(v) => toggleCheckbox("q4", v)}
                error={formErrors.q4}
              />

              <QuizQuestion
                num="5"
                question="Robotics is only used in competitions and not in industries."
                required
                options={["True", "False"]}
                selected={quiz.q5}
                onSelect={(v) => updateQuiz("q5", v)}
                error={formErrors.q5}
              />

              <QuizQuestion
                num="6"
                question="Rate today's seminar on a scale of 1–5."
                required
                options={["1", "2", "3", "4", "5"]}
                selected={quiz.q6}
                onSelect={(v) => updateQuiz("q6", v)}
                error={formErrors.q6}
              />

              <QuizQuestion
                num="7"
                question="Would you like to join Techtrons Robotics Club?"
                required
                options={["Yes", "No"]}
                selected={quiz.q7}
                onSelect={(v) => updateQuiz("q7", v)}
                error={formErrors.q7}
              />
            </div>
          </div>

          <div className="text-center pb-12">
            <button
              type="submit"
              disabled={submitting}
              className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 disabled:from-gray-600 disabled:to-gray-700 text-white rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 disabled:hover:scale-100 flex items-center gap-3 mx-auto"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Application
                  <Send className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const QuizQuestion = ({ num, question, options, selected, onSelect, onToggle, multi, error }) => {
  const isMulti = multi;

  return (
    <div>
      <p className="text-white font-semibold mb-3">
        Q{num}. {question} <span className="text-red-400">*</span>
      </p>
      <div className={`grid ${options.length > 2 ? "grid-cols-2 md:grid-cols-2" : "grid-cols-2 md:grid-cols-4"} gap-3`}>
        {options.map((opt, i) => {
          const isSelected = isMulti
            ? selected.includes(opt)
            : selected === opt;

          return (
            <button
              key={i}
              type="button"
              onClick={() => isMulti ? onToggle(opt) : onSelect(opt)}
              className={`px-4 py-3 rounded-lg border text-left transition-all duration-200 ${
                isSelected
                  ? "border-cyan-400 bg-cyan-400/10 text-cyan-400"
                  : "border-gray-700/50 bg-gray-800/30 text-gray-300 hover:border-gray-600"
              }`}
            >
              {isMulti ? (
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                    isSelected ? "border-cyan-400 bg-cyan-400" : "border-gray-600"
                  }`}>
                    {isSelected && <span className="text-white text-xs font-bold">✓</span>}
                  </div>
                  <span>{opt}</span>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                    isSelected ? "border-cyan-400" : "border-gray-600"
                  }`}>
                    {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-cyan-400" />}
                  </div>
                  <span>{opt}</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
      {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
    </div>
  );
};

export default JoinForm;
