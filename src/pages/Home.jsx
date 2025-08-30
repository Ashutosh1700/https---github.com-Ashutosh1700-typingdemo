import React, { useState, useEffect, useRef } from 'react';
import { Clock, RotateCcw, Play, Pause, Target, Zap, AlertTriangle, Type } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { Timer } from '../components/Timer';
import { TextManager } from '../components/SampleText';
import { WPMCalculator } from '../components/WordCalculator';
import { TypingInput } from '../components/TypingBox';

const TextDisplay = ({ currentText, userInput }) => {
    const renderTextWithHighlight = () => {
        return currentText.split('').map((char, index) => {
            let className = 'text-gray-700';

            if (index < userInput.length) {
                className = userInput[index] === char
                    ? 'bg-green-200 text-green-800'
                    : 'bg-red-200 text-red-800';
            } else if (index === userInput.length) {
                className = 'bg-blue-200 text-blue-800 animate-pulse';
            }

            return (
                <span key={index} className={className}>
                    {char}
                </span>
            );
        });
    };

    return (
        <div className="bg-gray-50 p-6 rounded-lg mb-6 border-2 border-gray-200">
            <div className="text-lg leading-relaxed font-mono">
                {renderTextWithHighlight()}
            </div>
        </div>
    );
};


const ControlButtons = ({ onReset, onChangeText, onTogglePause, isActive, isCompleted, hasStarted }) => {
    return (
        <div className="flex flex-wrap gap-4 justify-center">
            <button
                onClick={onReset}
                className="flex items-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors shadow-md"
            >
                <RotateCcw className="w-5 h-5 mr-2" />
                Reset Test
            </button>

            <button
                onClick={onChangeText}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md"
            >
                <Type className="w-5 h-5 mr-2 inline" />
                New Text
            </button>

            {hasStarted && !isCompleted && (
                <button
                    onClick={onTogglePause}
                    className="flex items-center px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors shadow-md"
                >
                    {isActive ? (
                        <>
                            <Pause className="w-5 h-5 mr-2" />
                            Pause
                        </>
                    ) : (
                        <>
                            <Play className="w-5 h-5 mr-2" />
                            Resume
                        </>
                    )}
                </button>
            )}
        </div>
    );
};

/**
 * Performance Assessment Component
 */
const PerformanceAssessment = ({ wpm, accuracy }) => {
    const getPerformanceRating = () => {
        if (wpm >= 70 && accuracy >= 95) {
            return { rating: "Excellent!", emoji: "🏆", color: "text-green-600" };
        }
        if (wpm >= 50 && wpm < 70 && accuracy >= 90) {
            return { rating: "Very Good!", emoji: "👍", color: "text-blue-600" };
        }
        if (wpm >= 30 && wpm < 50 && accuracy >= 85) {
            return { rating: "Good!", emoji: "📈", color: "text-yellow-600" };
        }
        return { rating: "Keep Practicing!", emoji: "💪", color: "text-orange-600" };
    };

    const performance = getPerformanceRating();

    return (
        <div className="mt-4 text-center">
            <div className="text-sm text-gray-600">Performance Rating:</div>
            <div className={`text-lg font-bold ${performance.color}`}>
                {performance.rating} {performance.emoji}
            </div>
        </div>
    );
};

/**
 * Results Summary Component
 */
const ResultsSummary = ({ isCompleted, timeElapsed, wpm, accuracy, userInput }) => {
    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    };

    if (!isCompleted) return null;

    return (
        <div className="mt-8 p-6 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg border border-green-200 shadow-lg">
            <h3 className="text-2xl font-bold text-center mb-4 text-gray-800">Test Completed! 🎉</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="bg-white bg-opacity-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Total Time</div>
                    <div className="text-xl font-bold text-gray-800">{formatTime(timeElapsed)}</div>
                </div>
                <div className="bg-white bg-opacity-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Words Per Minute</div>
                    <div className="text-xl font-bold text-green-600">{wpm} WPM</div>
                </div>
                <div className="bg-white bg-opacity-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Accuracy</div>
                    <div className="text-xl font-bold text-blue-600">{accuracy}%</div>
                </div>
                <div className="bg-white bg-opacity-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Characters Typed</div>
                    <div className="text-xl font-bold text-purple-600">{userInput.length}</div>
                </div>
            </div>

            <PerformanceAssessment wpm={wpm} accuracy={accuracy} />
        </div>
    );
};

/**
 * Instructions Component
 */
const Instructions = () => {
    return (
        <div className="mt-8 p-4 bg-blue-50 rounded-lg shadow-sm">
            <h4 className="font-semibold text-blue-800 mb-2">Instructions:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
                <li>• Click on the text area and start typing to begin the test</li>
                <li>• Type exactly as shown, including punctuation and spaces</li>
                <li>• Your speed (WPM) and accuracy are calculated in real-time</li>
                <li>• Use the pause button if you need a break</li>
                <li>• Try different texts to improve your skills</li>
            </ul>
        </div>
    );
};


/**
 * Statistics Dashboard Component
 */
const StatsDashboard = ({ timer, wpm, accuracy, errors }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {timer}
            {wpm}
            {accuracy}
            <StatCard
                icon={AlertTriangle}
                label="Errors"
                value={errors}
                color="red"
                gradient={true}
            />
        </div>
    );
};

/**
 * Header Component
 */
const Header = () => {
    return (
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center justify-center">
                <Type className="w-10 h-10 mr-3 text-blue-600" />
                Typing Master
            </h1>
            <p className="text-gray-600">Test and improve your typing speed and accuracy</p>
        </div>
    );
};

// ==================== CUSTOM HOOKS ====================

/**
 * Custom hook for managing typing test state
 */
const useTypingTest = (currentText) => {
    const [userInput, setUserInput] = useState('');
    const [startTime, setStartTime] = useState(null);
    const [isActive, setIsActive] = useState(false);
    const [timeElapsed, setTimeElapsed] = useState(0);
    const [isCompleted, setIsCompleted] = useState(false);

    // Handle input change logic
    const handleInputChange = (e) => {
        const value = e.target.value;

        // Start timer on first keystroke
        if (!isActive && value.length === 1) {
            setIsActive(true);
            setStartTime(Date.now());
        }

        // Prevent typing beyond the text length
        if (value.length <= currentText.length) {
            setUserInput(value);

            // Check if test is completed
            if (value.length === currentText.length) {
                setIsCompleted(true);
                setIsActive(false);
            }
        }
    };

    // Reset test function
    const resetTest = () => {
        setUserInput('');
        setStartTime(null);
        setIsActive(false);
        setTimeElapsed(0);
        setIsCompleted(false);
    };

    // Toggle pause/resume
    const togglePause = () => {
        if (isCompleted) return;

        if (isActive) {
            setIsActive(false);
        } else if (startTime) {
            setIsActive(true);
        }
    };

    return {
        userInput,
        startTime,
        isActive,
        timeElapsed,
        isCompleted,
        handleInputChange,
        resetTest,
        togglePause,
        setTimeElapsed
    };
};

/**
 * Custom hook for calculating accuracy metrics
 */
const useAccuracyMetrics = (userInput, currentText) => {
    const [accuracy, setAccuracy] = useState(100);
    const [errors, setErrors] = useState(0);

    useEffect(() => {
        if (userInput.length > 0) {
            let correctChars = 0;
            let errorCount = 0;

            for (let i = 0; i < userInput.length; i++) {
                if (i < currentText.length && userInput[i] === currentText[i]) {
                    correctChars++;
                } else {
                    errorCount++;
                }
            }

            const accuracyPercentage = (correctChars / userInput.length) * 100;
            setAccuracy(Math.round(accuracyPercentage));
            setErrors(errorCount);
        } else {
            setAccuracy(100);
            setErrors(0);
        }
    }, [userInput, currentText]);

    return { accuracy, errors };
};


const TypingMaster = () => {
    // Text management
    const textManager = TextManager();
    const [currentText, setCurrentText] = useState(textManager.getRandomText());

    // Input reference
    const inputRef = useRef(null);

    // Custom hooks for state management
    const typingTest = useTypingTest(currentText);
    const { accuracy, errors } = useAccuracyMetrics(typingTest.userInput, currentText);

    // Handle text change
    const handleChangeText = () => {
        setCurrentText(textManager.getRandomText());
        typingTest.resetTest();
        inputRef.current?.focus();
    };

    // Handle reset with focus
    const handleReset = () => {
        typingTest.resetTest();
        inputRef.current?.focus();
    };

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
            {/* Header Component */}
            <Header />

            {/* Statistics Dashboard */}
            <StatsDashboard
                timer={
                    <Timer
                        isActive={typingTest.isActive}
                        startTime={typingTest.startTime}
                        onTimeUpdate={typingTest.setTimeElapsed}
                    />
                }
                wpm={
                    <WPMCalculator
                        userInput={typingTest.userInput}
                        timeElapsed={typingTest.timeElapsed}
                        isCompleted={typingTest.isCompleted}
                        startTime={typingTest.startTime}
                    />
                }
                accuracy={
                    <StatCard
                        icon={Target}
                        label="Accuracy"
                        value={`${accuracy}%`}
                        color="purple"
                        gradient={true}
                    />
                }
                errors={errors}
            />

            {/* Text Display Component */}
            <TextDisplay
                currentText={currentText}
                userInput={typingTest.userInput}
            />

            {/* Input Component */}
            <TypingInput
                userInput={typingTest.userInput}
                onInputChange={typingTest.handleInputChange}
                isCompleted={typingTest.isCompleted}
                inputRef={inputRef}
            />

            {/* Control Buttons */}
            <ControlButtons
                onReset={handleReset}
                onChangeText={handleChangeText}
                onTogglePause={typingTest.togglePause}
                isActive={typingTest.isActive}
                isCompleted={typingTest.isCompleted}
                hasStarted={!!typingTest.startTime}
            />

            {/* Results Summary */}
            <ResultsSummary
                isCompleted={typingTest.isCompleted}
                timeElapsed={typingTest.timeElapsed}
                wpm={typingTest.userInput.length > 0 ? Math.round((typingTest.userInput.trim().split(' ').filter(w => w.length > 0).length) / (typingTest.timeElapsed / 60)) : 0}
                accuracy={accuracy}
                userInput={typingTest.userInput}
            />

            {/* Instructions Component */}
            <Instructions />
        </div>
    );
};

export default TypingMaster;