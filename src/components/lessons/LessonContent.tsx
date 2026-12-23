'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { QuizResult, useProgress } from '@/context/ProgressProvider';
import { Lesson } from '@/types';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  HelpCircle,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { ReactNode, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { GameButton } from '../ui/GameButton';

interface LessonContentProps {
  lesson: Lesson;
}

const categoryLabels: Record<string, string> = {
  astronomia: 'Astronomía',
  ciencia: 'Ciencia',
  cultura: 'Cultura',
  exploracion: 'Exploración',
  historia: 'Historia',
};

const renderInline = (text: string): ReactNode[] => {
  return text.split(/(\*\*.*?\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
};

const renderSectionContent = (content: string): ReactNode[] => {
  const lines = content
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  const blocks: ReactNode[] = [];
  let list: string[] = [];

  const flushList = () => {
    if (!list.length) return;
    blocks.push(
      <ul key={`list-${blocks.length}`} className="space-y-2 my-4">
        {list.map((item, index) => (
          <li key={index} className="flex items-start gap-2 text-white/80 leading-relaxed">
            <span className="text-purple-300 mt-1" aria-hidden="true">
              •
            </span>
            <span>{renderInline(item)}</span>
          </li>
        ))}
      </ul>
    );
    list = [];
  };

  lines.forEach((line) => {
    if (line.startsWith('•')) {
      list.push(line.slice(1).trim());
    } else {
      flushList();
      blocks.push(
        <p key={`p-${blocks.length}`} className="text-white/80 leading-relaxed mb-4">
          {renderInline(line)}
        </p>
      );
    }
  });
  flushList();

  return blocks;
};

export const LessonContent = ({ lesson }: LessonContentProps) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const { completeQuiz, getLessonProgress } = useProgress();
  const progress = getLessonProgress(lesson.id);

  const passingScore = lesson.quiz.passingScore ?? 70;
  const totalQuestions = lesson.quiz.questions.length;

  // Mezcla las opciones en cada intento para que la respuesta no se adivine por su posición.
  const [attempt, setAttempt] = useState(0);
  const optionOrder = useMemo(() => {
    const order: Record<string, number[]> = {};
    lesson.quiz.questions.forEach((q) => {
      const indices = q.options.map((_, i) => i);
      if (q.type !== 'true-false') {
        for (let i = indices.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [indices[i], indices[j]] = [indices[j], indices[i]];
        }
      }
      order[q.id] = indices;
    });
    return order;
  }, [lesson, attempt]);

  const handleNext = () => {
    if (currentSection < lesson.sections.length - 1) {
      setCurrentSection(currentSection + 1);
    } else {
      setShowQuiz(true);
      setQuizResult(null);
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const handleAnswerSelect = (questionId: string, answerIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: answerIndex,
    }));
  };

  const handleSubmitQuiz = () => {
    if (Object.keys(selectedAnswers).length !== totalQuestions) {
      toast.error('Responde todas las preguntas antes de enviar.');
      return;
    }

    const correct = lesson.quiz.questions.filter(
      (question) => selectedAnswers[question.id] === question.correct
    ).length;
    const score = Math.round((correct / totalQuestions) * 100);
    const result = completeQuiz(lesson, score);
    setQuizResult(result);

    if (result.unlockedAchievements.length > 0) {
      result.unlockedAchievements.forEach((achievement, index) => {
        window.setTimeout(() => {
          toast.success(`🏆 Logro desbloqueado: ${achievement.icon} ${achievement.title}`);
        }, 400 + index * 350);
      });
    }

    if (result.passed) {
      toast.success(
        result.firstPass
          ? `🎉 ¡Aprobaste con ${score} %!`
          : `🎉 ¡Buen trabajo! Obtuviste ${score} %.`
      );
    } else {
      toast.error(`📚 Obtuviste ${score} %. Revisa las explicaciones y vuelve a intentarlo.`);
    }

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRetryQuiz = () => {
    setSelectedAnswers({});
    setAttempt((n) => n + 1);
    setQuizResult(null);
    setShowQuiz(true);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getSectionIcon = (type: string) => {
    switch (type) {
      case 'theory':
        return <BookOpen className="w-5 h-5 text-blue-300" aria-hidden="true" />;
      case 'activity':
        return <Target className="w-5 h-5 text-green-300" aria-hidden="true" />;
      case 'interactive':
        return <Sparkles className="w-5 h-5 text-purple-300" aria-hidden="true" />;
      case 'video':
        return <Play className="w-5 h-5 text-red-300" aria-hidden="true" />;
      default:
        return <Lightbulb className="w-5 h-5 text-yellow-300" aria-hidden="true" />;
    }
  };

  if (quizResult) {
    const correctAnswers = lesson.quiz.questions.filter(
      (question) => selectedAnswers[question.id] === question.correct
    ).length;
    const passed = quizResult.passed;

    return (
      <div className="max-w-3xl mx-auto">
        <Card className="p-6 md:p-8">
          <div className="text-center">
            <div className="text-6xl mb-4" aria-hidden="true">
              {passed ? '🎉' : '📚'}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2" aria-live="polite">
              {passed ? '¡Aprobaste la lección!' : 'Aún puedes mejorar'}
            </h2>
            <p className="text-white/70">
              Obtuviste <strong className="text-white">{quizResult.score} %</strong> ({correctAnswers}{' '}
              de {totalQuestions} respuestas correctas).
            </p>
            <p className="text-sm text-white/60 mt-2">
              {passed
                ? `Necesitabas al menos ${passingScore} %. Tu mejor puntuación es ${quizResult.bestScore} %.`
                : `Necesitas al menos ${passingScore} %. Revisa las explicaciones y vuelve a intentarlo.`}
            </p>
            {quizResult.xpGained > 0 && (
              <p className="text-sm text-yellow-200 mt-2">
                +{quizResult.xpGained} XP · Mejor puntuación: {quizResult.bestScore} %
              </p>
            )}
          </div>

          <div className="mt-8 space-y-4" aria-label="Revisión de respuestas">
            {lesson.quiz.questions.map((question, index) => {
              const selected = selectedAnswers[question.id];
              const isCorrect = selected === question.correct;
              return (
                <div
                  key={question.id}
                  className={`p-4 rounded-xl border ${
                    isCorrect
                      ? 'border-green-400/30 bg-green-400/5'
                      : 'border-red-400/30 bg-red-400/5'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {isCorrect ? (
                      <CheckCircle
                        className="w-5 h-5 text-green-300 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="w-5 h-5 text-red-300 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <div className="flex-1">
                      <p className="text-white font-medium">
                        {index + 1}. {question.question}
                      </p>
                      <p className="text-sm text-white/70 mt-2">
                        <span className="text-white/50">Tu respuesta: </span>
                        {selected === undefined ? 'Sin responder' : question.options[selected]}
                      </p>
                      {!isCorrect && (
                        <p className="text-sm text-green-200 mt-1">
                          <span className="text-white/50">Respuesta correcta: </span>
                          {question.options[question.correct]}
                        </p>
                      )}
                      {question.explanation && (
                        <p className="text-sm text-white/60 mt-2">{question.explanation}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => {
                setQuizResult(null);
                setShowQuiz(false);
              }}
              variant="secondary"
              className="sm:flex-1"
            >
              Revisar la lección
            </Button>
            <Button onClick={handleRetryQuiz} className="sm:flex-1">
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Intentar de nuevo
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (showQuiz) {
    const answeredCount = Object.keys(selectedAnswers).length;
    const allAnswered = answeredCount === totalQuestions;

    return (
      <div className="max-w-3xl mx-auto">
        <Card className="p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
            📝 Evaluación: {lesson.title}
          </h2>
          <p className="text-white/70 mb-6">
            Responde todas las preguntas. Puedes revisar la lección antes de enviar y volver a
            intentarlo después de conocer tus resultados.
          </p>

          <div className="space-y-6">
            {lesson.quiz.questions.map((question, index) => (
              <fieldset key={question.id} className="p-4 rounded-xl bg-white/5 border border-white/10">
                <legend className="text-white font-medium mb-3">
                  {index + 1}. {question.question}
                </legend>
                <div className="space-y-1">
                  {optionOrder[question.id].map((optionIndex) => (
                    <label
                      key={optionIndex}
                      className={`flex items-start gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                        selectedAnswers[question.id] === optionIndex
                          ? 'bg-purple-500/30 text-white'
                          : 'text-white/80 hover:bg-white/5'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`${lesson.id}-${question.id}`}
                        value={optionIndex}
                        checked={selectedAnswers[question.id] === optionIndex}
                        onChange={() => handleAnswerSelect(question.id, optionIndex)}
                        className="mt-1 accent-purple-400"
                      />
                      <span>{question.options[optionIndex]}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>

          <div className="mt-6 text-sm text-white/60" role="status">
            Has respondido {answeredCount} de {totalQuestions} preguntas.
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() => setShowQuiz(false)}
              variant="secondary"
              className="sm:flex-1"
            >
              Volver a la lección
            </Button>
            <Button
              onClick={handleSubmitQuiz}
              className="sm:flex-1"
              disabled={!allAnswered}
            >
              Enviar respuestas
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const currentSectionData = lesson.sections[currentSection];
  const isLastSection = currentSection === lesson.sections.length - 1;
  const progressPercent = ((currentSection + 1) / lesson.sections.length) * 100;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold font-display mb-3">{lesson.title}</h1>
        {lesson.subtitle && <p className="text-lg text-white/70">{lesson.subtitle}</p>}

        <div className="flex flex-wrap gap-3 mt-4">
          <span className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/60 flex items-center gap-1">
            <Clock className="w-3 h-3" aria-hidden="true" />
            {lesson.duration} min
          </span>
          <span className="text-xs px-3 py-1 rounded-full bg-purple-500/20 text-purple-200">
            {lesson.difficulty === 'beginner'
              ? 'Principiante'
              : lesson.difficulty === 'intermediate'
                ? 'Intermedio'
                : 'Avanzado'}
          </span>
          <span className="text-xs px-3 py-1 rounded-full bg-blue-500/20 text-blue-200">
            {categoryLabels[lesson.category] ?? lesson.category}
          </span>
          {progress?.attempts ? (
            <span className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/60">
              Mejor puntuación: {progress.bestScore} %
            </span>
          ) : null}
        </div>
      </div>

      {lesson.safetyNote && (
        <div
          role="note"
          aria-label="Advertencia de seguridad"
          className="mb-6 p-4 rounded-xl border border-yellow-400/40 bg-yellow-400/10"
        >
          <div className="flex items-center gap-2 text-yellow-200 font-semibold mb-2">
            <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            Seguridad
          </div>
          <p className="text-sm text-white/80 leading-relaxed">{lesson.safetyNote}</p>
        </div>
      )}

      <Card className="mb-6 p-6 border-l-4 border-purple-500">
        <h3 className="text-sm font-medium text-purple-200 mb-2 flex items-center gap-2">
          <Target className="w-4 h-4" aria-hidden="true" />
          Objetivos de aprendizaje
        </h3>
        <ul className="space-y-1">
          {lesson.objectives.map((obj, i) => (
            <li key={i} className="text-sm text-white/80 flex items-start gap-2">
              <span className="text-purple-300 mt-0.5" aria-hidden="true">
                •
              </span>
              {obj}
            </li>
          ))}
        </ul>
      </Card>

      <div className="mb-6">
        <div className="flex justify-between text-sm text-white/60 mb-2">
          <span>Progreso de la lección</span>
          <span>{Math.round(progressPercent)} %</span>
        </div>
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <Card className="mb-6 p-6">
        <div className="flex items-center gap-3 mb-4">
          {getSectionIcon(currentSectionData.type)}
          <span className="text-xs text-white/60">
            Sección {currentSection + 1} de {lesson.sections.length}
          </span>
        </div>
        <h2 className="text-2xl font-bold text-white mb-4">{currentSectionData.title}</h2>
        {renderSectionContent(currentSectionData.content)}

        {currentSectionData.type === 'activity' && (
          <div className="mt-4 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
            <div className="flex items-center gap-2 text-green-200 mb-2">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span className="font-medium">Actividad práctica</span>
            </div>
            <p className="text-sm text-white/70">
              Esta sección propone una actividad para poner en práctica lo aprendido. Anota tus
              observaciones y compártelas con tus compañeros.
            </p>
          </div>
        )}
      </Card>

      {isLastSection && lesson.inquiryQuestions && lesson.inquiryQuestions.length > 0 && (
        <Card className="mb-6 p-6 border-l-4 border-blue-400/60">
          <h3 className="text-sm font-medium text-blue-200 mb-3 flex items-center gap-2">
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            Preguntas para pensar y debatir
          </h3>
          <ul className="space-y-2">
            {lesson.inquiryQuestions.map((question, index) => (
              <li key={index} className="text-sm text-white/80 flex items-start gap-2">
                <span className="text-blue-200 mt-0.5" aria-hidden="true">
                  {index + 1}.
                </span>
                {question}
              </li>
            ))}
          </ul>
          <p className="text-xs text-white/50 mt-3">
            No hay una respuesta única para todas: argumenta con datos y escucha otras ideas.
          </p>
        </Card>
      )}

      <div className="flex flex-wrap gap-2 mb-6">
        <span className="text-xs text-white/50">Conceptos clave:</span>
        {lesson.keyConcepts.map((concept, i) => (
          <span key={i} className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/60">
            {concept}
          </span>
        ))}
      </div>

      <div className="flex gap-3">
        <GameButton
          variant="neon"
          size="md"
          disabled={currentSection === 0}
          onClick={handlePrevious}
          className="flex-1"
        >
          <ChevronLeft className="w-5 h-5 mr-1" aria-hidden="true" />
          Anterior
        </GameButton>
        <GameButton
          variant={isLastSection ? 'boss' : 'arcade'}
          size="md"
          onClick={handleNext}
          className="flex-1"
        >
          {isLastSection ? (
            <>
              ⚡ Ir a la evaluación
              <CheckCircle className="ml-2 w-5 h-5" aria-hidden="true" />
            </>
          ) : (
            <>
              Siguiente
              <ChevronRight className="ml-2 w-5 h-5" aria-hidden="true" />
            </>
          )}
        </GameButton>
      </div>
    </div>
  );
};
