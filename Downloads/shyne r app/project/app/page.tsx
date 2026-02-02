'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

const questions = [
  { id: 1, text: 'I found it difficult to relax.', category: 'stress' },
  { id: 2, text: 'I felt my mouth was dry.', category: 'anxiety' },
  { id: 3, text: 'I felt that I could never experience positive or happy feelings.', category: 'depression' },
  { id: 4, text: 'I experienced difficulty breathing. (e.g., breathing rapidly even without physical exertion)', category: 'anxiety' },
  { id: 5, text: 'I found it difficult to motivate myself to start tasks.', category: 'depression' },
  { id: 6, text: 'I overreacted to situations or events beyond what was appropriate.', category: 'stress' },
  { id: 7, text: 'I felt trembling. (e.g., hands shaking)', category: 'anxiety' },
  { id: 8, text: 'I felt that I was very agitated mentally.', category: 'stress' },
  { id: 9, text: 'I worried that I might behave foolishly under pressure.', category: 'anxiety' },
  { id: 10, text: 'I felt that I had no hope for the future.', category: 'depression' },
  { id: 11, text: 'I felt I would become anxious quickly.', category: 'stress' },
  { id: 12, text: 'I found it difficult to remain calm.', category: 'stress' },
  { id: 13, text: 'I felt upset or distressed.', category: 'depression' },
  { id: 14, text: 'I could not tolerate anything that interfered with what I was doing.', category: 'stress' },
  { id: 15, text: 'I felt that I would quickly become fearful or anxious.', category: 'anxiety' },
  { id: 16, text: 'I found it difficult to feel interested in anything.', category: 'depression' },
  { id: 17, text: 'I felt that I was a person of little value.', category: 'depression' },
  { id: 18, text: 'I felt irritated or very sensitive over small matters.', category: 'stress' },
  { id: 19, text: 'I noticed my heart racing even without physical exertion. (e.g., feeling rapid heartbeat, irregular heartbeat)', category: 'anxiety' },
  { id: 20, text: 'I felt fearful without a reasonable cause.', category: 'anxiety' },
  { id: 21, text: 'I felt that my life had no meaning.', category: 'depression' },
];

const options = [
  { value: '0', label: 'Did not apply to me at all.' },
  { value: '1', label: 'Applied to me to some degree or some of the time.' },
  { value: '2', label: 'Applied to me to a considerable degree or a good part of time.' },
  { value: '3', label: 'Applied to me very much or most of the time.' },
];

export default function Home() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (questionId: number, value: string) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const calculateScores = () => {
    const depression = questions
      .filter(q => q.category === 'depression')
      .reduce((sum, q) => sum + (parseInt(answers[q.id] || '0')), 0) * 2;

    const anxiety = questions
      .filter(q => q.category === 'anxiety')
      .reduce((sum, q) => sum + (parseInt(answers[q.id] || '0')), 0) * 2;

    const stress = questions
      .filter(q => q.category === 'stress')
      .reduce((sum, q) => sum + (parseInt(answers[q.id] || '0')), 0) * 2;

    return { depression, anxiety, stress };
  };

  const getSeverity = (score: number, type: string) => {
    if (type === 'depression') {
      if (score < 10) return { level: 'Normal', color: 'text-green-600' };
      if (score < 14) return { level: 'Mild', color: 'text-yellow-600' };
      if (score < 21) return { level: 'Moderate', color: 'text-orange-600' };
      if (score < 28) return { level: 'Severe', color: 'text-red-600' };
      return { level: 'Extremely Severe', color: 'text-red-800' };
    }
    if (type === 'anxiety') {
      if (score < 8) return { level: 'Normal', color: 'text-green-600' };
      if (score < 10) return { level: 'Mild', color: 'text-yellow-600' };
      if (score < 15) return { level: 'Moderate', color: 'text-orange-600' };
      if (score < 20) return { level: 'Severe', color: 'text-red-600' };
      return { level: 'Extremely Severe', color: 'text-red-800' };
    }
    if (score < 15) return { level: 'Normal', color: 'text-green-600' };
    if (score < 19) return { level: 'Mild', color: 'text-yellow-600' };
    if (score < 26) return { level: 'Moderate', color: 'text-orange-600' };
    if (score < 34) return { level: 'Severe', color: 'text-red-600' };
    return { level: 'Extremely Severe', color: 'text-red-800' };
  };

  const progress = (Object.keys(answers).length / questions.length) * 100;
  const scores = calculateScores();

  if (showResults) {
    const depSeverity = getSeverity(scores.depression, 'depression');
    const anxSeverity = getSeverity(scores.anxiety, 'anxiety');
    const strSeverity = getSeverity(scores.stress, 'stress');

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-4 sm:p-8">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-slate-800">DASS-21 Results</CardTitle>
              <CardDescription>Your assessment results</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6">
                <Card className="border-l-4 border-l-blue-500">
                  <CardHeader>
                    <CardTitle className="text-xl">Depression</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-3xl font-bold">{scores.depression}</p>
                        <p className={`text-lg font-semibold ${depSeverity.color}`}>
                          {depSeverity.level}
                        </p>
                      </div>
                      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500 transition-all"
                          style={{ width: `${(scores.depression / 42) * 100}%` }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500">
                  <CardHeader>
                    <CardTitle className="text-xl">Anxiety</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-3xl font-bold">{scores.anxiety}</p>
                        <p className={`text-lg font-semibold ${anxSeverity.color}`}>
                          {anxSeverity.level}
                        </p>
                      </div>
                      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-500 transition-all"
                          style={{ width: `${(scores.anxiety / 42) * 100}%` }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-orange-500">
                  <CardHeader>
                    <CardTitle className="text-xl">Stress</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-3xl font-bold">{scores.stress}</p>
                        <p className={`text-lg font-semibold ${strSeverity.color}`}>
                          {strSeverity.level}
                        </p>
                      </div>
                      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-orange-500 transition-all"
                          style={{ width: `${(scores.stress / 42) * 100}%` }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-slate-700">
                  <strong>Note:</strong> This is a self-assessment tool and not a diagnostic instrument.
                  If you have concerns about your mental health, please consult with a qualified healthcare professional.
                </p>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={() => {
                    setAnswers({});
                    setShowResults(false);
                  }}
                  className="flex-1"
                  variant="outline"
                >
                  Retake Assessment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-lg mb-6">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-slate-800">DASS-21 Assessment</CardTitle>
            <CardDescription>Depression, Anxiety and Stress Scale</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Progress</span>
                <span className="text-sm text-slate-600">{Object.keys(answers).length} / {questions.length}</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg mb-6">
              <p className="text-sm text-slate-700">
                Please read each statement and select a number 0, 1, 2 or 3 which indicates how much
                the statement applied to you <strong>over the past week</strong>.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {questions.map((question, index) => (
            <Card key={question.id} className="shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-800">
                  {index + 1}. {question.text}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={answers[question.id]}
                  onValueChange={(value) => handleAnswer(question.id, value)}
                >
                  {options.map((option) => (
                    <div key={option.value} className="flex items-center space-x-3 mb-3">
                      <RadioGroupItem value={option.value} id={`q${question.id}-${option.value}`} />
                      <Label
                        htmlFor={`q${question.id}-${option.value}`}
                        className="cursor-pointer font-normal text-slate-700"
                      >
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="shadow-lg mt-6 sticky bottom-4">
          <CardContent className="pt-6">
            <Button
              onClick={() => setShowResults(true)}
              disabled={Object.keys(answers).length !== questions.length}
              className="w-full text-lg h-12"
              size="lg"
            >
              {Object.keys(answers).length === questions.length
                ? 'View Results'
                : `Answer ${questions.length - Object.keys(answers).length} more questions`}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
