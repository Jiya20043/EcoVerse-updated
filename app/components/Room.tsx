'use client';

import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { Room as RoomType, Content, Quiz, Question } from '../types/game';

interface RoomProps {
  room: RoomType;
  onExit: () => void;
}

export default function Room({ room, onExit }: RoomProps) {
  const { state, dispatch } = useGame();
  const [currentContentIndex, setCurrentContentIndex] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showEcoTask, setShowEcoTask] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizScore, setQuizScore] = useState<number | null>(null);

  const currentContent = room.content[currentContentIndex];

  const handleNextContent = () => {
    if (currentContentIndex < room.content.length - 1) {
      setCurrentContentIndex(currentContentIndex + 1);
    } else {
      // All content viewed, show quiz
      setShowQuiz(true);
    }
  };

  const handlePrevContent = () => {
    if (currentContentIndex > 0) {
      setCurrentContentIndex(currentContentIndex - 1);
    }
  };

  const handleQuizAnswer = (questionId: string, answer: string) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    let totalPoints = 0;

    room.quiz.questions.forEach(question => {
      totalPoints += question.points;
      const userAnswer = quizAnswers[question.id];
      if (userAnswer === question.correctAnswer) {
        score += question.points;
      }
    });

    const percentage = (score / totalPoints) * 100;
    setQuizScore(percentage);

    if (percentage >= room.quiz.passingScore) {
      // Quiz passed, show eco task
      setShowEcoTask(true);
    }
  };

  const handleCompleteEcoTask = () => {
    // Complete the room
    dispatch({ type: 'ADD_XP', payload: room.xpReward });
    dispatch({ type: 'ADD_ECO_POINTS', payload: room.ecoPointsReward });
    dispatch({ type: 'COMPLETE_ROOM', payload: room.id });
    
    // Check if all rooms in current floor are completed
    // This would trigger floor completion logic
    
    onExit();
  };

  const renderContent = (content: Content) => {
    switch (content.type) {
      case 'text':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-4">{content.title}</h3>
            <p className="text-white/90 leading-relaxed">{content.data.text}</p>
          </div>
        );
      
      case 'video':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-4">{content.title}</h3>
            <div className="aspect-video bg-black/20 rounded-lg flex items-center justify-center">
              <div className="text-white/60">
                <div className="text-4xl mb-2">🎥</div>
                <p>Video: {content.data.videoUrl}</p>
                <p className="text-sm">Duration: {content.data.duration}s</p>
              </div>
            </div>
          </div>
        );
      
      case 'infographic':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-4">{content.title}</h3>
            <div className="bg-black/20 rounded-lg p-4">
              <div className="text-white/60 mb-4">
                <div className="text-4xl mb-2">📊</div>
                <p>Infographic: {content.data.imageUrl}</p>
              </div>
              <div className="space-y-2">
                {content.data.facts.map((fact: string, index: number) => (
                  <div key={index} className="text-white/80 text-sm">• {fact}</div>
                ))}
              </div>
            </div>
          </div>
        );
      
      case 'interactive':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-4">{content.title}</h3>
            <div className="bg-black/20 rounded-lg p-4">
              <div className="text-white/60 mb-4">
                <div className="text-4xl mb-2">🎮</div>
                <p>Interactive Game: {content.data.gameType}</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {content.data.items.map((item: string, index: number) => (
                  <div key={index} className="bg-white/10 rounded p-2 text-white/80 text-center">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      
      default:
        return <div className="text-white/60">Unknown content type</div>;
    }
  };

  const renderQuiz = () => (
    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
      <h3 className="text-2xl font-semibold text-white mb-6">Quiz: {room.name}</h3>
      <div className="space-y-6">
        {room.quiz.questions.map((question, index) => (
          <div key={question.id} className="bg-white/5 rounded-lg p-4">
            <h4 className="text-lg font-medium text-white mb-3">
              {index + 1}. {question.question}
            </h4>
            {question.type === 'multiple-choice' && question.options && (
              <div className="space-y-2">
                {question.options.map((option, optionIndex) => (
                  <label key={optionIndex} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name={question.id}
                      value={option}
                      checked={quizAnswers[question.id] === option}
                      onChange={(e) => handleQuizAnswer(question.id, e.target.value)}
                      className="text-blue-500"
                    />
                    <span className="text-white/90">{option}</span>
                  </label>
                ))}
              </div>
            )}
            {question.type === 'true-false' && (
              <div className="space-y-2">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name={question.id}
                    value="true"
                    checked={quizAnswers[question.id] === 'true'}
                    onChange={(e) => handleQuizAnswer(question.id, e.target.value)}
                    className="text-blue-500"
                  />
                  <span className="text-white/90">True</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name={question.id}
                    value="false"
                    checked={quizAnswers[question.id] === 'false'}
                    onChange={(e) => handleQuizAnswer(question.id, e.target.value)}
                    className="text-blue-500"
                  />
                  <span className="text-white/90">False</span>
                </label>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 flex justify-between">
        <button
          onClick={() => setShowQuiz(false)}
          className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
        >
          Back to Content
        </button>
        <button
          onClick={handleSubmitQuiz}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Submit Quiz
        </button>
      </div>
    </div>
  );

  const renderEcoTask = () => (
    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
      <h3 className="text-2xl font-semibold text-white mb-6">Eco Task: {room.ecoTask.title}</h3>
      <div className="space-y-4">
        <p className="text-white/90 text-lg">{room.ecoTask.description}</p>
        
        <div className="bg-white/5 rounded-lg p-4">
          <h4 className="text-lg font-medium text-white mb-3">Instructions:</h4>
          <ol className="space-y-2">
            {room.ecoTask.instructions.map((instruction, index) => (
              <li key={index} className="text-white/80 flex items-start space-x-2">
                <span className="text-blue-400 font-bold">{index + 1}.</span>
                <span>{instruction}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="bg-white/5 rounded-lg p-4">
          <h4 className="text-lg font-medium text-white mb-2">Rewards:</h4>
          <div className="flex space-x-4 text-white/80">
            <span>XP: {room.ecoTask.xpReward}</span>
            <span>Eco Points: {room.ecoTask.ecoPointsReward}</span>
          </div>
        </div>

        {room.ecoTask.proofRequired && (
          <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-4">
            <h4 className="text-lg font-medium text-yellow-200 mb-2">Proof Required</h4>
            <p className="text-yellow-100/80">
              Please submit proof of completion ({room.ecoTask.proofType}) to complete this task.
            </p>
            <div className="mt-3">
              <input
                type="file"
                accept={room.ecoTask.proofType === 'photo' ? 'image/*' : 'video/*'}
                className="text-white/80"
              />
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-6 flex justify-between">
        <button
          onClick={() => setShowEcoTask(false)}
          className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
        >
          Back to Quiz
        </button>
        <button
          onClick={handleCompleteEcoTask}
          className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
        >
          Complete Task
        </button>
      </div>
    </div>
  );

  if (showEcoTask) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          {renderEcoTask()}
        </div>
      </div>
    );
  }

  if (showQuiz) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          {renderQuiz()}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Room Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">{room.name}</h1>
          <p className="text-white/80 text-lg">{room.description}</p>
          <p className="text-white/60">Subtopic: {room.subtopic}</p>
        </div>

        {/* Content */}
        {currentContent && (
          <div className="mb-8">
            {renderContent(currentContent)}
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={onExit}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            ← Exit Room
          </button>
          
          <div className="flex space-x-4">
            <button
              onClick={handlePrevContent}
              disabled={currentContentIndex === 0}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed"
            >
              ← Previous
            </button>
            <button
              onClick={handleNextContent}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {currentContentIndex < room.content.length - 1 ? 'Next →' : 'Start Quiz →'}
            </button>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4">
          <div className="flex justify-between text-white/60 text-sm mb-2">
            <span>Content Progress</span>
            <span>{currentContentIndex + 1} / {room.content.length}</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentContentIndex + 1) / room.content.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
